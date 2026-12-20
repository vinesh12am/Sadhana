# A Birthday Written in Memories — Sadhana 🤍

A static, responsive, animated birthday website. No build step.

## Run it
- Easiest: double-click `index.html` (works from `file://`).
- Or serve the folder: `python3 -m http.server 5173` then open http://localhost:5173
  (or `npm start`).

## Add your music
Put your file at `public/audio/background-music.mp3` (name and volume are set in `src/js/config.js`).
Music never autoplays; she taps play. Until a file exists, a soft generated ambient pad plays instead.

## Edit photos and captions
Everything lives in `src/data/photo-manifest.js` (filename, caption, alt text, `objectPosition`, row).
Photos sit in `public/images/`. Each frame uses the photo's real aspect ratio, so nothing is cropped or stretched,
and photos in a row share the same height and never overlap.

## Deploy (free, static)
- **Netlify**: drag the whole folder onto https://app.netlify.com/drop
- **GitHub Pages**: push the folder to a repo, Settings > Pages > deploy from `main` / root
- **Vercel**: `npx vercel --prod` in this folder

Fonts load from Google Fonts, so the first view needs internet (fallback fonts are set).
