import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FramePlayer, drawCover } from '../lib/frame-player'
import { useReducedMotion } from '../hooks/use-reduced-motion'

type Chapter = {
  id: string
  code: string
  title: string
  line: string
  kanji: string
  still: string
}

const CHAPTERS: Chapter[] = [
  { id: 's1', code: 'CH·01', title: 'THE MASK', line: 'Every builder forges one.', kanji: '鬼', still: '/images/kf0.jpg' },
  { id: 's2', code: 'CH·02', title: 'THE MERGE', line: 'Man in. Machine on.', kanji: '融合', still: '/images/kf2.jpg' },
  { id: 's3', code: 'CH·03', title: 'THE RUN', line: 'Built to move through systems.', kanji: '疾走', still: '/images/kf3.jpg' },
  { id: 's4', code: 'CH·04', title: 'THE REVEAL', line: 'The man behind the machine.', kanji: '正体', still: '/images/kf4.jpg' },
]

const INTRO = 0.05
const PLAY = 0.8 // portion of each scene share that scrubs frames; the rest holds the end keyframe

function mapProgress(p: number, n: number) {
  if (p <= INTRO) return { scene: 0, t: 0, inner: 0, intro: 1 - p / INTRO }
  const fp = Math.min(0.999999, (p - INTRO) / (1 - INTRO))
  const scene = Math.min(n - 1, Math.floor(fp * n))
  const inner = fp * n - scene
  const t = Math.min(1, inner / PLAY)
  return { scene, t, inner, intro: 0 }
}

type FilmProps = {
  onProgress: (loaded: number, total: number) => void
  onReady: () => void
}

