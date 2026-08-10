import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/use-reduced-motion'

type CinematicVideoProps = {
  /** e.g. "/videos/hero.mp4" — swap files in /public/videos to change scenes */
  src: string
  /** poster / fallback still, e.g. "/images/arrival.jpg" */
  poster: string
  className?: string
  /** dim the media towards ink black (0–1) */
  dim?: number
}

/**
 * Video layer that degrades gracefully: if the mp4 is missing or reduced
 * motion is preferred, the poster still is shown instead. Videos lazy-load
 * only when near the viewport.
 */
export const CinematicVideo = forwardRef<HTMLVideoElement | null, CinematicVideoProps>(
  function CinematicVideo({ src, poster, className = '', dim = 0.35 }, outerRef) {
    const wrapRef = useRef<HTMLDivElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const [inView, setInView] = useState(false)
    const [videoFailed, setVideoFailed] = useState(false)
    const [videoReady, setVideoReady] = useState(false)
    const reduced = useReducedMotion()

    useImperativeHandle(outerRef, () => videoRef.current as HTMLVideoElement)

    useEffect(() => {
      const el = wrapRef.current
      if (!el) return
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
        { rootMargin: '60% 0px' },
      )
      io.observe(el)
      return () => io.disconnect()
    }, [])

    const showVideo = inView && !videoFailed && !reduced

    return (
      <div ref={wrapRef} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        <img
          src={poster}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            showVideo && videoReady ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.background =
              'radial-gradient(ellipse at 50% 60%, #241c14 0%, #0a0908 70%)'
          }}
        />
        {showVideo && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            src={src}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          />
        )}
        <div className="absolute inset-0" style={{ background: `rgba(10,9,8,${dim})` }} />
        <div className="vignette absolute inset-0" />
      </div>
    )
  },
)
