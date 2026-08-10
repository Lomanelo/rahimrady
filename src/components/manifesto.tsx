import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { CinematicVideo } from '../lib/cinematic-video'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const CRAFT = ['PYTHON', 'LLMS', 'EMBEDDINGS', 'FASTAPI', 'PRODUCT', 'DEPLOYMENT', 'ITERATION']

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) {
      // static fallback: show final state, no pin
      const ctx = gsap.context(() => {
        gsap.set('.mf-statement-3, .mf-video, .mf-craft, .mf-craft-item', { opacity: 1 })
      }, sectionRef)
      return () => ctx.revert()
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=320%',
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
        },
      })

      tl.fromTo('.mf-statement-1', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1 })
        .to('.mf-statement-1', { opacity: 0, y: -60, duration: 1 }, '+=0.6')
        .fromTo('.mf-statement-2', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1 })
        .to('.mf-statement-2', { opacity: 0, scale: 1.06, duration: 1 }, '+=0.7')
        .fromTo('.mf-video', { opacity: 0 }, { opacity: 1, duration: 1.2 })
        .fromTo('.mf-statement-3', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, '<+=0.4')
        .fromTo(
          '.mf-craft-item',
          { opacity: 0, yPercent: 60 },
          { opacity: 1, yPercent: 0, duration: 0.5, stagger: 0.18 },
          '+=0.3',
        )
        .to({}, { duration: 0.8 }) // hold the final frame
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-ink" aria-label="Manifesto">
      <div className="mf-video absolute inset-0 opacity-0">
        <CinematicVideo src="/videos/builder.mp4" poster="/images/builder.jpg" dim={0.62} />
      </div>

      <p className="absolute left-6 top-24 z-10 font-mono text-[10px] tracking-widest2 text-dune md:left-12 md:text-[11px]">
        SCENE 02
        <br />
        <span className="text-ember">THE BUILDER</span>
      </p>

      {/* statement 1 */}
      <div className="mf-statement-1 pointer-events-none absolute inset-0 flex items-center justify-center px-6 opacity-0">
        <h2 className="max-w-4xl text-center font-sans text-3xl font-light leading-snug text-cream md:text-6xl">
          I don't just experiment
          <br />
          with AI.
        </h2>
      </div>

      {/* statement 2 */}
      <div className="mf-statement-2 pointer-events-none absolute inset-0 flex items-center justify-center px-6 opacity-0">
        <h2 className="display-hero text-center text-6xl text-cream md:text-[9rem]">
          I BUILD
          <br />
          <span className="text-ember ember-glow">WITH IT.</span>
        </h2>
      </div>

      {/* statement 3 + craft list over the builder video */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-10 px-6 md:gap-14">
        <h2 className="mf-statement-3 max-w-3xl text-center font-sans text-2xl font-light leading-snug text-cream opacity-0 md:text-4xl">
          Idea. System. Product.
          <br />
          <span className="text-dune">Shipped to production.</span>
        </h2>
        <ul className="mf-craft flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-12">
          {CRAFT.map((word, i) => (
            <li key={word} className="overflow-hidden">
              <span className="mf-craft-item inline-flex items-baseline gap-2 opacity-0">
                <span className="font-mono text-[10px] text-ember">0{i + 1}</span>
                <span className="display-hero text-2xl text-cream/90 md:text-4xl">{word}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
