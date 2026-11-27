import os
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
import torch
import torch.nn as nn
import torch.nn.functional as F
from rembg import new_session, remove
from scipy.ndimage import gaussian_filter, binary_dilation, binary_erosion

# ----------------------------------------------------------------------
# 1. Real-ESRGAN Model Definition (Exact RRDBNet scale=2 with pixel_unshuffle)
# ----------------------------------------------------------------------
class ResidualDenseBlock_5C(nn.Module):
    def __init__(self, nf=64, gc=32, bias=True):
        super().__init__()
        self.conv1 = nn.Conv2d(nf, gc, 3, 1, 1, bias=bias)
        self.conv2 = nn.Conv2d(nf + gc, gc, 3, 1, 1, bias=bias)
        self.conv3 = nn.Conv2d(nf + 2 * gc, gc, 3, 1, 1, bias=bias)
        self.conv4 = nn.Conv2d(nf + 3 * gc, gc, 3, 1, 1, bias=bias)
        self.conv5 = nn.Conv2d(nf + 4 * gc, nf, 3, 1, 1, bias=bias)
        self.lrelu = nn.LeakyReLU(negative_slope=0.2, inplace=True)

    def forward(self, x):
        x1 = self.lrelu(self.conv1(x))
        x2 = self.lrelu(self.conv2(torch.cat((x, x1), 1)))
        x3 = self.lrelu(self.conv3(torch.cat((x, x1, x2), 1)))
        x4 = self.lrelu(self.conv4(torch.cat((x, x1, x2, x3), 1)))
        x5 = self.conv5(torch.cat((x, x1, x2, x3, x4), 1))
        return x5 * 0.2 + x

class RRDB(nn.Module):
    def __init__(self, nf, gc=32):
        super().__init__()
        self.rdb1 = ResidualDenseBlock_5C(nf, gc)
        self.rdb2 = ResidualDenseBlock_5C(nf, gc)
        self.rdb3 = ResidualDenseBlock_5C(nf, gc)

    def forward(self, x):
        out = self.rdb1(x)
        out = self.rdb2(out)
        out = self.rdb3(out)
        return out * 0.2 + x

class RRDBNet(nn.Module):
    def __init__(self, num_in_ch=3, num_out_ch=3, scale=2, num_feat=64, num_block=23, num_grow_ch=32):
        super().__init__()
        self.scale = scale
        if scale == 2:
            num_in_ch = num_in_ch * 4
        self.conv_first = nn.Conv2d(num_in_ch, num_feat, 3, 1, 1)
        self.body = nn.Sequential(*[RRDB(num_feat, num_grow_ch) for _ in range(num_block)])
        self.conv_body = nn.Conv2d(num_feat, num_feat, 3, 1, 1)
        self.conv_up1 = nn.Conv2d(num_feat, num_feat, 3, 1, 1)
        self.conv_up2 = nn.Conv2d(num_feat, num_feat, 3, 1, 1)
        self.conv_hr = nn.Conv2d(num_feat, num_feat, 3, 1, 1)
        self.conv_last = nn.Conv2d(num_feat, num_out_ch, 3, 1, 1)
        self.lrelu = nn.LeakyReLU(negative_slope=0.2, inplace=True)

    def forward(self, x):
        feat = F.pixel_unshuffle(x, 2)
        feat = self.conv_first(feat)
        body_feat = self.conv_body(self.body(feat))
        feat = feat + body_feat
        feat = self.lrelu(self.conv_up1(F.interpolate(feat, scale_factor=2, mode='nearest')))
        feat = self.lrelu(self.conv_up2(F.interpolate(feat, scale_factor=2, mode='nearest')))
        out = self.conv_last(self.lrelu(self.conv_hr(feat)))
        return out

