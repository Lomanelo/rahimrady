/**
 * Loads a directory of JPEG frames (f_0001.jpg …) and draws them to a canvas
 * with cover-fit. Loading is progressive: a coarse pass (every Nth frame)
 * makes the scene scrubbable almost immediately, then the gaps fill in.
 */
export class FramePlayer {
  readonly count: number
  private urls: string[]
  private frames: (HTMLImageElement | undefined)[]
  private startedLoad = false
  loadedCount = 0

  constructor(dir: string, count: number) {
    this.count = count
    this.urls = Array.from({ length: count }, (_, i) => `${dir}/f_${String(i + 1).padStart(4, '0')}.jpg`)
    this.frames = new Array(count)
  }

  load(onProgress?: (loaded: number, total: number) => void): Promise<void> {
    if (this.startedLoad) return Promise.resolve()
    this.startedLoad = true

    const stride = 6
    const coarse: number[] = []
    const fine: number[] = []
    for (let i = 0; i < this.count; i++) (i % stride === 0 ? coarse : fine).push(i)
    const order = [...coarse, ...fine]

    const CONCURRENCY = 8
    let cursor = 0

    const next = (): Promise<void> => {
      const idx = order[cursor++]
      if (idx === undefined) return Promise.resolve()
      return this.loadFrame(idx).then(() => {
        onProgress?.(this.loadedCount, this.count)
        return next()
      })
    }

    return Promise.all(Array.from({ length: CONCURRENCY }, next)).then(() => undefined)
  }

  private loadFrame(idx: number): Promise<void> {
    return new Promise((resolve) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        this.frames[idx] = img
        this.loadedCount++
        resolve()
      }
      img.onerror = () => resolve() // missing frame: nearest neighbour will cover
      img.src = this.urls[idx]
    })
  }

  /** nearest loaded frame to t∈[0,1] */
  frameAt(t: number): HTMLImageElement | undefined {
    const target = Math.round(Math.min(1, Math.max(0, t)) * (this.count - 1))
    if (this.frames[target]) return this.frames[target]
    for (let d = 1; d < this.count; d++) {
      const lo = target - d
      const hi = target + d
      if (lo >= 0 && this.frames[lo]) return this.frames[lo]
      if (hi < this.count && this.frames[hi]) return this.frames[hi]
    }
    return undefined
  }
}

export function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement) {
  const cw = ctx.canvas.width
  const ch = ctx.canvas.height
  const iw = img.naturalWidth
  const ih = img.naturalHeight
  const s = Math.max(cw / iw, ch / ih)
  const dw = iw * s
  const dh = ih * s
  ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh)
}
