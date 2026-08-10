import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Preloader } from './components/preloader'
import { Header } from './components/header'
import { Hero } from './components/hero'
import { Manifesto } from './components/manifesto'
import { Engine } from './components/engine'
import { Work } from './components/work'
import { Signals } from './components/signals'
import { Finale } from './components/finale'
import { useReducedMotion } from './hooks/use-reduced-motion'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.15,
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
    // pins/measurements depend on the display font being ready
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <div className="grain relative bg-ink text-cream">
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Header lenis={lenisRef} />
      <main>
        <Hero started={loaded} />
        <Manifesto />
        <Engine />
        <Work />
        <Signals />
        <Finale />
      </main>
    </div>
  )
}
