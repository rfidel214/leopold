# Leupold Custom Fonts

This directory should contain the custom Leupold brand fonts extracted from the Figma design.

## Required Font Files

### 1. Pure Heart (Hero Font)
For "BE RELENTLESS" tagline:
- `pure-heart-bold.woff2`

### 2. Metropolis (Body Font)
For all body text and navigation:
- `metropolis-regular.woff2`
- `metropolis-medium.woff2` 
- `metropolis-semibold.woff2`

### 3. Factoria (Display Font - Optional)
For "BECOME A CORE INSIDER" heading:
- `factoria-ultra.woff2`

## How to Get the Fonts

### From Figma:
1. Open the Figma design file
2. Select a text element using the font
3. In the right panel, click on the font name
4. Click "Download" if available, or check the design system documentation

### From Leupold Brand Assets:
Contact the Leupold marketing team for official brand font files.

### Temporary Fallback:
Currently using system fallback fonts:
- Pure Heart → "Brush Script MT", cursive
- Metropolis → "Inter"

## Installation

Once you have the font files:

1. Place the `.woff2` files in this directory (`public/fonts/`)
2. Restart the dev server (`npm run dev`)
3. The fonts should load automatically

## Notes

- Font files should be in WOFF2 format for best performance
- Make sure you have proper licensing for these fonts
- The current fallback fonts provide similar styling but don't match exactly
