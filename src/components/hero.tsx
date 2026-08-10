import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { CinematicVideo } from '../lib/cinematic-video'
import { useReducedMotion } from '../hooks/use-reduced-motion'

function Letters({ word, className = '' }: { word: string; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden align-top ${className}`}>
      {word.split('').map((ch, i) => (
        <span key={i} className="hero-letter inline-block will-change-transform">
          {ch}
        </span>
      ))}
    </span>
  )
}

export function Hero({ started }: { started: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const entered = useRef(false)

  // hide the name while the preloader is still lifting
  useLayoutEffect(() => {
    if (reduced || entered.current) return
    const ctx = gsap.context(() => {
      gsap.set('.hero-letter', { yPercent: 110 })
      gsap.set('.hero-meta', { opacity: 0 })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  // entrance — plays once the preloader lifts
  useEffect(() => {
    if (!started || entered.current) return
    entered.current = true
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.hero-letter', '.hero-meta'], { clearProps: 'all', opacity: 1, yPercent: 0 })
        return
      }
      gsap.fromTo(
        '.hero-letter',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.045, delay: 0.1 },
      )
      gsap.fromTo(
        '.hero-meta',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.9 },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [started, reduced])

  // scroll choreography — the name splits through depth as the film begins
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
      tl.to('.hero-line-1', { xPercent: -18, ease: 'none' }, 0)
        .to('.hero-line-2', { xPercent: 18, ease: 'none' }, 0)
        .to('.hero-title', { scale: 1.12, opacity: 0.05, ease: 'none' }, 0)
        .to('.hero-video', { scale: 1.1, ease: 'none' }, 0)
        .to('.hero-meta', { opacity: 0, y: -30, ease: 'none' }, 0)
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} className="relative h-[190vh]" aria-label="Introduction">
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden">
        <div className="hero-video absolute inset-0 will-change-transform">
          <CinematicVideo src="/videos/hero.mp4" poster="/images/arrival.jpg" dim={0.28} />
        </div>

        {/* name */}
        <div className="hero-title pointer-events-none relative z-10 flex h-full flex-col items-center justify-center will-change-transform">
          <h1 className="display-hero text-center text-[23vw] text-cream md:text-[19vw]">
            <span className="hero-line-1 block will-change-transform">
              <Letters word="RAHIM" />
            </span>
            <span className="hero-line-2 block will-change-transform">
              <Letters word="RADY" />
            </span>
          </h1>
        </div>

        {/* metadata layer */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-6 pb-8 md:px-12">
          <p className="hero-meta font-mono text-[10px] leading-relaxed tracking-widest2 text-dune md:text-[11px]">
            SCENE 01
            <br />
            <span className="text-ember">THE ARRIVAL</span>
          </p>
          <p className="hero-meta hidden max-w-xs text-right text-sm font-light leading-relaxed text-cream/80 md:block md:max-w-sm">
            Junior AI Engineer building intelligent products with{' '}
            <span className="text-ember">Python</span>, <span className="text-ember">LLMs</span> and{' '}
            <span className="text-ember">FastAPI</span>.
          </p>
        </div>

        {/* mobile positioning statement */}
        <p className="hero-meta absolute bottom-24 left-6 z-10 max-w-[70vw] text-sm font-light leading-relaxed text-cream/80 md:hidden">
          Junior AI Engineer building intelligent products with <span className="text-ember">Python</span>,{' '}
          <span className="text-ember">LLMs</span> and <span className="text-ember">FastAPI</span>.
        </p>

        {/* scroll cue */}
        <div className="hero-meta absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="font-mono text-[10px] tracking-widest2 text-dune">SCROLL</span>
          <div className="relative h-12 w-px overflow-hidden bg-cream/15">
            <div className="absolute h-4 w-px animate-[scrollcue_1.8s_ease-in-out_infinite] bg-ember" />
          </div>
        </div>
      </div>
      <style>{`@keyframes scrollcue { 0% { top: -30% } 100% { top: 130% } }`}</style>
    </section>
  )
}
