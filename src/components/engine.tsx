import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CinematicVideo } from '../lib/cinematic-video'
import { useReducedMotion } from '../hooks/use-reduced-motion'

const STAGES = [
  { id: 'CV PDF', desc: 'a raw career document enters' },
  { id: 'EXTRACTION', desc: 'text is pulled from the PDF' },
  { id: 'LLM', desc: 'a language model reads the career' },
  { id: 'SKILLS', desc: 'skills identified, with evidence' },
  { id: 'EMBEDDINGS', desc: 'meaning becomes vectors' },
  { id: 'SEMANTIC MATCH', desc: 'the CV meets the job description' },
  { id: 'MATCH SCORE', desc: 'matched & missing, quantified' },
  { id: 'QUESTIONS', desc: 'interviews generated from the gaps' },
]

const MATCHED = ['PYTHON', 'FASTAPI', 'LLM APPS', 'REST APIS', 'EMBEDDINGS']
const MISSING = ['KUBERNETES', 'GO']

const QUESTIONS = [
  'How would you scale a FastAPI service under heavy load?',
  'Walk me through your semantic matching pipeline.',
  'How do you evaluate embedding quality?',
]

export function Engine() {
  const sectionRef = useRef<HTMLElement>(null)
  const scoreRef = useRef<HTMLSpanElement>(null)
  const dialRef = useRef<SVGCircleElement>(null)
  const [stage, setStage] = useState(0)
  const scorePlayed = useRef(false)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) {
      setStage(STAGES.length - 1)
      if (scoreRef.current) scoreRef.current.textContent = '87'
      if (dialRef.current) dialRef.current.style.strokeDashoffset = `${264 - 264 * 0.87}`
      return
    }

    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: '.engine-pin',
          start: 'top top',
          end: '+=420%',
          scrub: 0.4,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length))
            setStage((prev) => (prev === idx ? prev : idx))
          },
        },
      })

      gsap.fromTo(
        '.engine-title-line',
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '.engine-intro', start: 'top 75%' },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  // score dial animates the first time its stage becomes active
  useLayoutEffect(() => {
    if (stage >= 6 && !scorePlayed.current && scoreRef.current && dialRef.current) {
      scorePlayed.current = true
      const obj = { v: 0 }
      gsap.to(obj, {
        v: 87,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => {
          if (scoreRef.current) scoreRef.current.textContent = String(Math.round(obj.v))
          if (dialRef.current) dialRef.current.style.strokeDashoffset = `${264 - 264 * (obj.v / 100)}`
        },
      })
    }
  }, [stage])

  return (
    <section ref={sectionRef} id="engine" className="relative bg-ink" aria-label="HireLens case study">
      {/* intro */}
      <div className="engine-intro px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-40">
        <p className="mb-6 font-mono text-[10px] tracking-widest2 text-dune md:text-[11px]">
          SCENE 03 — <span className="text-ember">THE INTELLIGENCE</span> / CASE STUDY: HIRELENS
        </p>
        <h2 className="display-hero max-w-5xl text-5xl text-cream md:text-8xl">
          <span className="block overflow-hidden">
            <span className="engine-title-line block">AN ENGINE</span>
          </span>
          <span className="block overflow-hidden">
            <span className="engine-title-line block">
              THAT <span className="text-stroke-ember">READS</span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="engine-title-line block">CAREERS.</span>
          </span>
        </h2>
        <p className="mt-8 max-w-xl text-sm font-light leading-relaxed text-cream/70 md:text-base">
          HireLens takes a CV and a job description, and understands both. Skills are extracted by LLMs,
          compared through embeddings, scored by semantic similarity — and turned into the interview
          before the interview. Scroll to run the pipeline.
        </p>
      </div>

      {/* pinned pipeline */}
      <div className="engine-pin relative h-screen overflow-hidden">
        <CinematicVideo src="/videos/hirelens.mp4" poster="/images/hirelens.jpg" dim={0.78} />

        <div className="relative z-10 grid h-full grid-cols-1 gap-6 px-6 py-24 md:grid-cols-2 md:gap-12 md:px-12">
          {/* left: stages */}
          <ol className="flex flex-col justify-center gap-2.5 md:gap-4" aria-label="Pipeline stages">
            {STAGES.map((s, i) => {
              const active = i === stage
              const passed = i < stage
              return (
                <li key={s.id} className="flex items-center gap-4">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                      active ? 'bg-ember shadow-[0_0_12px_rgba(255,90,31,0.9)]' : passed ? 'bg-ember/50' : 'bg-cream/20'
                    }`}
                  />
                  <span
                    className={`display-hero text-xl transition-colors duration-500 md:text-4xl ${
                      active ? 'text-ember' : passed ? 'text-cream/70' : 'text-cream/25'
                    }`}
                  >
                    {s.id}
                  </span>
                  <span
                    className={`hidden font-mono text-[10px] tracking-wider transition-opacity duration-500 lg:inline ${
                      active ? 'text-cream/60 opacity-100' : 'opacity-0'
                    }`}
                  >
                    {s.desc}
                  </span>
                </li>
              )
            })}
          </ol>

          {/* right: live readout */}
          <div className="relative hidden items-center md:flex">
            <div className="relative min-h-[380px] w-full max-w-md border border-cream/10 bg-ink/70 p-8 backdrop-blur-sm">
              <p className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-widest2 text-dune">
                <span>HIRELENS://RUNTIME</span>
                <span className="text-ember">{String(stage + 1).padStart(2, '0')}/08</span>
              </p>

              {/* stage 0–1: document */}
              <div className={`transition-opacity duration-500 ${stage <= 1 ? 'opacity-100' : 'pointer-events-none absolute inset-x-8 opacity-0'}`}>
                <div className="space-y-3">
                  {[92, 78, 85, 60, 88, 45, 70].map((w, i) => (
                    <div
                      key={i}
                      className={`h-2 transition-colors duration-700 ${stage >= 1 && i % 2 === 0 ? 'bg-ember/60' : 'bg-cream/15'}`}
                      style={{ width: `${w}%` }}
                    />
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] tracking-wider text-cream/50">
                  {stage === 0 ? 'cv_rahim_rady.pdf — 2 pages' : 'extracting text layer… ok'}
                </p>
              </div>

              {/* stage 2–3: skills */}
              <div className={`transition-opacity duration-500 ${stage === 2 || stage === 3 ? 'opacity-100' : 'pointer-events-none absolute inset-x-8 opacity-0'}`}>
                <div className="flex flex-wrap gap-2">
                  {['PYTHON', 'FASTAPI', 'LLM APPS', 'EMBEDDINGS', 'REST APIS', 'FIREBASE', 'GIT'].map((sk, i) => (
                    <span
                      key={sk}
                      className={`border px-3 py-1.5 font-mono text-[10px] tracking-wider transition-all duration-500 ${
                        stage >= 3 ? 'border-ember/60 text-ember' : 'border-cream/20 text-cream/50'
                      }`}
                      style={{ transitionDelay: `${i * 90}ms` }}
                    >
                      {sk}
                    </span>
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] tracking-wider text-cream/50">
                  {stage === 2 ? 'llm parsing career context…' : '7 skills · evidence attached'}
                </p>
              </div>

              {/* stage 4–5: vectors */}
              <div className={`transition-opacity duration-500 ${stage === 4 || stage === 5 ? 'opacity-100' : 'pointer-events-none absolute inset-x-8 opacity-0'}`}>
                <div className="flex h-32 items-end gap-1.5">
                  {[0.7, 0.4, 0.9, 0.3, 0.8, 0.55, 0.95, 0.45, 0.65, 0.85, 0.35, 0.75].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 transition-all duration-700 ${stage >= 5 && h > 0.6 ? 'bg-ember/70' : 'bg-cream/20'}`}
                      style={{ height: `${h * 100}%`, transitionDelay: `${i * 60}ms` }}
                    />
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] tracking-wider text-cream/50">
                  {stage === 4 ? 'text-embedding vectors · 1536d' : 'cosine similarity: cv ↔ job description'}
                </p>
              </div>

              {/* stage 6–7: score + questions */}
              <div className={`transition-opacity duration-500 ${stage >= 6 ? 'opacity-100' : 'pointer-events-none absolute inset-x-8 opacity-0'}`}>
                <div className="flex items-center gap-6">
                  <div className="relative h-24 w-24 shrink-0">
                    <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90">
                      <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(240,233,220,0.1)" strokeWidth="3" />
                      <circle
                        ref={dialRef}
                        cx="48"
                        cy="48"
                        r="42"
                        fill="none"
                        stroke="#ff5a1f"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="264"
                        strokeDashoffset="264"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-xl text-cream">
                      <span ref={scoreRef}>0</span>%
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {MATCHED.map((m) => (
                        <span key={m} className="border border-ember/50 px-2 py-0.5 font-mono text-[9px] text-ember">
                          {m}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {MISSING.map((m) => (
                        <span key={m} className="border border-cream/20 px-2 py-0.5 font-mono text-[9px] text-cream/40 line-through">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`mt-6 space-y-2.5 transition-opacity duration-700 ${stage >= 7 ? 'opacity-100' : 'opacity-30'}`}>
                  {QUESTIONS.map((q, i) => (
                    <p key={i} className="font-mono text-[10px] leading-relaxed tracking-wider text-cream/60">
                      <span className="text-ember">Q{i + 1}</span> {q}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* mobile readout: compact strip */}
          <div className="flex items-start md:hidden">
            <p className="border border-cream/10 bg-ink/70 px-4 py-3 font-mono text-[10px] leading-relaxed tracking-wider text-cream/60">
              <span className="text-ember">{STAGES[stage].id}</span> — {STAGES[stage].desc}
            </p>
          </div>
        </div>
      </div>

      {/* outro CTA */}
      <div className="flex flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-12 md:py-28">
        <p className="max-w-md text-sm font-light leading-relaxed text-cream/70">
          Document processing, LLM orchestration, embeddings, semantic scoring and question generation —
          exposed through a clean FastAPI service.
        </p>
        <a
          href="https://github.com/Lomanelo/hirelens"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 border border-cream/20 px-6 py-4 font-mono text-[11px] tracking-widest2 text-cream transition-colors duration-300 hover:border-ember hover:text-ember"
        >
          VIEW SOURCE
          <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
        </a>
      </div>
    </section>
  )
}
