# MD Refat Sheikh

Creative Web Developer from Bangladesh — building interactive, animated web experiences with Three.js, GSAP and Next.js.

Live: https://refat-dev.github.io/mdrefatsheikhh/

## What this is

A single-page site with a live, rotating, realistic Earth rendered in Three.js:

- Custom GLSL shader blending NASA Blue Marble day imagery with night-lights imagery by sun direction
- Separate cloud layer, fresnel atmosphere glow, starfield
- Horizon-arc framing, drag to rotate, mouse parallax
- Dark glassmorphism card styled with Tailwind CSS (CDN) and Poppins

## Structure

- `src/main.ts` — TypeScript source of the Earth scene (typed, commented)
- `assets/main.js` — compiled JavaScript that `index.html` actually loads (GitHub Pages is static)
- `index.html` — page shell, Tailwind/Poppins glass card
- `tsconfig.json` / `package.json` — TypeScript + Three.js tooling

## Build

```bash
npm install
npm run build   # tsc: src/main.ts -> assets/main.js
```
