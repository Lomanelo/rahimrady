import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    handle: 'rahimrady@gmail.com',
    href: 'mailto:rahimrady@gmail.com',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    handle: 'rahim-rady',
    href: 'https://www.linkedin.com/in/rahim-rady-0a9a7a248/',
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    handle: '@rahimrady',
    href: 'https://www.instagram.com/rahimrady/',
  },
]

export function Finale() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.finale-line',
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        },
      )
      gsap.fromTo(
        '.finale-cta',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 45%' },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden bg-ink" aria-label="Contact">
      {/* transmission marquee */}
      <div className="overflow-hidden border-y border-cream/10 py-4" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, half) => (
            <span key={half} className="flex items-center">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="mx-6 flex items-center gap-6 font-mono text-[11px] tracking-widest2 text-dune">
                  END OF TRANSMISSION <span className="font-jp text-ember">鬼</span> LET'S BUILD SOMETHING INTELLIGENT
                  <span className="text-ember">●</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex min-h-[88vh] flex-col justify-between px-6 pb-16 pt-20 md:px-12 md:pb-24">
        <span
          className="text-stroke-thin display-hero pointer-events-none absolute -left-6 bottom-0 select-none text-[46vw] leading-[0.8] opacity-30 md:text-[30vw]"
          aria-hidden="true"
        >
          01
        </span>

        <p className="relative z-10 font-mono text-[10px] tracking-widest2 text-dune md:text-[11px]">
          FILE 06 — <span className="text-ember">TRANSMISSION</span> / OPEN CHANNEL
        </p>

        <div className="relative z-10">
          <h2 className="display-hero text-[14vw] leading-[0.9] text-cream md:text-[9.5vw]">
            <span className="block overflow-hidden">
              <span className="finale-line block">WHAT SHOULD</span>
            </span>
            <span className="block overflow-hidden">
              <span className="finale-line block">
                WE <span className="text-stroke-ember">BUILD</span>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="finale-line text-ember ember-glow block">NEXT?</span>
            </span>
          </h2>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-start md:mt-14 md:gap-6">
            <div className="finale-cta flex flex-col">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="contact-channels"
                className="group inline-flex items-center justify-between gap-6 border border-ember bg-ember px-8 py-5 font-mono text-[11px] tracking-widest2 text-ink transition-colors duration-300 hover:bg-transparent hover:text-ember"
              >
                GET IN TOUCH
                <span
                  className={`transition-transform duration-300 ${open ? 'rotate-45 text-current' : 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5'}`}
                >
                  {open ? '×' : '↗'}
                </span>
              </button>

              <div
                id="contact-channels"
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  open ? 'mt-3 max-h-80 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <ul className="hud-corner border border-cream/15 bg-ink/90 backdrop-blur-sm" role="list">
                  {CHANNELS.map((ch) => (
                    <li key={ch.id} className="border-b border-cream/10 last:border-b-0">
                      <a
                        href={ch.href}
                        target={ch.id === 'email' ? undefined : '_blank'}
                        rel={ch.id === 'email' ? undefined : 'noreferrer'}
                        className="group flex items-center justify-between gap-8 px-5 py-4 transition-colors duration-300 hover:bg-ember/10"
                      >
                        <span className="flex flex-col gap-1">
                          <span className="font-mono text-[9px] tracking-widest2 text-ember">{ch.label}</span>
                          <span className="font-mono text-[11px] tracking-wider text-cream/80 transition-colors group-hover:text-cream">
                            {ch.handle}
                          </span>
                        </span>
                        <span className="font-mono text-cream/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="https://github.com/Lomanelo"
              target="_blank"
              rel="noreferrer"
              className="finale-cta group inline-flex items-center justify-between gap-6 border border-cream/30 px-8 py-5 font-mono text-[11px] tracking-widest2 text-cream transition-colors duration-300 hover:border-ember hover:text-ember"
            >
              VIEW GITHUB
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </div>
        </div>
      </div>

      <footer className="relative z-10 flex flex-col items-start justify-between gap-3 border-t border-cream/10 px-6 py-7 font-mono text-[9px] tracking-widest2 text-dune md:flex-row md:items-center md:px-12 md:text-[10px]">
        <span>© 2026 RAHIM RADY</span>
        <span className="font-jp tracking-[0.5em]">ラヒム・ラディ</span>
        <span>
          ONI://PROTOCOL — FIN<span className="text-ember">.</span>
        </span>
      </footer>
    </section>
  )
}
