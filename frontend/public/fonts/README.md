# Inter Font Setup

This directory should contain Inter font files for self-hosting.

## Option 1: Using @fontsource/inter (Recommended)

Install the package:
```bash
npm install @fontsource/inter
```

Then import in `app/globals.css`:
```css
@import '@fontsource/inter/400.css';
@import '@fontsource/inter/500.css';
@import '@fontsource/inter/600.css';
@import '@fontsource/inter/700.css';
```

## Option 2: Manual Download

1. Download Inter font from: https://rsms.me/inter/
2. Extract the font files
3. Place the following files in this directory:
   - `Inter-Regular.woff2` (weight: 400)
   - `Inter-Medium.woff2` (weight: 500)
   - `Inter-SemiBold.woff2` (weight: 600)
   - `Inter-Bold.woff2` (weight: 700)

The `layout.tsx` file is already configured to use these font files.

