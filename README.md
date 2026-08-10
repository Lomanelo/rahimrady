# RAHIM RADY — Building Intelligent Things

A cinematic portfolio experience. Six scenes, one story: **one person building intelligent things.**

Ink black · charcoal · cream · neon orange.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger (scroll choreography)
- Lenis (smooth scrolling)
- Cinematic stills & video generated with Higgsfield (Nano Banana Pro + Veo 3.1)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## The scenes

| Scene | Section        | Asset                                            |
| ----- | -------------- | ------------------------------------------------ |
| 01    | The Arrival    | `/videos/hero.mp4` · `/images/arrival.jpg`       |
| 02    | The Builder    | `/videos/builder.mp4` · `/images/builder.jpg`    |
| 03    | The Intelligence (HireLens) | `/videos/hirelens.mp4` · `/images/hirelens.jpg` |
| 04    | The Work       | `/images/{hirelens,scryped,optimus,rouhalia}.jpg` |
| 05    | Signals        | `/images/portrait.jpg`                           |
| 06    | Transmission   | `/videos/finale.mp4` · `/images/finale.jpg`      |

## Swapping video assets

Drop a new mp4 over the matching file in `public/videos/`. That's it.

- Every video has a poster still (`public/images/*.jpg`) that renders instantly and
  whenever the video is missing, still loading, or the visitor prefers reduced motion —
  the site degrades gracefully with no code changes.
- Keep clips short (6–10 s loops), 1920 px wide, H.264, no audio track.
- `node scripts/optimize-images.mjs` converts freshly dropped PNG stills in
  `public/images/` into web-weight JPEGs.
