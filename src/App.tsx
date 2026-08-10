import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Preloader } from './components/preloader'
import { Header } from './components/header'
import { Film } from './components/film'
import { Dossier } from './components/dossier'
import { Finale } from './components/finale'
import { useReducedMotion } from './hooks/use-reduced-motion'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)
  const [progress, setProgress] = useState(0)
  const lenisRef = useRef<Lenis | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  // hold the film at frame zero until the preloader lifts
  useEffect(() => {
    if (!lenisRef.current) return
    if (loaded) lenisRef.current.start()
    else lenisRef.current.stop()
  }, [loaded, reduced])

  const onProgress = useCallback((n: number, total: number) => {
    setProgress(total > 0 ? n / total : 0)
  }, [])
  const onReady = useCallback(() => {
    setProgress(1)
    setReady(true)
  }, [])

  return (
    <div className="grain scanlines relative bg-ink text-cream">
      {!loaded && <Preloader progress={progress} ready={ready} onDone={() => setLoaded(true)} />}
      <Header lenis={lenisRef} />
      <main>
        <Film onProgress={onProgress} onReady={onReady} />
        <Dossier />
        <Finale />
      </main>
    </div>
  )
}
