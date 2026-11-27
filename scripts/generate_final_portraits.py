import os
import numpy as np
from PIL import Image, ImageFilter, ImageOps
from rembg import new_session, remove

def get_left_boundary(y):
    # Precise left contour of Darshan's arm and body
    if y < 490:
        return 145
    elif 490 <= y < 550:
        return int(145 - (y - 490) * (145 - 122) / 60)
    elif 550 <= y < 620:
        return int(122 - (y - 550) * (122 - 90) / 70) # elbow peak at x=90
    elif 620 <= y < 700:
        return int(90 + (y - 620) * (132 - 90) / 80)
    elif 700 <= y < 780:
        return int(132 + (y - 700) * (182 - 132) / 80)
    elif 780 <= y < 820:
        return int(182 + (y - 780) * (202 - 182) / 40)
    else:
        return 202

def get_right_boundary(y):
    # Precise right contour of Darshan's shoulder, bicep, elbow and body
    if y < 335:
        return 535
    elif 335 <= y < 375:
        # shoulder slope: from neck collar to shoulder corner
        return int(535 + (y - 335) * (615 - 535) / 40)
    elif 375 <= y < 440:
        return int(615 + (y - 375) * (680 - 615) / 65)
    elif 440 <= y < 565:
        return int(680 + (y - 440) * (745 - 680) / 125) # left elbow peak at x=745
    elif 565 <= y < 650:
        return int(745 - (y - 565) * (745 - 726) / 85)
    elif 650 <= y < 750:
        return int(726 - (y - 650) * (726 - 672) / 100)
    elif 750 <= y < 830:
        return int(672 - (y - 750) * (672 - 620) / 80)
    else:
        return 620

