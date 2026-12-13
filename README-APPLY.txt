CIVICPULSE HOME MAP TEXT CLARITY FIX

This is a narrowly scoped CSS-only update for the Home page hero map.

Apply:
1. Open your CivicPulse project folder.
2. Copy src/components/home/Hero.module.css from this ZIP into the same path in your project.
3. Replace the existing file.
4. If Vite is running, it should hot-reload. Otherwise run: npm run dev
5. Hard refresh the browser with Ctrl + Shift + R.

What changed:
- Removed the slight default rotation from the map preview card, which can soften small text through browser anti-aliasing.
- Increased the neighbourhood label size and contrast.
- Improved contrast and size for the tiny compass and map-scale labels.

No JSX, layout, map markers, interactions, category cards, or other pages were changed.
