# Pragyan Shah — Wuxia Ink & Jade Portfolio

Interactive portfolio built with **React**, **Vite**, **Three.js**, a custom **WebGL GLSL horizon mist shader**, scroll/wind physics, and **Karplus-Strong synthesized Guzheng audio**, designed in a Chinese Guochao / Wuxia Ink & Jade vertical camera stage.

## Features
- **Sticky `100vh` Vertical Camera Stage:** Smoothly damped scroll camera shifting across 6 realms (`Sanctum`, `Lineage`, `Mastery`, `Artifacts`, `Honors`, `Contact`) with rotating top and bottom scroll rollers.
- **3D Bagua Astrolabe & WebGL Mist:** Interactive Three.js Celestial Bagua Astrolabe (`src/components/CelestialAstrolabe3D.jsx`) paired with a procedural GLSL horizon mist shader (`src/components/WebGLMistShader.jsx`).
- **Wind-Driven Canvas & Pendulum Slips:** Shared wind/jolt physics (`src/utils/windPhysics.js`) driving silhouette crane flocks, flowing Qi ribbons, wind-swept petals, and swaying hanging Mastery slips.
- **3D Lacquer Folding Screen (`屏风`):** Showcases **RocketForge 3D**, **Rajshree Electronics**, and **Smart Attendance System** with deckle-edge parchment slips and full case-study modal dossiers.
- **Cursor Graphics & Pentatonic Audio:** Diamond pointer tip, rotating Bagua reticle, Qi ribbon trail, click mandala bursts, and optional Web Audio pentatonic Guzheng chimes (`src/utils/wuxiaAudio.js`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