export function Film({ onProgress, onReady }: FilmProps) {
  const reduced = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)
  const frameCounterRef = useRef<HTMLSpanElement>(null)
  const signalRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  const playersRef = useRef<FramePlayer[]>([])
  const postersRef = useRef<(HTMLImageElement | undefined)[]>([])
  const progressRef = useRef(0)
  const dirtyRef = useRef(true)
  const readyFired = useRef(false)

  const [chapter, setChapter] = useState(0)
  const chapterRef = useRef(0)
  const [booted, setBooted] = useState(false)

  // ---- chapter stills double as instant posters while frames stream in ----
  useEffect(() => {
    if (reduced) return
    CHAPTERS.forEach((c, i) => {
      const img = new Image()
      img.onload = () => {
        postersRef.current[i] = img
        dirtyRef.current = true
      }
      img.src = c.still
    })
  }, [reduced])

  // ---- load manifest + frames ----
  useEffect(() => {
    if (reduced) {
      onReady()
      return
    }
    let cancelled = false

    fetch('/frames/manifest.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('no manifest'))))
      .then((manifest: Record<string, number>) => {
        if (cancelled) return
        const players = CHAPTERS.map((c) => new FramePlayer(`/frames/${c.id}`, manifest[c.id] ?? 0))
        playersRef.current = players
        setBooted(true)

        // scene 1 loads first (drives the preloader), then the rest chain in the background
        const s1 = players[0]
        const coarseTarget = Math.ceil(s1.count / 6)
        s1.load((loaded) => {
          dirtyRef.current = true
          onProgress(Math.min(loaded, coarseTarget), coarseTarget)
          if (!readyFired.current && loaded >= coarseTarget) {
            readyFired.current = true
            onReady()
          }
        }).then(async () => {
          if (!readyFired.current) {
            readyFired.current = true
            onReady()
          }
          for (let i = 1; i < players.length; i++) {
            if (cancelled) return
            await players[i].load(() => {
              dirtyRef.current = true
            })
          }
        })
      })
      .catch(() => {
        // no frames yet — site still works, canvas stays ink black with HUD
        if (!readyFired.current) {
          readyFired.current = true
          onReady()
        }
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  // ---- canvas sizing ----
  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      dirtyRef.current = true
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [reduced, booted])

  // ---- scroll driver ----
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress
          dirtyRef.current = true
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [reduced, booted])

  // ---- render loop (only draws when dirty) ----
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const totalFrames = () => playersRef.current.reduce((a, p) => a + p.count, 0)

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!dirtyRef.current) return
      dirtyRef.current = false

      const canvas = canvasRef.current
      const players = playersRef.current
      if (!canvas) return
      const ctx2d = canvas.getContext('2d')
      if (!ctx2d) return

      const n = players.length || CHAPTERS.length
      const p = progressRef.current
      const { scene, t, inner, intro } = mapProgress(p, n)

      // draw the scrubbed frame, falling back to the chapter still
      const img = players[scene]?.frameAt(t) ?? postersRef.current[scene]
      ctx2d.fillStyle = '#0a0908'
      ctx2d.fillRect(0, 0, canvas.width, canvas.height)
      if (img) drawCover(ctx2d, img)

      // HUD via direct DOM (no react re-render per frame)
      if (introRef.current) {
        introRef.current.style.opacity = String(intro)
        introRef.current.style.visibility = intro > 0.01 ? 'visible' : 'hidden'
      }
      if (revealRef.current) {
        const isLast = scene === n - 1
        const o = isLast ? Math.max(0, (inner - PLAY) / (1 - PLAY)) : 0
        revealRef.current.style.opacity = String(o)
        revealRef.current.style.visibility = o > 0.01 ? 'visible' : 'hidden'
      }
      if (frameCounterRef.current && players.length > 0 && players[scene]) {
        const before = players.slice(0, scene).reduce((a, pl) => a + pl.count, 0)
        const cur = before + Math.round(t * Math.max(0, players[scene].count - 1)) + 1
        frameCounterRef.current.textContent = `${String(cur).padStart(4, '0')}/${String(totalFrames()).padStart(4, '0')}`
      }
      if (signalRef.current) {
        signalRef.current.textContent = `${Math.round(p * 100)}%`
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`
      }
      if (chapterRef.current !== scene) {
        chapterRef.current = scene
        setChapter(scene)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced, booted])

  // ---------- reduced-motion fallback: still frames as plain sections ----------
  if (reduced) {
    return (
      <section aria-label="The film">
        {CHAPTERS.map((c) => (
          <figure key={c.id} className="relative m-0">
            <img src={c.still} alt={`${c.title} — ${c.line}`} className="h-screen w-full object-cover" loading="lazy" />
            <figcaption className="absolute bottom-8 left-6 md:left-12">
              <p className="font-mono text-[10px] tracking-widest2 text-ember">{c.code}</p>
              <p className="display-hero text-4xl text-cream md:text-6xl">{c.title}</p>
              <p className="mt-2 text-sm text-cream/70">{c.line}</p>
            </figcaption>
          </figure>
        ))}
      </section>
    )
  }

  const ch = CHAPTERS[chapter]

  return (
    <section ref={rootRef} className="relative" style={{ height: `${CHAPTERS.length * 260 + 60}vh` }} aria-label="The film">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" />

        {/* ---- intro overlay ---- */}
        <div ref={introRef} className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
          <p className="mb-4 font-mono text-[10px] tracking-widest2 text-ember md:text-xs">ONI://PROTOCOL — SIGNAL 001</p>
          <h1 className="display-hero text-center text-[19vw] leading-[0.88] md:text-[15vw]">
            <span className="text-stroke block">RAHIM</span>
            <span className="text-stroke-ember block">RADY</span>
          </h1>
          <p className="mt-5 font-jp text-xs tracking-[0.6em] text-dune md:text-sm">ラヒム・ラディ</p>
          <p className="mt-10 flex items-center gap-3 font-mono text-[10px] tracking-widest2 text-cream/60 md:text-[11px]">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-ember" />
            SCROLL TO RUN THE PROTOCOL
          </p>
        </div>

        {/* ---- final reveal overlay ---- */}
        <div
          ref={revealRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center"
          style={{ opacity: 0, visibility: 'hidden' }}
        >
          <h2 className="display-hero text-center text-[15vw] leading-[0.88] text-cream md:text-[11vw]">
            RAHIM
            <br />
            <span className="text-ember ember-glow">RADY</span>
          </h2>
          <p className="mt-6 max-w-xs px-6 text-center font-mono text-[10px] leading-relaxed tracking-widest2 text-cream/80 md:max-w-none md:text-[11px]">
            JUNIOR AI ENGINEER — BUILDING INTELLIGENT PRODUCTS
            <br />
            PYTHON · LLMS · FASTAPI
          </p>
        </div>

        {/* ---- persistent HUD ---- */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-6 pb-6 md:px-12 md:pb-8">
          <div key={ch.id} className="hud-glitch">
            <p className="font-mono text-[10px] tracking-widest2 text-ember">{ch.code}</p>
            <p className="display-hero mt-1 text-3xl text-cream md:text-5xl">{ch.title}</p>
            <p className="mt-1.5 font-mono text-[10px] tracking-wider text-cream/60 md:text-xs">{ch.line}</p>
          </div>
          <div className="hidden flex-col items-end gap-1 font-mono text-[10px] tracking-widest2 text-dune md:flex">
            <span className="font-jp text-lg text-ember/80">{ch.kanji}</span>
            <span>
              FRAME <span ref={frameCounterRef} className="text-cream/80">0000/0000</span>
            </span>
            <span>
              SIG ONI-01 · <span ref={signalRef} className="text-ember">0%</span>
            </span>
          </div>
        </div>

        {/* film progress bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-px bg-cream/10">
          <div ref={barRef} className="h-px origin-left bg-ember" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  )
}