def upscale_image_realesrgan(img_pil: Image.Image, weights_path: str) -> Image.Image:
    print(f"Loading Real-ESRGAN x2 model from {weights_path}...")
    model = RRDBNet(scale=2)
    ckpt = torch.load(weights_path, map_location='cpu', weights_only=False)
    state_dict = ckpt['params_ema'] if 'params_ema' in ckpt else ckpt['params']
    model.load_state_dict(state_dict, strict=True)
    model.eval()

    device = torch.device('mps' if torch.backends.mps.is_available() else 'cpu')
    print(f"Running Real-ESRGAN inference on device: {device}")
    model.to(device)

    # Convert PIL Image to normalized float tensor
    img_np = np.array(img_pil.convert('RGB')).astype(np.float32) / 255.0
    # HWC -> CHW -> NCHW
    img_t = torch.from_numpy(img_np.transpose((2, 0, 1))).unsqueeze(0).to(device)

    # Run in tiles to prevent OOM
    tile_size = 512
    tile_pad = 16
    batch, channel, height, width = img_t.shape
    output_height = height * 2
    output_width = width * 2
    output = torch.zeros((batch, channel, output_height, output_width), dtype=torch.float32, device=device)

    tiles_x = int(np.ceil(width / tile_size))
    tiles_y = int(np.ceil(height / tile_size))

    with torch.no_grad():
        for y in range(tiles_y):
            for x in range(tiles_x):
                ofs_x = x * tile_size
                ofs_y = y * tile_size
                input_start_x = max(ofs_x - tile_pad, 0)
                input_end_x = min(ofs_x + tile_size + tile_pad, width)
                input_start_y = max(ofs_y - tile_pad, 0)
                input_end_y = min(ofs_y + tile_size + tile_pad, height)

                tile_in = img_t[:, :, input_start_y:input_end_y, input_start_x:input_end_x]
                tile_out = model(tile_in)

                output_start_x = input_start_x * 2
                output_end_x = input_end_x * 2
                output_start_y = input_start_y * 2
                output_end_y = input_end_y * 2

                # calculate destination coordinates without padding overlap
                target_start_x = ofs_x * 2
                target_end_x = min((ofs_x + tile_size) * 2, output_width)
                target_start_y = ofs_y * 2
                target_end_y = min((ofs_y + tile_size) * 2, output_height)

                crop_start_x = target_start_x - output_start_x
                crop_end_x = crop_start_x + (target_end_x - target_start_x)
                crop_start_y = target_start_y - output_start_y
                crop_end_y = crop_start_y + (target_end_y - target_start_y)

                output[:, :, target_start_y:target_end_y, target_start_x:target_end_x] = \
                    tile_out[:, :, crop_start_y:crop_end_y, crop_start_x:crop_end_x]

    out_np = output.squeeze(0).permute(1, 2, 0).cpu().clamp(0, 1).numpy()
    out_pil = Image.fromarray((out_np * 255.0).astype(np.uint8))
    print(f"Upscaling complete: {img_pil.size} -> {out_pil.size}")
    return out_pil

