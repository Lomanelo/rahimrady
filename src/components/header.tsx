import { type MutableRefObject, useEffect, useState } from 'react'
import type Lenis from 'lenis'

const LINKS = [
  { id: 'dossier', label: 'DOSSIER' },
  { id: 'contact', label: 'TRANSMISSION' },
]

export function Header({ lenis }: { lenis: MutableRefObject<Lenis | null> }) {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenis.current) lenis.current.scrollTo(el, { offset: 0 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-ink/70 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 py-5 md:px-12">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 font-mono text-xs tracking-widest2 text-cream transition-colors hover:text-ember"
          aria-label="Back to top"
        >
          <span className="font-jp text-base leading-none text-ember">鬼</span>
          R—R
        </button>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Sections">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="font-mono text-[11px] tracking-widest2 text-dune transition-colors hover:text-ember"
            >
              {l.label}
            </button>
          ))}
        </nav>
        <a
          href="https://github.com/Lomanelo"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 font-mono text-[11px] tracking-widest2 text-cream"
        >
          GITHUB
          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember">
            ↗
          </span>
        </a>
      </div>
    </header>
  )
}