def main():
    source_path = '1000218197(1).jpg'
    output_dir = 'public/assets/image'
    os.makedirs(output_dir, exist_ok=True)
    os.makedirs('recordings/portrait_inspection', exist_ok=True)

    print(f'Loading raw source {source_path}...')
    raw_img = Image.open(source_path)

    # Crop x: 120-930, y: 480-1450
    crop_box = (120, 480, 930, 1450)
    cropped = raw_img.crop(crop_box)
    w, h = cropped.size
    print(f'Cropped dimensions: {w}x{h}')

    print('Running isnet-general-use matting...')
    session = new_session('isnet-general-use')
    matting = remove(cropped, session=session)

    rgba = np.array(matting, dtype=np.float32)
    r, g, b, a = rgba[..., 0], rgba[..., 1], rgba[..., 2], rgba[..., 3]
    raw_arr = np.array(cropped, dtype=np.float32)
    raw_r, raw_g, raw_b = raw_arr[..., 0], raw_arr[..., 1], raw_arr[..., 2]

    # Clean top of hair (y < 85)
    a[:85, :] = 0

    # Apply precise boundary mask to remove crowd
    for y in range(h):
        xl = get_left_boundary(y)
        xr = get_right_boundary(y)
        a[y, :xl] = 0
        a[y, xr:] = 0

    # Clean black cap area above left shoulder (y: 310-375, x: 530-615)
    for y in range(310, 375):
        for x in range(530, 615):
            # Darshan's shirt is warm brown (r > 115, g > 70). Black cap has r < 75!
            if raw_r[y, x] < 80:
                a[y, x] = 0

    # Clean burgundy shirt under armpit (y: 440-520, x: 620-680)
    for y in range(440, 520):
        for x in range(620, 680):
            if raw_g[y, x] < 58:
                a[y, x] = 0

    # Feather the alpha edge slightly (1.2px)
    alpha_pil = Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=0.9))
    a = np.array(alpha_pil, dtype=np.float32) / 255.0

    # Neutralize purple/magenta light spill
    # Purple/magenta is where both R and B are high, while G is lower
    # Specifically: (b - g > 15) and (r - g > 15)
    r_norm = r / 255.0
    g_norm = g / 255.0
    b_norm = b / 255.0

    fg_mask = a > 0.05
    magenta_intensity = np.maximum(0.0, np.minimum(r_norm - g_norm, b_norm - g_norm))
    
    # Neutralize purple by suppressing excess blue and balancing red
    # Skin & hair: soften purple rim to warm natural tones
    b_grade = np.where(fg_mask & (b_norm > g_norm), b_norm - (magenta_intensity * 0.82), b_norm)
    r_grade = np.where(fg_mask & (magenta_intensity > 0.08), r_norm - (magenta_intensity * 0.28), r_norm)
    g_grade = np.where(fg_mask & (magenta_intensity > 0.08), g_norm + (magenta_intensity * 0.14), g_norm)

    r_grade = np.clip(r_grade, 0.0, 1.0)
    g_grade = np.clip(g_grade, 0.0, 1.0)
    b_grade = np.clip(b_grade, 0.0, 1.0)

    # Subtle cyan rim light (#00F0FF -> R:0, G:0.94, B:1.0) along upper perimeter
    alpha_mask_pil = Image.fromarray((a * 255).astype(np.uint8))
    eroded = ImageOps.invert(alpha_mask_pil).filter(ImageFilter.MaxFilter(size=5))
    eroded = ImageOps.invert(eroded)
    rim_contour = (a - (np.array(eroded, dtype=np.float32) / 255.0))
    rim_contour = np.clip(rim_contour * 1.6, 0.0, 1.0)

    y_grid = np.linspace(0, 1, h)[:, None]
    rim_falloff = np.clip(1.0 - (y_grid * 0.85), 0.0, 1.0) # only on upper shoulders and hair
    rim_strength = rim_contour * rim_falloff * 0.18 # subtle 18% intensity

    r_final = np.clip(r_grade * (1.0 - rim_strength) + (0.00 * rim_strength), 0.0, 1.0)
    g_final = np.clip(g_grade * (1.0 - rim_strength) + (0.94 * rim_strength), 0.0, 1.0)
    b_final = np.clip(b_grade * (1.0 - rim_strength) + (1.00 * rim_strength), 0.0, 1.0)

    # Assemble transparent cutout
    final_rgba = np.stack([r_final, g_final, b_final, a], axis=-1)
    cutout_img = Image.fromarray((final_rgba * 255).astype(np.uint8))

    # Save transparent cutouts
    cutout_png = os.path.join(output_dir, 'darshan-portrait-cutout.png')
    cutout_webp = os.path.join(output_dir, 'darshan-portrait-cutout.webp')
    cutout_img.save(cutout_png, format='PNG')
    cutout_img.save(cutout_webp, format='WEBP', quality=95)
    print(f'Saved transparent cutout to {cutout_png}')

    # Inspection crops
    cutout_img.save('recordings/portrait_inspection/full_cutout_preview.png')
    closeup = cutout_img.crop((280, 90, 620, 420))
    closeup.save('recordings/portrait_inspection/closeup_hair_glasses.png')
    print('Saved closeup inspection image')

    # STEP 4: BACKGROUND COMPOSITIONS
    # Bottom fade: from y=0.70 to y=0.98 smoothly fades to 0
    fade_start = int(h * 0.70)
    fade_end = int(h * 0.98)
    fade_curve = np.ones((h, w), dtype=np.float32)
    for y in range(fade_start, h):
        if y < fade_end:
            frac = (y - fade_start) / (fade_end - fade_start)
            fade_curve[y, :] = 0.5 * (1.0 + np.cos(np.pi * frac))
        else:
            fade_curve[y, :] = 0.0

    a_faded = a * fade_curve

    # --- VERSION A: INTRO (Pure black #000000 + studio charcoal lift) ---
    intro_bg = np.zeros((h, w, 3), dtype=np.float32)
    xx, yy = np.meshgrid(np.arange(w), np.arange(h))
    dist_intro = np.sqrt(((xx - w * 0.52) / (w * 0.65))**2 + ((yy - h * 0.28) / (h * 0.45))**2)
    charcoal_lift = np.clip(1.0 - dist_intro, 0.0, 1.0) ** 1.8 * 0.14
    intro_bg[..., 0] = charcoal_lift * 0.08
    intro_bg[..., 1] = charcoal_lift * 0.10
    intro_bg[..., 2] = charcoal_lift * 0.14

    alpha_exp = a_faded[..., None]
    intro_rgb = (final_rgba[..., :3] * alpha_exp) + (intro_bg * (1.0 - alpha_exp))
    intro_composite = np.zeros((h, w, 4), dtype=np.float32)
    intro_composite[..., :3] = intro_rgb
    intro_composite[..., 3] = 1.0
    intro_img = Image.fromarray((intro_composite * 255).astype(np.uint8))

    intro_webp = os.path.join(output_dir, 'darshan-portrait-intro.webp')
    intro_png = os.path.join(output_dir, 'darshan-portrait-intro.png')
    intro_img.save(intro_webp, format='WEBP', quality=92)
    intro_img.save(intro_png, format='PNG')
    print(f'Saved Intro portrait: {intro_webp} ({os.path.getsize(intro_webp)//1024} KB)')

    # Mobile responsive Intro (520px)
    mobile_intro = intro_img.resize((520, int(520 * (h / w))), Image.Resampling.LANCZOS)
    mobile_intro_webp = os.path.join(output_dir, 'darshan-portrait-intro-mobile.webp')
    mobile_intro.save(mobile_intro_webp, format='WEBP', quality=88)
    print(f'Saved Mobile Intro portrait: {mobile_intro_webp} ({os.path.getsize(mobile_intro_webp)//1024} KB)')

    # --- VERSION B: HERO (Dark #070A12 + faint cyan/emerald radial glow) ---
    hero_bg = np.zeros((h, w, 3), dtype=np.float32)
    hero_bg[..., 0] = 7 / 255.0
    hero_bg[..., 1] = 10 / 255.0
    hero_bg[..., 2] = 18 / 255.0

    dist_hero = np.sqrt(((xx - w * 0.50) / (w * 0.70))**2 + ((yy - h * 0.35) / (h * 0.50))**2)
    cyan_glow = np.clip(1.0 - dist_hero, 0.0, 1.0) ** 2.2 * 0.08
    emerald_glow = np.clip(1.0 - dist_hero, 0.0, 1.0) ** 2.5 * 0.04
    hero_bg[..., 1] += (cyan_glow * 0.8 + emerald_glow * 0.9)
    hero_bg[..., 2] += (cyan_glow * 1.0)
    hero_bg = np.clip(hero_bg, 0.0, 1.0)

    hero_rgb = (final_rgba[..., :3] * alpha_exp) + (hero_bg * (1.0 - alpha_exp))
    hero_composite = np.zeros((h, w, 4), dtype=np.float32)
    hero_composite[..., :3] = hero_rgb
    hero_composite[..., 3] = 1.0
    hero_img = Image.fromarray((hero_composite * 255).astype(np.uint8))

    hero_webp = os.path.join(output_dir, 'darshan-portrait-hero.webp')
    hero_png = os.path.join(output_dir, 'darshan-portrait-hero.png')
    hero_img.save(hero_webp, format='WEBP', quality=92)
    hero_img.save(hero_png, format='PNG')
    print(f'Saved Hero portrait: {hero_webp} ({os.path.getsize(hero_webp)//1024} KB)')

    # Mobile responsive Hero (520px)
    mobile_hero = hero_img.resize((520, int(520 * (h / w))), Image.Resampling.LANCZOS)
    mobile_hero_webp = os.path.join(output_dir, 'darshan-portrait-hero-mobile.webp')
    mobile_hero.save(mobile_hero_webp, format='WEBP', quality=88)
    print(f'Saved Mobile Hero portrait: {mobile_hero_webp} ({os.path.getsize(mobile_hero_webp)//1024} KB)')

if __name__ == '__main__':
    main()