def main():
    src_path = "1000218197(1).jpg"
    print(f"Opening original photo: {src_path}")
    raw_img = Image.open(src_path)
    print(f"Raw dimensions: {raw_img.size}")

    # Step 1: Crop
    crop_box = (120, 480, 930, 1450) # x1, y1, x2, y2
    cropped = raw_img.crop(crop_box)
    print(f"Cropped dimensions: {cropped.size}") # 810 x 970

    # Step 2: Real-ESRGAN 2x Upscale
    weights = "/tmp/RealESRGAN_x2plus.pth"
    upscaled = upscale_image_realesrgan(cropped, weights)
    # upscaled is 1620 x 1940

    # Step 3: Strong background removal via rembg isnet-general-use
    print("Running rembg background segmentation...")
    session = new_session("isnet-general-use")
    cutout_raw = remove(upscaled, session=session)
    arr = np.array(cutout_raw)
    h, w, _ = arr.shape
    alpha = arr[:, :, 3].copy().astype(np.float32)

    # Clean Crowd Artifacts using boundary filtering scaled by 2
    print("Applying anatomical boundary filter to eradicate crowd...")
    for y in range(h):
        orig_y = y / 2.0
        # Viewer left boundary (pink shirt girl & red lantern behind wrist)
        if orig_y < 500:
            left_lim = 140 * 2
        elif orig_y < 630:
            left_lim = int(np.interp(orig_y, [500, 630], [140 * 2, 85 * 2]))
        elif orig_y < 740:
            left_lim = int(np.interp(orig_y, [630, 740], [85 * 2, 190 * 2]))
        elif orig_y < 860:
            left_lim = int(np.interp(orig_y, [740, 860], [190 * 2, 235 * 2]))
        else:
            left_lim = int(np.interp(orig_y, [860, 970], [235 * 2, 250 * 2]))
        alpha[y, :left_lim] = 0.0

        # Viewer right boundary (eliminate purple column & background lanterns)
        if orig_y < 230:
            right_lim = int(np.interp(orig_y, [0, 230], [530 * 2, 545 * 2]))
        elif orig_y < 340:
            right_lim = int(np.interp(orig_y, [230, 340], [545 * 2, 520 * 2]))
        elif orig_y < 460:
            right_lim = int(np.interp(orig_y, [340, 460], [520 * 2, 600 * 2]))
        elif orig_y < 620:
            right_lim = int(np.interp(orig_y, [460, 620], [600 * 2, 735 * 2]))
        elif orig_y < 720:
            right_lim = int(np.interp(orig_y, [620, 720], [735 * 2, 735 * 2]))
        else:
            right_lim = int(np.interp(orig_y, [720, 970], [735 * 2, 630 * 2]))
        alpha[y, right_lim:] = 0.0

    # Smooth & Feather edge (1.5px at 2x)
    alpha = gaussian_filter(alpha, sigma=1.5)
    arr[:, :, 3] = np.clip(alpha, 0, 255).astype(np.uint8)

    # Step 4: Edge Decontamination & Color Neutralization
    print("Decontaminating purple/magenta edge spill and color grading...")
    rgb = arr[:, :, :3].astype(np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]

    # Detect purple/magenta spill: R & B notably higher than G
    magenta_spill = (b > g * 1.08) & (r > g * 1.05) & (arr[:, :, 3] > 10)
    # Neutralize magenta cast on affected edge pixels
    excess_b = np.maximum(0, b - (r + g) / 2.0)
    b[magenta_spill] -= excess_b[magenta_spill] * 0.7
    r[magenta_spill] -= excess_b[magenta_spill] * 0.2
    g[magenta_spill] += excess_b[magenta_spill] * 0.15

    # Subtle cyan rim light on outer perimeter
    mask = arr[:, :, 3] > 30
    dilated = binary_dilation(mask, iterations=4)
    eroded = binary_erosion(mask, iterations=3)
    rim_edge = dilated & ~eroded

    # Add cool cyan rim tint (#00F0FF -> R:0, G:240, B:255)
    r[rim_edge] = r[rim_edge] * 0.94
    g[rim_edge] = np.clip(g[rim_edge] + 8, 0, 255)
    b[rim_edge] = np.clip(b[rim_edge] + 18, 0, 255)

    rgb[:, :, 0] = np.clip(r, 0, 255)
    rgb[:, :, 1] = np.clip(g, 0, 255)
    rgb[:, :, 2] = np.clip(b, 0, 255)
    arr[:, :, :3] = rgb.astype(np.uint8)

    clean_cutout = Image.fromarray(arr, mode='RGBA')

    # Mild unsharp mask for crisp detailing (hair, fabric weave)
    unsharp = clean_cutout.filter(ImageFilter.UnsharpMask(radius=1.2, percent=115, threshold=3))

    # Step 5: Export WebP & PNG variants for About section
    out_dir = "public/assets/image"
    os.makedirs(out_dir, exist_ok=True)
    rec_dir = "recordings/portrait_inspection"
    os.makedirs(rec_dir, exist_ok=True)

    # 1. Desktop version (~1400px tall)
    # Aspect ratio: 1620 / 1940 -> 1170 x 1400
    desktop_size = (1170, 1400)
    desktop_img = unsharp.resize(desktop_size, Image.Resampling.LANCZOS)
    desktop_webp_path = os.path.join(out_dir, "darshan-about-cutout-desktop.webp")
    desktop_img.save(desktop_webp_path, "WEBP", quality=88, method=6)
    print(f"Saved {desktop_webp_path}: {os.path.getsize(desktop_webp_path) / 1024:.1f} KB")

    # 2. Mobile version (~800px tall)
    # Aspect ratio: 668 x 800
    mobile_size = (668, 800)
    mobile_img = unsharp.resize(mobile_size, Image.Resampling.LANCZOS)
    mobile_webp_path = os.path.join(out_dir, "darshan-about-cutout-mobile.webp")
    mobile_img.save(mobile_webp_path, "WEBP", quality=88, method=6)
    print(f"Saved {mobile_webp_path}: {os.path.getsize(mobile_webp_path) / 1024:.1f} KB")

    # 3. Full lossless master PNG
    master_png_path = os.path.join(out_dir, "darshan-about-cutout.png")
    desktop_img.save(master_png_path, "PNG", optimize=True)
    print(f"Saved {master_png_path}: {os.path.getsize(master_png_path) / 1024:.1f} KB")

    # Step 6: Produce Side-by-Side Crop (Original vs Processed at 100% zoom)
    print("Generating 100% zoom side-by-side comparison...")
    # Crop face/hair region from original (in raw coordinates): x: 380 to 760, y: 500 to 880 (380x380)
    raw_face = raw_img.crop((380, 500, 760, 880))

    # In desktop_img (which is 1170x1400 from crop 120-930, 480-1450):
    # Scale from crop: x_scale = 1170 / 810 = 1.4444, y_scale = 1400 / 970 = 1.4433
    face_crop_x1 = int((380 - 120) * 1.4444)
    face_crop_y1 = int((500 - 480) * 1.4433)
    face_crop_x2 = face_crop_x1 + int(380 * 1.4444)
    face_crop_y2 = face_crop_y1 + int(380 * 1.4433)
    proc_face = desktop_img.crop((face_crop_x1, face_crop_y1, face_crop_x2, face_crop_y2))
    proc_face = proc_face.resize(raw_face.size, Image.Resampling.LANCZOS)

    # Composite onto a neutral dark backdrop for clear edge inspection
    bg = Image.new("RGB", (raw_face.width * 2 + 30, raw_face.height + 60), (10, 15, 25))
    bg.paste(raw_face, (10, 50))
    bg.paste(proc_face, (raw_face.width + 20, 50), proc_face)

    side_by_side_path = os.path.join(rec_dir, "about_side_by_side_100pct.png")
    bg.save(side_by_side_path)
    print(f"Saved comparison to {side_by_side_path}")

if __name__ == "__main__":
    main()

