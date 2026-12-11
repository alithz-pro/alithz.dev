# alithz.dev — Ali Taherzadeh Portfolio

Personal engineering, DevOps, and applied AI portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **React Three Fiber + custom GLSL shaders**, **Lenis**, and **GSAP ScrollTrigger**.

## Highlights

- **Interactive 3D WebGL Hero (`HeroScene3D`)** — Custom GLSL harmonic displacement shader with pointer tracking, orbiting instanced particles, 3 interactive domain modes, and `IntersectionObserver`-gated rendering.
- **Systems & Signal Bento Grid** — Production Full-Stack & Clean Architecture (`cafochino.com`), interactive DevOps pipeline stage inspector, academic credentials, and applied AI coverage across **ML/RL, Computer Vision, NLP, Speech & Signal Processing, and AI Agents**.
- **Interactive Engineering Labs** — Simulated NASA C-MAPSS Remaining Useful Life & Conformal Prediction scrubber (`Jet Engine Hospital`), acoustic modal spectrogram & Web Audio synthesizer (`Dastgah AI`), Cafochino Edge/Docker & RAG inspector, Social-Commerce LLM extractor demo, and a playable `Tetris CLI` canvas tribute.
- **`Ctrl+K` Console & `alithz-sh` Terminal** — Native `<dialog>` command palette with quick section/project navigation, CV download, motion pause/play control, and an interactive CLI (`whoami`, `ls projects`, `research`, `stack --devops`, `teaching`, `references`).
- **Accessibility & Modern Web Standards** — Native `<dialog>` top-layer focus/scroll containment, `document.startViewTransition()` category transitions, progressive CSS scroll-driven reveals, `prefers-reduced-motion` support, and visible motion pause controls.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Static Export

```bash
npm run lint
npx tsc --noEmit
npm run build
```

This generates a static export in `./out` configured for both root domains and GitHub Pages subpaths via `NEXT_PUBLIC_BASE_PATH`.

## GitHub Pages Deployment

Pushes to `main` automatically trigger [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which configures `NEXT_PUBLIC_BASE_PATH` dynamically via `actions/configure-pages`, exports `./out`, and deploys to GitHub Pages.

