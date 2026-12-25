import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const ARSENAL = [
  'PYTHON',
  'FASTAPI',
  'LLMS',
  'OPENAI API',
  'EMBEDDINGS',
  'SEMANTIC MATCHING',
  'PDF PROCESSING',
  'REST APIS',
  'GIT / GITHUB',
  'FIREBASE',
]

const RECORD = [
  { value: 1, suffix: '', label: 'APP ON THE APP STORE' },
  { value: 8, suffix: '', label: 'AGENT TOOLS WRITTEN' },
  { value: 21, suffix: '', label: 'PULL REQUESTS ON ODORMAP' },
  { value: 3, suffix: '', label: 'LANGUAGES SPOKEN' },
]

export function Dossier() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dossier-reveal',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 62%' },
        },
      )
      gsap.utils.toArray<HTMLElement>('.record-value').forEach((el) => {
        const target = Number(el.dataset.value)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.4,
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

  return (
    <section ref={sectionRef} id="dossier" className="relative bg-ink px-6 py-24 md:px-12 md:py-36" aria-label="Dossier">
      <span
        className="text-stroke-thin display-hero pointer-events-none absolute -right-4 top-8 select-none font-jp text-[40vw] leading-none opacity-40 md:text-[24vw]"
        aria-hidden="true"
      >
        鬼
      </span>

      <p className="dossier-reveal mb-10 font-mono text-[10px] tracking-widest2 text-dune md:text-[11px]">
        FILE 05 — <span className="text-ember">THE DOSSIER</span> / CLASSIFIED
      </p>

      <div className="relative grid gap-12 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
        {/* portrait */}
        <figure className="dossier-reveal hud-corner relative m-0 max-w-[380px]">
          <img
            src="/images/portrait.jpg"
            alt="Portrait of Rahim Rady"
            className="w-full border border-cream/10 object-cover"
            loading="lazy"
          />
          <figcaption className="mt-3 flex items-center justify-between font-mono text-[9px] tracking-widest2 text-dune">
            <span>SUBJECT: R. RADY</span>
            <span className="text-ember">STATUS — ACTIVE</span>
          </figcaption>
        </figure>

        {/* data */}
        <div className="max-w-2xl">
          <div className="dossier-reveal grid grid-cols-2 gap-x-8 gap-y-6 border-b border-cream/10 pb-8 md:grid-cols-3">
            <div>
              <p className="font-mono text-[9px] tracking-widest2 text-dune">CALLSIGN</p>
              <p className="display-hero mt-1 text-2xl text-cream md:text-3xl">
                ONI<span className="text-ember">_</span>01
              </p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-widest2 text-dune">CLASS</p>
              <p className="display-hero mt-1 text-2xl text-cream md:text-3xl">AI ENGINEER</p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-widest2 text-dune">BASE</p>
              <a
                href="https://rahimrady.com"
                target="_blank"
                rel="noreferrer"
                className="display-hero pointer-events-auto mt-1 block text-2xl text-cream underline decoration-ember/50 underline-offset-4 transition-colors hover:text-ember md:text-3xl"
              >
                RAHIMRADY.COM
              </a>
            </div>
          </div>

          <p className="dossier-reveal mt-8 max-w-xl text-sm font-light leading-relaxed text-cream/75 md:text-base">
            Junior AI Engineer and product developer. Takes ideas from zero to production — document
            pipelines, LLM orchestration, embeddings, semantic matching, clean FastAPI services. Calm under
            pressure. Leads people when the job needs it. Builds intelligent things, then ships them.
          </p>

          {/* arsenal */}
          <div className="dossier-reveal mt-10">
            <p className="mb-4 font-mono text-[9px] tracking-widest2 text-dune">ARSENAL</p>
            <ul className="flex flex-wrap gap-2">
              {ARSENAL.map((a) => (
                <li
                  key={a}
                  className="border border-cream/15 px-3 py-1.5 font-mono text-[10px] tracking-wider text-cream/70 transition-colors duration-300 hover:border-ember hover:text-ember"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* record */}
          <div className="mt-12 grid grid-cols-2 gap-px border border-cream/10 bg-cream/10 md:grid-cols-4">
            {RECORD.map((s) => (
              <div key={s.label} className="dossier-reveal bg-ink px-5 py-6">
                <span className="display-hero text-4xl text-cream md:text-5xl">
                  <span className="record-value" data-value={s.value}>
                    {reduced ? s.value : 0}
                  </span>
                  <span className="text-ember">{s.suffix}</span>
                </span>
                <p className="mt-2 font-mono text-[8px] leading-relaxed tracking-widest2 text-dune md:text-[9px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
