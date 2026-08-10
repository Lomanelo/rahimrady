# RAHIM RADY — ONI://PROTOCOL

A scroll-driven cinematic character film. Ink black · charcoal · cream · neon orange.

Scrolling is the projector: four AI-generated clips are chained end-frame-to-start-frame
into one continuous story — **THE MASK → THE MERGE → THE RUN → THE REVEAL** — and the
scroll position scrubs through the frames on a full-screen canvas.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- GSAP ScrollTrigger (scroll driver) + Lenis (smooth scroll)
- Canvas frame-sequence playback (no `<video>` elements)
- Assets: Higgsfield — Nano Banana Pro keyframes + Seedance 2.0 clips (start/end frame chained)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## How the film works

- `public/frames/s1..s4/f_0001.jpg …` — the frame sequences (≈15 fps per 6 s clip)
- `public/frames/manifest.json` — `{ "s1": 91, "s2": 91, … }` frame counts
- `src/lib/frame-player.ts` — progressive loader (coarse pass first) + cover-fit canvas draw
- `src/components/film.tsx` — maps scroll progress → (scene, frame), draws, drives the HUD

Scene 1 loads a coarse pass before the preloader lifts; everything else streams in
behind the scroll. Missing frames fall back to the nearest loaded frame, and each
chapter's keyframe still (`public/images/kf*.jpg`) doubles as an instant poster.
Reduced-motion visitors get the keyframe stills as plain sections.

## Replacing the film

1. Drop new clips through the extraction step (ffmpeg):
   `ffmpeg -i clip.mp4 -vf "fps=15,scale=1600:-2" -q:v 4 s1/f_%04d.jpg`
2. Update `public/frames/manifest.json` with the new frame counts.
3. Keyframe stills in `public/images/kf0..kf4.jpg` are the posters / reduced-motion fallbacks.
