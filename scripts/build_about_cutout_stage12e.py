import os
import sys
import time
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
import scipy.ndimage as ndi
import torch
import torch.nn as nn
import torch.nn.functional as F

from rembg import new_session, remove
from pymatting import estimate_alpha_cf, estimate_foreground_ml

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

    img_np = np.array(img_pil.convert('RGB')).astype(np.float32) / 255.0
    img_t = torch.from_numpy(img_np.transpose((2, 0, 1))).unsqueeze(0).to(device)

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
    print("=" * 60)
    print("STAGE 1.2e: HIGH-FIDELITY CUTOUT & REMATTING PIPELINE")
    print("=" * 60)

    src_path = "1000218197(1).jpg"
    print(f"Loading largest source file: {src_path}")
    raw_img = Image.open(src_path)
    raw_w, raw_h = raw_img.size
    print(f"Source photo resolution: {raw_w}x{raw_h} (source limit)")

    # STEP 2: Crop BEFORE matting: subject from just above hair to hips, ~8% headroom, all of arms/hands
    # In raw coordinates:
    # Hair starts around y=495. Headroom ~45px -> y1=450.
    # Hips/trousers end around y=1440 -> y2=1440.
    # Left elbow (subject's right) at x~160, right elbow (subject's left) at x~865.
    # Centered around x=515: x1=110, x2=920 (width=810, height=990)
    crop_box = (110, 450, 920, 1440)
    cropped = raw_img.crop(crop_box)
    crop_w, crop_h = cropped.size
    print(f"Cropped dimensions: {crop_w}x{crop_h} (Centered subject, ~8% headroom, all limbs included)")

    # STEP 5 & 6 PREP: Inpaint white speck on shirt near lower buttons
    # Speck was at raw (515, 1132) -> in crop: x = 515 - 110 = 405, y = 1132 - 450 = 682
    crop_arr = np.array(cropped).copy()
    speck_x, speck_y = 405, 682
    print(f"Cleaning white speck on shirt at crop ({speck_x}, {speck_y})...")
    # Take median of surrounding shirt pixels (radius 6px excluding center 3px)
    neighborhood = crop_arr[speck_y-7:speck_y+8, speck_x-7:speck_x+8]
    mask_speck = (neighborhood[:, :, 0] > 180) & (neighborhood[:, :, 1] > 180) & (neighborhood[:, :, 2] > 180)
    clean_pixels = neighborhood[~mask_speck]
    if len(clean_pixels) > 0:
        med_color = np.median(clean_pixels, axis=0).astype(np.uint8)
        # Patch the speck region smoothly
        for dy in range(-3, 4):
            for dx in range(-3, 4):
                if dx*dx + dy*dy <= 9:
                    py, px = speck_y + dy, speck_x + dx
                    if 0 <= py < crop_h and 0 <= px < crop_w:
                        if crop_arr[py, px, 0] > 175 and crop_arr[py, px, 1] > 175:
                            crop_arr[py, px] = med_color
    cropped = Image.fromarray(crop_arr)

    # STEP 3: Matte with BiRefNet (or isnet-general-use) for base mask
    print("Generating base semantic mask...")
    try:
        session = new_session("birefnet-general")
        print("Using BiRefNet general model for base mask...")
    except Exception as e:
        print(f"BiRefNet session init failed ({e}), using isnet-general-use...")
        session = new_session("isnet-general-use")

    base_cutout = remove(cropped, session=session)
    base_arr = np.array(base_cutout)
    base_alpha = (base_arr[:, :, 3].astype(np.float64) / 255.0)

    # Clean stray background components: keep only the largest connected component
    bin_mask = base_alpha > 0.15
    labeled, n_components = ndi.label(bin_mask)
    if n_components > 1:
        sizes = ndi.sum(bin_mask, labeled, range(1, n_components + 1))
        main_comp = np.argmax(sizes) + 1
        base_alpha[labeled != main_comp] = 0.0
        print(f"Isolated primary subject component (removed {n_components - 1} external fragments)")

    # Fill internal holes (e.g. within torso, face, arms)
    filled_mask = ndi.binary_fill_holes(base_alpha > 0.5)
    base_alpha[filled_mask & (base_alpha < 0.95)] = 1.0

    # Defect 4: Ensure face and glasses interior are 100% solid foreground (do not cut through lenses)
    # Face in cropped coordinates: x: 330 to 530, y: 110 to 300
    face_interior = (slice(110, 300), slice(330, 530))
    face_mask = filled_mask[face_interior]
    base_alpha[face_interior][face_mask] = 1.0
    print("Preserved full glasses frame, lenses, and facial integrity.")

    # BUILD TRIMAP FOR PYMATTING
    # Hair & upper head (y < 280): wide unknown band for soft curls and individual strands
    # Body & sleeves (y >= 280): narrow unknown band (3px) for smooth, non-hacked edges
    print("Building anatomically adapted trimap for alpha matting...")
    trimap = np.zeros_like(base_alpha)

    # Body region (y >= 280): narrow 3-4px unknown band
    body_mask = (base_alpha > 0.5).copy()
    body_mask[:280, :] = False
    body_fg = ndi.binary_erosion(body_mask, iterations=3)
    body_bg_boundary = ndi.binary_dilation(body_mask, iterations=4)

    trimap[body_fg] = 1.0
    body_unknown = body_bg_boundary & ~body_fg
    trimap[body_unknown] = 0.5

    # Hair & head region (y < 280): wide unknown band (12-16px)
    head_mask = (base_alpha > 0.5).copy()
    head_mask[280:, :] = False
    head_fg = ndi.binary_erosion(head_mask, iterations=7)
    head_bg_boundary = ndi.binary_dilation(head_mask, iterations=14)

    trimap[head_fg] = 1.0
    head_unknown = head_bg_boundary & ~head_fg
    trimap[head_unknown] = 0.5

    # Any area outside head and body dilation is guaranteed 0.0 (background)
    guaranteed_bg = ~(body_bg_boundary | head_bg_boundary)
    trimap[guaranteed_bg] = 0.0

    # Run Closed-Form Alpha Matting with PyMatting
    print("Executing closed-form alpha matting (pymatting.estimate_alpha_cf)...")
    img_rgb = np.array(cropped).astype(np.float64) / 255.0
    alpha_refined = estimate_alpha_cf(img_rgb, trimap)
    alpha_refined = np.clip(alpha_refined, 0.0, 1.0)

    # STEP 4: Edge Decontamination & Color Recovery
    print("Estimating true foreground color (estimate_foreground_ml)...")
    fg_estimated = estimate_foreground_ml(img_rgb, alpha_refined)
    fg_estimated = np.clip(fg_estimated, 0.0, 1.0)

    # Targeted purple/magenta spill decontamination
    # Detect semi-transparent edge pixels where Blue and Red exceed Green (magenta/purple lighting spill)
    print("Removing purple/magenta fringe on hair and perimeter...")
    r = fg_estimated[:, :, 0]
    g = fg_estimated[:, :, 1]
    b = fg_estimated[:, :, 2]

    # Hair & upper head region (y < 300):
    # Hair in real life is dark brown (R ~ 0.15-0.3, G ~ 0.12-0.25, B ~ 0.1-0.2, where R >= G >= B)
    hair_edge = (slice(0, 320), slice(0, crop_w))
    hair_edge_mask = (alpha_refined[hair_edge] > 0.05) & (alpha_refined[hair_edge] < 0.95)
    
    r_h = r[hair_edge]
    g_h = g[hair_edge]
    b_h = b[hair_edge]
    
    # Purple spill in hair: blue is elevated above green or red
    purple_hair = hair_edge_mask & (b_h > g_h * 1.02)
    excess_b = np.maximum(0.0, b_h - g_h)
    b_h[purple_hair] = np.maximum(0.0, b_h[purple_hair] - excess_b[purple_hair] * 1.0)
    # Keep hair naturally dark brown
    r_h[purple_hair] = np.clip(r_h[purple_hair] * 0.95, 0.0, 1.0)

    # Lower body & sleeves (y >= 320): neutral linen / skin decontamination
    body_edge = (slice(320, crop_h), slice(0, crop_w))
    body_edge_mask = (alpha_refined[body_edge] > 0.05) & (alpha_refined[body_edge] < 0.92)
    r_b = r[body_edge]
    g_b = g[body_edge]
    b_b = b[body_edge]
    purple_body = body_edge_mask & ((b_b > g_b * 1.05) | (r_b > g_b * 1.25))
    excess_b_body = np.maximum(0.0, b_b - (r_b + g_b) / 2.0)
    b_b[purple_body] -= excess_b_body[purple_body] * 0.85

    # Assemble cleaned native-resolution RGBA image
    clean_rgb_native = (np.clip(fg_estimated, 0.0, 1.0) * 255.0).astype(np.uint8)
    clean_alpha_native = (alpha_refined * 255.0).astype(np.uint8)
    native_rgba = np.dstack((clean_rgb_native, clean_alpha_native))
    native_pil = Image.fromarray(native_rgba, mode='RGBA')

    # STEP 7: Upscale 2x with Real-ESRGAN (general model) on the cropped subject only
    # Do NOT use GFPGAN, CodeFormer, or face restoration models
    weights_path = "/tmp/RealESRGAN_x2plus.pth"
    print("Upscaling cropped subject 2x via Real-ESRGAN...")
    upscaled_rgb_pil = upscale_image_realesrgan(Image.fromarray(clean_rgb_native), weights_path)
    up_w, up_h = upscaled_rgb_pil.size
    print(f"Upscaled RGB size: {up_w}x{up_h}")

    # Re-apply alpha at 2x resolution: resize alpha with high-quality Lanczos / Bicubic
    alpha_pil = Image.fromarray(clean_alpha_native, mode='L')
    upscaled_alpha_pil = alpha_pil.resize((up_w, up_h), Image.Resampling.LANCZOS)

    # Assemble 2x master RGBA
    upscaled_rgba = Image.new('RGBA', (up_w, up_h))
    upscaled_rgba.paste(upscaled_rgb_pil, (0, 0))
    upscaled_rgba.putalpha(upscaled_alpha_pil)

    # Mild unsharp mask only (radius ~0.8, amount ~40% -> percent=40, threshold=2)
    print("Applying mild unsharp mask (radius=0.8, amount=40%)...")
    final_master = upscaled_rgba.filter(ImageFilter.UnsharpMask(radius=0.8, percent=40, threshold=2))

    # STEP 9: Export WebP quality 88-90 with alpha
    out_dir = "public/assets/image"
    os.makedirs(out_dir, exist_ok=True)
    rec_dir = "recordings/portrait_inspection"
    os.makedirs(rec_dir, exist_ok=True)
    ver_dir = "verification"
    os.makedirs(ver_dir, exist_ok=True)

    # 1. Desktop version: ~1400px tall (<=400 KB)
    # Aspect ratio: 810 / 990 -> 1145 x 1400
    desktop_height = 1400
    desktop_width = int(round(desktop_height * (up_w / up_h)))
    desktop_img = final_master.resize((desktop_width, desktop_height), Image.Resampling.LANCZOS)
    desktop_webp_path = os.path.join(out_dir, "darshan-about-cutout-desktop.webp")
    desktop_img.save(desktop_webp_path, "WEBP", quality=89, method=6)
    desktop_kb = os.path.getsize(desktop_webp_path) / 1024.0
    print(f"[EXPORT] Desktop WebP ({desktop_width}x{desktop_height}): {desktop_kb:.1f} KB (Limit <= 400 KB)")

    # 2. Mobile version: ~800px tall (<=120 KB)
    mobile_height = 800
    mobile_width = int(round(mobile_height * (up_w / up_h)))
    mobile_img = final_master.resize((mobile_width, mobile_height), Image.Resampling.LANCZOS)
    mobile_webp_path = os.path.join(out_dir, "darshan-about-cutout-mobile.webp")
    mobile_img.save(mobile_webp_path, "WEBP", quality=88, method=6)
    mobile_kb = os.path.getsize(mobile_webp_path) / 1024.0
    print(f"[EXPORT] Mobile WebP ({mobile_width}x{mobile_height}): {mobile_kb:.1f} KB (Limit <= 120 KB)")

    # 3. Master lossless PNG
    master_png_path = os.path.join(out_dir, "darshan-about-cutout.png")
    desktop_img.save(master_png_path, "PNG", optimize=True)
    master_kb = os.path.getsize(master_png_path) / 1024.0
    print(f"[EXPORT] Master PNG ({desktop_width}x{desktop_height}): {master_kb:.1f} KB")

    # ------------------------------------------------------------------
    # ACCEPTANCE TEST 1: 4 Backgrounds Composite at 200% Zoom
    # Backgrounds: #070A12 (dark), pure white #FFFFFF, mid-grey #808080, bright magenta #FF00FF
    # Zoom regions: Hair curls, glasses, left hand/sleeve, collar
    # ------------------------------------------------------------------
    print("Generating Acceptance Test 1: 4 Backgrounds composite at 200% zoom...")
    bg_colors = [
        ("site_dark", (7, 10, 18)),
        ("pure_white", (255, 255, 255)),
        ("mid_grey", (128, 128, 128)),
        ("bright_magenta", (255, 0, 255)),
    ]

    # Regions defined on desktop_img (desktop_width x desktop_height):
    # Normalized coordinates relative to (desktop_width, desktop_height):
    # Hair top: x: 30% - 70%, y: 0% - 18%
    # Glasses & Face: x: 38% - 66%, y: 12% - 28%
    # Collar & Upper shirt: x: 35% - 65%, y: 24% - 38%
    # Left hand/sleeve (viewer right): x: 65% - 95%, y: 55% - 85%
    test_regions = [
        ("hair_curls", int(desktop_width * 0.32), int(desktop_height * 0.01), int(desktop_width * 0.68), int(desktop_height * 0.18)),
        ("glasses", int(desktop_width * 0.38), int(desktop_height * 0.12), int(desktop_width * 0.66), int(desktop_height * 0.28)),
        ("collar", int(desktop_width * 0.35), int(desktop_height * 0.24), int(desktop_width * 0.65), int(desktop_height * 0.38)),
        ("left_hand_sleeve", int(desktop_width * 0.66), int(desktop_height * 0.58), int(desktop_width * 0.96), int(desktop_height * 0.84)),
    ]

    # Build composite grid for each background
    for bg_name, bg_rgb in bg_colors:
        # Composite full subject on bg
        full_comp = Image.new("RGB", (desktop_width, desktop_height), bg_rgb)
        full_comp.paste(desktop_img, (0, 0), desktop_img)

        # Create 200% zoom tile composite for the 4 key inspection regions
        crop_tiles = []
        for reg_name, rx1, ry1, rx2, ry2 in test_regions:
            reg_crop = full_comp.crop((rx1, ry1, rx2, ry2))
            reg_zoom = reg_crop.resize((reg_crop.width * 2, reg_crop.height * 2), Image.Resampling.NEAREST)
            crop_tiles.append((reg_name, reg_zoom))

        # Lay out the 4 regions in a 2x2 grid
        tile_w = max(t[1].width for t in crop_tiles)
        tile_h = max(t[1].height for t in crop_tiles)
        sheet_w = tile_w * 2 + 30
        sheet_h = tile_h * 2 + 70
        sheet = Image.new("RGB", (sheet_w, sheet_h), (20, 24, 33))
        draw = ImageDraw.Draw(sheet)

        positions = [
            (10, 30),
            (tile_w + 20, 30),
            (10, tile_h + 40),
            (tile_w + 20, tile_h + 40),
        ]

        for (r_name, r_img), (px, py) in zip(crop_tiles, positions):
            sheet.paste(r_img, (px, py))
            draw.text((px + 5, py - 18), f"{r_name.upper()} (200% ZOOM) ON {bg_name.upper()}", fill=(200, 220, 240))

        out_comp_path = os.path.join(ver_dir, f"acceptance_composite_{bg_name}.png")
        sheet.save(out_comp_path)
        print(f"Saved {out_comp_path}")

    # ------------------------------------------------------------------
    # ACCEPTANCE TEST 2: Side-by-Side 100% Zoom (Original Crop vs New Cutout)
    # ------------------------------------------------------------------
    print("Generating Acceptance Test 2: 100% zoom side-by-side face/hair...")
    # Original raw face/hair: in raw coordinates x: 380-760, y: 470-850 (380x380)
    raw_face = raw_img.crop((380, 470, 760, 850))

    # Corresponding region in desktop_img:
    # Crop box was (110, 450, 920, 1440) -> (810x990)
    # Scale to desktop_img: sx = desktop_width / 810, sy = desktop_height / 990
    sx = desktop_width / crop_w
    sy = desktop_height / crop_h
    df_x1 = int((380 - 110) * sx)
    df_y1 = int((470 - 450) * sy)
    df_x2 = df_x1 + int(380 * sx)
    df_y2 = df_y1 + int(380 * sy)

    new_face_cutout = desktop_img.crop((df_x1, df_y1, df_x2, df_y2))
    new_face_cutout = new_face_cutout.resize(raw_face.size, Image.Resampling.LANCZOS)

    # Composite side-by-side on site dark #070A12
    sbs_w = raw_face.width * 2 + 40
    sbs_h = raw_face.height + 70
    sbs = Image.new("RGB", (sbs_w, sbs_h), (7, 10, 18))
    sbs_draw = ImageDraw.Draw(sbs)

    sbs.paste(raw_face, (15, 45))
    sbs.paste(new_face_cutout, (raw_face.width + 25, 45), new_face_cutout)

    sbs_draw.text((15, 18), "ORIGINAL RAW CROP (1024x1536 SOURCE LIMIT)", fill=(160, 180, 200))
    sbs_draw.text((raw_face.width + 25, 18), "NEW CUTOUT (BIMODAL MATTING + 2X REAL-ESRGAN)", fill=(0, 240, 255))

    sbs_path = os.path.join(ver_dir, "about_cutout_side_by_side_100pct.png")
    sbs.save(sbs_path)
    print(f"Saved 100% zoom side-by-side to {sbs_path}")

    print("=" * 60)
    print("ALL PIPELINE STEPS AND ACCEPTANCE TESTS COMPLETED SUCCESSFULLY!")
    print("=" * 60)

if __name__ == "__main__":
    main()

