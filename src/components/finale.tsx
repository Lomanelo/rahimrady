import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { CinematicVideo } from '../lib/cinematic-video'
import { useReducedMotion } from '../hooks/use-reduced-motion'

export function Finale() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.finale-line',
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.14,
          scrollTrigger: { trigger: '.finale-stage', start: 'top 60%' },
        },
      )
      gsap.fromTo(
        '.finale-cta',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '.finale-stage', start: 'top 45%' },
        },
      )
      gsap.fromTo(
        '.finale-video',
        { scale: 1.15 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} id="contact" className="relative bg-ink" aria-label="Contact">
      {/* tension marquee */}
      <div className="overflow-hidden border-y border-cream/10 py-5" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, half) => (
            <span key={half} className="flex items-center">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="mx-6 flex items-center gap-6 font-mono text-[11px] tracking-widest2 text-dune">
                  LET'S BUILD SOMETHING INTELLIGENT <span className="text-ember">●</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* final shot */}
      <div className="finale-stage relative flex min-h-screen flex-col justify-between overflow-hidden">
        <div className="finale-video absolute inset-0 will-change-transform">
          <CinematicVideo src="/videos/finale.mp4" poster="/images/finale.jpg" dim={0.45} />
        </div>

        <p className="relative z-10 px-6 pt-24 font-mono text-[10px] tracking-widest2 text-dune md:px-12 md:text-[11px]">
          SCENE 06 — <span className="text-ember">TRANSMISSION</span> / FINAL SHOT
        </p>

        <div className="relative z-10 px-6 pb-20 md:px-12 md:pb-28">
          <h2 className="display-hero text-[13vw] leading-[0.9] text-cream md:text-[9vw]">
            <span className="block overflow-hidden">
              <span className="finale-line block">WHAT SHOULD</span>
            </span>
            <span className="block overflow-hidden">
              <span className="finale-line block">
                WE BUILD <span className="text-ember ember-glow">NEXT?</span>
              </span>
            </span>
          </h2>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row md:mt-14 md:gap-6">
            <a
              href="https://rahimrady.com"
              target="_blank"
              rel="noreferrer"
              className="finale-cta group inline-flex items-center justify-between gap-6 border border-ember bg-ember px-8 py-5 font-mono text-[11px] tracking-widest2 text-ink transition-colors duration-300 hover:bg-transparent hover:text-ember"
            >
              GET IN TOUCH
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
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

      {/* end credits */}
      <footer className="flex flex-col items-start justify-between gap-4 border-t border-cream/10 px-6 py-8 font-mono text-[9px] tracking-widest2 text-dune md:flex-row md:items-center md:px-12 md:text-[10px]">
        <span>© 2026 RAHIM RADY</span>
        <span>
          DIRECTED & ENGINEERED BY <span className="text-cream/70">RAHIM RADY</span>
        </span>
        <span>
          FIN<span className="text-ember">.</span>
        </span>
      </footer>
    </section>
  )
}
