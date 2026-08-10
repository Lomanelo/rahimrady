import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const SLATES = ['SIGNAL FOUND', 'CALIBRATING LIGHT', 'LOADING WORLD']

export function Preloader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const doneRef = useRef(false)

  useEffect(() => {
    const start = performance.now()
    const DURATION = 1500
    let raf = 0

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION)
      // ease so the counter feels mechanical, not linear
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(step)
      } else if (!doneRef.current) {
        doneRef.current = true
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          delay: 0.15,
          onComplete: onDone,
        })
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  const slate = SLATES[Math.min(SLATES.length - 1, Math.floor((progress / 100) * SLATES.length))]

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-8 md:px-12"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-widest2 text-dune">
        <span>RAHIM RADY</span>
        <span>EST. SIGNAL 001</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-3 font-mono text-[11px] tracking-widest2 text-ember">{slate}</p>
          <div className="h-px w-40 bg-smoke md:w-64">
            <div className="chapter-rule h-px" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <span className="display-hero text-6xl text-cream md:text-8xl">{progress}</span>
      </div>
    </div>
  )
}
