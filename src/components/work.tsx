import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/use-reduced-motion'

type Project = {
  index: string
  name: string
  tagline: string
  desc: string
  role: string
  tech: string[]
  image: string
  link?: { href: string; label: string }
  status?: string
}

const PROJECTS: Project[] = [
  {
    index: '01',
    name: 'HIRELENS',
    tagline: 'AI JOB INTELLIGENCE ENGINE',
    desc: 'Reads a CV and a job description, extracts skills with LLMs, matches them semantically through embeddings, scores the fit and generates the interview questions.',
    role: 'CREATOR / AI ENGINEER',
    tech: ['PYTHON', 'FASTAPI', 'OPENAI', 'EMBEDDINGS', 'PDF PROCESSING'],
    image: '/images/hirelens.jpg',
    link: { href: 'https://github.com/Lomanelo/hirelens', label: 'VIEW SOURCE' },
  },
  {
    index: '02',
    name: 'SCRYPED',
    tagline: 'REAL-TIME MULTIPLAYER PRODUCT',
    desc: 'A multiplayer product built from zero — live round-based game mechanics, wallets and staking, engineered for many players acting at once.',
    role: 'CREATOR / DEVELOPER',
    tech: ['REAL-TIME', 'GAME MECHANICS', 'WALLETS', 'STAKING'],
    image: '/images/scryped.jpg',
    status: 'PRIVATE BUILD',
  },
  {
    index: '03',
    name: 'OPTIMUS SOLUTIONS',
    tagline: 'LIVE EDUCATION PLATFORM',
    desc: 'BBA, MBA and DBA programs delivered online. I work across product development, web development, business tooling, platform operations and technical support.',
    role: 'PRODUCT & PLATFORM DEVELOPER',
    tech: ['PRODUCT', 'WEB DEVELOPMENT', 'OPERATIONS', 'BUSINESS TOOLS'],
    image: '/images/optimus.jpg',
    status: 'IN PRODUCTION',
  },
  {
    index: '04',
    name: 'ROUHALIA',
    tagline: 'BOOKING PLATFORM',
    desc: 'A booking product designed and developed end to end — from the visual identity to the reservation flow.',
    role: 'DESIGNER / DEVELOPER',
    tech: ['DESIGN', 'FRONTEND', 'BOOKING FLOW'],
    image: '/images/rouhalia.jpg',
    status: 'SHIPPED',
  },
]

export function Work() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-panel').forEach((panel) => {
        gsap.fromTo(
          panel.querySelector('.work-img'),
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        )
        gsap.fromTo(
          panel.querySelectorAll('.work-reveal'),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: panel, start: 'top 55%' },
          },
        )
        gsap.fromTo(
          panel.querySelector('.work-numeral'),
          { yPercent: 30 },
          {
            yPercent: -30,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} id="work" className="relative bg-ink" aria-label="Selected work">
      <div className="px-6 pb-8 pt-28 md:px-12 md:pt-40">
        <p className="mb-6 font-mono text-[10px] tracking-widest2 text-dune md:text-[11px]">
          SCENE 04 — <span className="text-ember">THE WORK</span>
        </p>
        <h2 className="display-hero text-5xl text-cream md:text-8xl">
          FOUR <span className="text-stroke">WORLDS,</span>
          <br />
          ONE BUILDER.
        </h2>
      </div>

      {PROJECTS.map((p, i) => (
        <article key={p.name} className="work-panel relative flex min-h-screen items-end overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={p.image}
              alt={`${p.name} — ${p.tagline}`}
              className="work-img absolute inset-0 h-full w-full object-cover will-change-transform"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
          </div>

          <span
            className="work-numeral display-hero pointer-events-none absolute right-2 top-12 z-10 text-[38vw] leading-none text-stroke opacity-60 md:right-8 md:text-[24vw]"
            aria-hidden="true"
          >
            {p.index}
          </span>

          <div className="relative z-10 w-full px-6 pb-16 md:px-12 md:pb-24">
            <p className="work-reveal mb-3 font-mono text-[10px] tracking-widest2 text-ember">{p.tagline}</p>
            <h3 className="work-reveal display-hero text-[15vw] leading-none text-cream md:text-[8vw]">{p.name}</h3>
            <div className="mt-6 grid gap-6 md:mt-10 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
              <div>
                <p className="work-reveal max-w-lg text-sm font-light leading-relaxed text-cream/75 md:text-base">
                  {p.desc}
                </p>
                <p className="work-reveal mt-4 font-mono text-[10px] tracking-widest2 text-dune">
                  ROLE — <span className="text-cream/70">{p.role}</span>
                </p>
                <ul className="work-reveal mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li key={t} className="border border-cream/15 px-2.5 py-1 font-mono text-[9px] tracking-wider text-cream/60">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="work-reveal">
                {p.link ? (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 border border-cream/20 px-6 py-4 font-mono text-[11px] tracking-widest2 text-cream transition-colors duration-300 hover:border-ember hover:text-ember"
                  >
                    {p.link.label}
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest2 text-dune">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />
                    {p.status}
                  </span>
                )}
              </div>
            </div>
          </div>
          {i < PROJECTS.length - 1 && <div className="absolute bottom-0 left-6 right-6 h-px bg-cream/10 md:left-12 md:right-12" />}
        </article>
      ))}
    </section>
  )
}
