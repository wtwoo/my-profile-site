# Profile Image Setup Guide

This directory should contain your profile image for the portfolio website.

## Required Image Files

### 1. Profile Picture (Primary)
**File name:** `profile.webp`
- **Format:** WebP (recommended for modern browsers)
- **Size:** 800x800 pixels
- **File Size:** Under 50KB (recommended: 30-50KB)
- **Requirements:**
  - Square aspect ratio (1:1)
  - Clear, professional photo
  - Transparent or solid background recommended
  - High quality, well-lit portrait

### 2. Fallback Image (Optional but Recommended)
**File name:** `profile.png`
- **Format:** PNG
- **Size:** 800x800 pixels
- **File Size:** Under 100KB
- **Purpose:** Fallback for browsers that don't support WebP

## How to Add Your Image

1. **Prepare your image:**
   - Take a professional photo or use an existing portrait
   - Ensure it's at least 800x800 pixels
   - Crop to square aspect ratio if needed

2. **Convert to WebP format:**

   **Option A: Using Online Tool**
   - Visit https://squoosh.app/
   - Upload your image
   - Select WebP format
   - Adjust quality to 85% (good balance between quality and size)
   - Download as `profile.webp`

   **Option B: Using ImageMagick (Command Line)**
   ```bash
   convert profile.png -resize 800x800 -quality 85 profile.webp
   ```

   **Option C: Using FFmpeg**
   ```bash
   ffmpeg -i profile.png -vf scale=800:800 -c:v libwebp -quality 85 profile.webp
   ```

3. **Place files in this directory:**
   - Copy `profile.webp` to this folder
   - (Optional) Copy `profile.png` for fallback

4. **Test the website:**
   - Open your portfolio in a web browser
   - The profile image should appear in the Hero section
   - If WebP doesn't load, browser will show fallback emoji (👨‍💻)

## Image Optimization Tips

- **Remove Background:** Use https://remove.bg/ for clean background removal
- **Compression:** Use https://tinypng.com/ to compress PNG before conversion
- **Quality Check:** Test the image at different zoom levels to ensure quality

## Troubleshooting

- **Image not appearing?**
  - Check file names (must be exactly `profile.webp` or `profile.png`)
  - Check file location (must be in `assets/images/profile/` directory)
  - Clear browser cache (Ctrl+F5 or Cmd+Shift+R)

- **File too large?**
  - Reduce quality to 75-80% in WebP conversion
  - Crop to remove unnecessary areas
  - Use TinyPNG for additional compression

## HTML Implementation

The website will automatically:
1. Try to load `profile.webp` (modern format)
2. Fall back to `profile.png` if WebP isn't supported
3. Show emoji fallback (👨‍💻) if no image is found

No additional HTML changes needed!
