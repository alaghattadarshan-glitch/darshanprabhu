import os
import numpy as np
from PIL import Image, ImageFilter, ImageOps
import rembg
from rembg import new_session, remove

def main():
    source_path = '1000218197(1).jpg'
    output_dir = 'public/assets/image'
    os.makedirs(output_dir, exist_ok=True)

    print(f'Loading source image from {source_path}...')
    raw_img = Image.open(source_path)
    width, height = raw_img.size
    print(f'Original dimensions: {width}x{height}')

    # STEP 1: CROP
    # Crop roughly x: 120-930, y: 480-1450 (head to mid-thigh, both elbows, full hair volume)
    crop_box = (120, 480, 930, 1450)
    cropped = raw_img.crop(crop_box)
    print(f'Cropped dimensions: {cropped.size}')
    cropped.save('/tmp/cropped_source.png')

    # STEP 2: BACKGROUND REMOVAL (isnet-general-use)
    print('Executing background removal with isnet-general-use...')
    session = new_session('isnet-general-use')
    # Run rembg with alpha matting enabled
    cutout = remove(
        cropped,
        session=session,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=10,
        alpha_matting_erode_size=10
    )
    print('Background removal completed.')

    # Convert to RGBA numpy array
    rgba = np.array(cutout, dtype=np.float32) / 255.0
    r, g, b, a = rgba[..., 0], rgba[..., 1], rgba[..., 2], rgba[..., 3]

    # STEP 3: COLOR GRADE & PURPLE CAST NEUTRALIZATION
    print('Neutralizing purple/magenta light spill...')
    # Calculate simple color metrics
    # Magenta/purple spill is characterized by (r > g) and (b > g) with high blue component
    magenta_spill = np.maximum(0.0, np.minimum(r - g, b - g))
    
    # Mask where alpha > 0.05
    fg_mask = a > 0.05

    # Neutralize purple spill by reducing the excess blue & red towards green
    # We apply stronger spill suppression near the edges and hair/shoulders
    # Let's compute edge distance/proximity:
    # A softer mask near outer boundary
    alpha_pil = Image.fromarray((a * 255).astype(np.uint8))
    # Slight feathering on alpha (1-1.5px)
    alpha_feathered = alpha_pil.filter(ImageFilter.GaussianBlur(radius=0.8))
    a = np.array(alpha_feathered, dtype=np.float32) / 255.0

    # Spill suppression
    suppress_factor = 0.75  # strength of purple reduction
    b_corrected = np.where(fg_mask & (b > g), b - (magenta_spill * suppress_factor * 0.85), b)
    r_corrected = np.where(fg_mask & (magenta_spill > 0.1), r - (magenta_spill * suppress_factor * 0.35), r)
    g_corrected = np.where(fg_mask & (magenta_spill > 0.1), g + (magenta_spill * 0.15), g)

    # Ensure valid range
    r_corrected = np.clip(r_corrected, 0.0, 1.0)
    g_corrected = np.clip(g_corrected, 0.0, 1.0)
    b_corrected = np.clip(b_corrected, 0.0, 1.0)

    # Subtle cyan rim light (#00F0FF -> R: 0.0, G: 0.94, B: 1.0)
    # Edge detection: alpha eroded vs original alpha
    alpha_eroded = ImageOps.invert(alpha_pil).filter(ImageFilter.MaxFilter(size=5))
    alpha_eroded = ImageOps.invert(alpha_eroded)
    rim_mask = (a - (np.array(alpha_eroded, dtype=np.float32) / 255.0))
    rim_mask = np.clip(rim_mask * 1.5, 0.0, 1.0)
    # Focus rim light on top/shoulders (y < 0.7)
    y_coords = np.linspace(0, 1, a.shape[0])[:, None]
    rim_attenuation = np.clip(1.0 - (y_coords * 0.8), 0.0, 1.0)
    rim_intensity = rim_mask * rim_attenuation * 0.22 # very subtle 22% intensity

    r_final = np.clip(r_corrected * (1.0 - rim_intensity) + (0.00 * rim_intensity), 0.0, 1.0)
    g_final = np.clip(g_corrected * (1.0 - rim_intensity) + (0.94 * rim_intensity), 0.0, 1.0)
    b_final = np.clip(b_corrected * (1.0 - rim_intensity) + (1.00 * rim_intensity), 0.0, 1.0)

    # Reassemble transparent cutout
    final_rgba = np.stack([r_final, g_final, b_final, a], axis=-1)
    cutout_img = Image.fromarray((final_rgba * 255).astype(np.uint8))

    # Save transparent cutout
    cutout_png = os.path.join(output_dir, 'darshan-portrait-cutout.png')
    cutout_webp = os.path.join(output_dir, 'darshan-portrait-cutout.webp')
    cutout_img.save(cutout_png, format='PNG')
    cutout_img.save(cutout_webp, format='WEBP', quality=95)
    print(f'Saved cutout to {cutout_png} and {cutout_webp}')

    # STEP 4: BACKGROUNDS (INTRO & HERO VERSIONS)
    h, w = a.shape
    # Bottom fade mask: from y_frac=0.72 to 0.98, fade alpha smoothly to 0
    fade_start = int(h * 0.70)
    fade_end = int(h * 0.98)
    bottom_fade = np.ones((h, w), dtype=np.float32)
    for y in range(fade_start, h):
        if y < fade_end:
            frac = (y - fade_start) / (fade_end - fade_start)
            # Smooth cosine curve
            bottom_fade[y, :] = 0.5 * (1.0 + np.cos(np.pi * frac))
        else:
            bottom_fade[y, :] = 0.0

    a_intro = a * bottom_fade

    # --- VERSION A: INTRO (Pure black #000000 + soft radial charcoal key-light lift) ---
    print('Generating Intro version...')
    intro_bg = np.zeros((h, w, 3), dtype=np.float32)
    # Studio key-light falloff behind head/shoulders
    center_x = w * 0.52
    center_y = h * 0.28
    xx, yy = np.meshgrid(np.arange(w), np.arange(h))
    dist = np.sqrt(((xx - center_x) / (w * 0.65))**2 + ((yy - center_y) / (h * 0.45))**2)
    charcoal_lift = np.clip(1.0 - dist, 0.0, 1.0) ** 1.8 * 0.12 # soft 12% lift
    intro_bg[..., 0] = charcoal_lift * 0.10
    intro_bg[..., 1] = charcoal_lift * 0.12
    intro_bg[..., 2] = charcoal_lift * 0.16

    # Composite subject over intro_bg using a_intro
    intro_composite = np.zeros((h, w, 4), dtype=np.float32)
    alpha_exp = a_intro[..., None]
    intro_rgb = (final_rgba[..., :3] * alpha_exp) + (intro_bg * (1.0 - alpha_exp))
    intro_composite[..., :3] = intro_rgb
    intro_composite[..., 3] = 1.0 # Opaque solid canvas
    intro_img = Image.fromarray((intro_composite * 255).astype(np.uint8))

    intro_webp = os.path.join(output_dir, 'darshan-portrait-intro.webp')
    intro_png = os.path.join(output_dir, 'darshan-portrait-intro.png')
    intro_img.save(intro_webp, format='WEBP', quality=92)
    intro_img.save(intro_png, format='PNG')
    print(f'Saved Intro portrait to {intro_webp} ({os.path.getsize(intro_webp) // 1024} KB)')

    # Mobile responsive intro variant (width 540)
    mobile_intro = intro_img.resize((540, int(540 * (h / w))), Image.Resampling.LANCZOS)
    mobile_intro_webp = os.path.join(output_dir, 'darshan-portrait-intro-mobile.webp')
    mobile_intro.save(mobile_intro_webp, format='WEBP', quality=88)
    print(f'Saved Mobile Intro portrait to {mobile_intro_webp} ({os.path.getsize(mobile_intro_webp) // 1024} KB)')

    # --- VERSION B: HERO (Dark #070A12 + faint cyan/emerald radial glow) ---
    print('Generating Hero version...')
    hero_bg = np.zeros((h, w, 3), dtype=np.float32)
    # Base #070A12 -> R: 0.027, G: 0.039, B: 0.070
    hero_bg[..., 0] = 7 / 255.0
    hero_bg[..., 1] = 10 / 255.0
    hero_bg[..., 2] = 18 / 255.0

    # Faint cyan/emerald glow behind shoulders
    glow_x = w * 0.50
    glow_y = h * 0.35
    glow_dist = np.sqrt(((xx - glow_x) / (w * 0.7))**2 + ((yy - glow_y) / (h * 0.5))**2)
    cyan_glow = np.clip(1.0 - glow_dist, 0.0, 1.0) ** 2.2 * 0.08
    emerald_glow = np.clip(1.0 - glow_dist, 0.0, 1.0) ** 2.5 * 0.04
    hero_bg[..., 0] += 0.0
    hero_bg[..., 1] += (cyan_glow * 0.8 + emerald_glow * 0.9)
    hero_bg[..., 2] += (cyan_glow * 1.0)
    hero_bg = np.clip(hero_bg, 0.0, 1.0)

    hero_composite = np.zeros((h, w, 4), dtype=np.float32)
    hero_rgb = (final_rgba[..., :3] * alpha_exp) + (hero_bg * (1.0 - alpha_exp))
    hero_composite[..., :3] = hero_rgb
    hero_composite[..., 3] = 1.0
    hero_img = Image.fromarray((hero_composite * 255).astype(np.uint8))

    hero_webp = os.path.join(output_dir, 'darshan-portrait-hero.webp')
    hero_png = os.path.join(output_dir, 'darshan-portrait-hero.png')
    hero_img.save(hero_webp, format='WEBP', quality=92)
    hero_img.save(hero_png, format='PNG')
    print(f'Saved Hero portrait to {hero_webp} ({os.path.getsize(hero_webp) // 1024} KB)')

    # Mobile responsive hero variant (width 540)
    mobile_hero = hero_img.resize((540, int(540 * (h / w))), Image.Resampling.LANCZOS)
    mobile_hero_webp = os.path.join(output_dir, 'darshan-portrait-hero-mobile.webp')
    mobile_hero.save(mobile_hero_webp, format='WEBP', quality=88)
    print(f'Saved Mobile Hero portrait to {mobile_hero_webp} ({os.path.getsize(mobile_hero_webp) // 1024} KB)')

    # Close-up inspection crop of hair and glasses edge at 100% zoom
    # Glasses are roughly at y: 150-350, x: 250-550 in cropped space
    crop_closeup = cutout_img.crop((280, 100, 620, 420))
    os.makedirs('recordings/portrait_inspection', exist_ok=True)
    crop_closeup.save('recordings/portrait_inspection/closeup_hair_glasses.png')
    print('Saved close-up inspection crop to recordings/portrait_inspection/closeup_hair_glasses.png')

if __name__ == '__main__':
    main()

