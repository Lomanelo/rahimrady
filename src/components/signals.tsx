import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const STATS = [
  { value: 3, suffix: '+', label: 'YEARS OF PROFESSIONAL EXPERIENCE' },
  { value: 4, suffix: '+', label: 'SHIPPED PRODUCTS & PROJECTS' },
  { value: 6, suffix: '', label: 'PERSON TEAM MANAGED' },
  { value: 1, suffix: '', label: 'AI ENGINEERING PLATFORM' },
]

const ORBIT_INNER = ['PYTHON', 'FASTAPI', 'LLMS', 'OPENAI']
const ORBIT_OUTER = ['EMBEDDINGS', 'GIT', 'FIREBASE', 'REST APIS', 'SEMANTIC MATCHING', 'PDF PROCESSING']

function OrbitRing({
  words,
  duration,
  reverse = false,
}: {
  words: string[]
  duration: number
  reverse?: boolean
}) {
  const ringRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ringRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(ringRef.current, { rotation: reverse ? -360 : 360, duration, repeat: -1, ease: 'none' })
      gsap.to('.orbit-word', { rotation: reverse ? 360 : -360, duration, repeat: -1, ease: 'none' })
    }, ringRef)
    return () => ctx.revert()
  }, [duration, reverse, reduced])

  return (
    <div ref={ringRef} className="absolute inset-0 will-change-transform">
      {words.map((w, i) => {
        const angle = (2 * Math.PI * i) / words.length
        return (
          <span
            key={w}
            className="absolute"
            style={{
              left: `${50 + 50 * Math.cos(angle)}%`,
              top: `${50 + 50 * Math.sin(angle)}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <span className="orbit-word inline-block whitespace-nowrap font-mono text-[9px] tracking-widest2 text-cream/70 will-change-transform md:text-[11px]">
              <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-ember align-middle" />
              {w}
            </span>
          </span>
        )
      })}
    </div>
  )
}

export function Signals() {
  const sectionRef = useRef<HTMLElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  // stat counters
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat-value').forEach((el) => {
        const target = Number(el.dataset.value)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v))
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  // cursor parallax on the orbit system
  useLayoutEffect(() => {
    if (reduced) return
    const el = orbitRef.current
    if (!el) return
    const xTo = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3.out' })
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      xTo(nx * 14)
      yTo(-ny * 10)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced])

  return (
    <section ref={sectionRef} id="signals" className="relative overflow-hidden bg-ink" aria-label="Stats and stack">
      <div className="px-6 pt-28 md:px-12 md:pt-40">
        <p className="mb-6 font-mono text-[10px] tracking-widest2 text-dune md:text-[11px]">
          SCENE 05 — <span className="text-ember">SIGNALS</span>
        </p>
        <h2 className="display-hero text-5xl text-cream md:text-8xl">
          THE SYSTEM
          <br />
          <span className="text-stroke">AROUND ME.</span>
        </h2>
      </div>

      {/* orbit */}
      <div className="flex justify-center px-6 py-20 md:py-28" style={{ perspective: '900px' }}>
        <div
          ref={orbitRef}
          className="relative aspect-square w-[min(86vw,620px)] will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-[12%] rounded-full border border-cream/10" />
          <div className="absolute inset-[-2%] rounded-full border border-cream/5" />

          {/* portrait core */}
          <div className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-ember/30 shadow-[0_0_80px_rgba(255,90,31,0.18)]">
            <img
              src="/images/portrait.jpg"
              alt="Portrait of Rahim Rady"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-ink/20" />
          </div>

          <div className="absolute inset-[12%]">
            <OrbitRing words={ORBIT_INNER} duration={46} />
          </div>
          <div className="absolute inset-[-2%]">
            <OrbitRing words={ORBIT_OUTER} duration={70} reverse />
          </div>
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 border-t border-cream/10 md:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-3 px-6 py-12 md:px-10 md:py-16 ${i > 0 ? 'border-l border-cream/10' : ''} ${
              i === 2 ? 'max-md:border-l-0 max-md:border-t max-md:border-cream/10' : ''
            } ${i === 3 ? 'max-md:border-t max-md:border-cream/10' : ''}`}
          >
            <span className="display-hero text-6xl text-cream md:text-8xl">
              <span className="stat-value" data-value={s.value}>
                {reduced ? s.value : 0}
              </span>
              <span className="text-ember">{s.suffix}</span>
            </span>
            <span className="max-w-[180px] font-mono text-[9px] leading-relaxed tracking-widest2 text-dune md:text-[10px]">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
