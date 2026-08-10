import { useEffect, useRef } from 'react'
import gsap from 'gsap'

type PreloaderProps = {
  /** 0–1 loading progress of the opening scene */
  progress: number
  ready: boolean
  onDone: () => void
}

export function Preloader({ progress, ready, onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const leaving = useRef(false)
  const shownAt = useRef(performance.now())

  useEffect(() => {
    if (!ready || leaving.current) return
    leaving.current = true
    const elapsed = performance.now() - shownAt.current
    const wait = Math.max(0, 900 - elapsed) // let the boot read for a beat
    gsap.to(rootRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut',
      delay: wait / 1000,
      onComplete: onDone,
    })
  }, [ready, onDone])

  const pct = Math.round(progress * 100)

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-8 md:px-12"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-widest2 text-dune">
        <span className="flex items-center gap-2.5">
          <span className="font-jp text-sm text-ember">鬼</span> ONI://PROTOCOL
        </span>
        <span>SIGNAL 001</span>
      </div>

      <div className="flex flex-col items-center gap-3">
        <p className="font-jp text-xs tracking-[0.7em] text-dune">起動中</p>
        <p className="font-mono text-[10px] tracking-widest2 text-cream/60">BOOTING CHARACTER FILE</p>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="mb-3 font-mono text-[11px] tracking-widest2 text-ember">
            {pct < 100 ? 'LOADING REEL 01' : 'SIGNAL LOCKED'}
          </p>
          <div className="h-px w-40 bg-smoke md:w-64">
            <div
              className="h-px bg-gradient-to-r from-ember to-transparent transition-[width] duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <span className="display-hero text-6xl text-cream md:text-8xl">{pct}</span>
      </div>
    </div>
  )
}
