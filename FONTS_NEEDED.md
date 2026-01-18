# 🚨 Custom Fonts Required

The Leupold design uses custom brand fonts that need to be added to match the Figma design exactly.

## Current Status

✅ Font infrastructure configured in `src/app/layout.tsx`  
✅ CSS variables set up in `src/styles/theme.css`  
❌ **Font files missing** - Using fallback fonts

## Fonts Needed

### 1. **Pure Heart Bold** (HIGH PRIORITY)
- **Used for**: "BE RELENTLESS" hero tagline in footer
- **Current fallback**: "Brush Script MT", cursive
- **File needed**: `public/fonts/pure-heart-bold.woff2`
- **Figma reference**: Hero/LG/Bold font style

### 2. **Metropolis** (MEDIUM PRIORITY)
- **Used for**: Body text, navigation, buttons
- **Current fallback**: Inter
- **Files needed**:
  - `public/fonts/metropolis-regular.woff2`
  - `public/fonts/metropolis-medium.woff2`
  - `public/fonts/metropolis-semibold.woff2`
- **Figma reference**: Text/MD/Regular, Text/SM/Medium, Button/MD/Semibold

### 3. **Factoria Ultra** (LOW PRIORITY)
- **Used for**: "BECOME A CORE INSIDER" display heading
- **Current fallback**: Inter (Display variant)
- **File needed**: `public/fonts/factoria-ultra.woff2`
- **Figma reference**: Display/SM/Ultra font style

## Where to Get the Fonts

### Option 1: Extract from Figma
1. Open Figma design file
2. Select text using the font
3. Check font panel for download option
4. Export as WOFF2 format

### Option 2: Leupold Brand Assets
Contact Leupold marketing team for official brand font files.

### Option 3: Purchase/License
- Pure Heart: Check font marketplaces (MyFonts, Creative Market, etc.)
- Metropolis: Available on GitHub (likely open source)
- Factoria: Check Fontspring or similar marketplaces

## Installation Steps

1. **Get the font files** (WOFF2 format preferred)
2. **Place in** `public/fonts/` directory
3. **Verify filenames match** what's in `src/app/layout.tsx`:
   - `pure-heart-bold.woff2`
   - `metropolis-regular.woff2`
   - `metropolis-medium.woff2`
   - `metropolis-semibold.woff2`
4. **Restart dev server**: `npm run dev`
5. **Hard refresh browser**: Ctrl+Shift+R

## Visual Comparison

### Before (With Fallbacks)
- "BE RELENTLESS" looks like regular cursive
- Body text uses Inter (close but not exact)

### After (With Custom Fonts)
- "BE RELENTLESS" will have the distinctive brush script style
- Body text will match Figma exactly with proper weights

## Temporary Solution

Currently using fallback fonts that approximate the design:
- **Brush Script MT** for Pure Heart
- **Inter** for Metropolis

While functional, these don't match the Leupold brand exactly. Add custom fonts before production.

## Legal Note

⚠️ Ensure you have proper licensing for all fonts before using in production!
