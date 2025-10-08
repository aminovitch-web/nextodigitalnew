import { useEffect, useRef } from 'react'

export default function NeonLayer() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rawLayer = layerRef.current
    if (!rawLayer || reduce) return

    // Narrow to non-null locals used everywhere below
    const layer: HTMLDivElement = rawLayer
    const rawContainer = layer.parentElement?.closest('.hero') as HTMLElement | null
    if (!rawContainer) return
    const container: HTMLElement = rawContainer

    const COUNT = 12
    const MIN = 80, MAX = 220
    const SPEED_MIN = 40, SPEED_MAX = 120
    const NOISE = 18
    const BLUR = 20

    let rect = container.getBoundingClientRect()
    let W = rect.width, H = rect.height
    let last = performance.now()
    let running = true

    type BlobT = {
      el: HTMLSpanElement; x: number; y: number; vx: number; vy: number;
      size: number; speed: number; t: number
    }
    let blobs: BlobT[] = []

    const rand = (a: number, b: number) => Math.random() * (b - a) + a

    function makeBlob(): BlobT {
      const el = document.createElement('span')
      el.className = 'neon'
      Object.assign(el.style, {
        position: 'absolute',
        borderRadius: '999px',
        pointerEvents: 'none',
        willChange: 'transform, opacity',
        filter: `blur(${BLUR}px)`,
        opacity: rand(0.35, 0.7).toFixed(2),
        background:
          'radial-gradient(circle at 50% 50%, rgba(195,176,145,.85), rgba(189,183,107,.12) 60%, transparent 72%)',
        mixBlendMode: 'normal',
      } as CSSStyleDeclaration)

      const size = rand(MIN, MAX)
      el.style.width = `${size}px`
      el.style.height = `${size}px`

      const x = rand(0, W - size)
      const y = rand(0, H - size)

      const speed = rand(SPEED_MIN, SPEED_MAX)
      const angle = rand(0, Math.PI * 2)
      const vx = Math.cos(angle) * speed
      const vy = Math.sin(angle) * speed

      layer.appendChild(el) // <- layer is non-null here
      return { el, x, y, vx, vy, size, speed, t: rand(0, 1000) }
    }

    function measure() {
      rect = container.getBoundingClientRect()
      W = rect.width
      H = rect.height
    }

    function reset() {
      blobs.forEach(b => b.el.remove())
      blobs = []
      measure()
      for (let i = 0; i < COUNT; i++) blobs.push(makeBlob())
    }

    function step(now: number) {
      if (!running) return
      const dt = Math.min(0.032, (now - last) / 1000)
      last = now

      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i]
        b.t += dt * 2.2
        const ax = Math.sin(b.t * 1.7 + i) * NOISE
        const ay = Math.cos(b.t * 1.3 + i * 0.7) * NOISE
        b.vx += ax * dt
        b.vy += ay * dt
        const vmax = b.speed * 1.6
        const v = Math.hypot(b.vx, b.vy)
        if (v > vmax) {
          b.vx = (b.vx / v) * vmax
          b.vy = (b.vy / v) * vmax
        }
        b.x += b.vx * dt
        b.y += b.vy * dt
        if (b.x <= 0) { b.x = 0; b.vx = Math.abs(b.vx) }
        if (b.y <= 0) { b.y = 0; b.vy = Math.abs(b.vy) }
        if (b.x + b.size >= W) { b.x = W - b.size; b.vx = -Math.abs(b.vx) }
        if (b.y + b.size >= H) { b.y = H - b.size; b.vy = -Math.abs(b.vy) }
        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px,0)`
      }
      requestAnimationFrame(step)
    }

    function onVis() {
      running = !document.hidden
      last = performance.now()
      if (running) requestAnimationFrame(step)
    }
    document.addEventListener('visibilitychange', onVis)

    const ro = new ResizeObserver(() => reset())
    ro.observe(container) // <- container is non-null here

    reset()
    requestAnimationFrame(ts => { last = ts; step(ts) })

    return () => {
      running = false
      document.removeEventListener('visibilitychange', onVis)
      ro.disconnect()
      blobs.forEach(b => b.el.remove())
    }
  }, [])

  return <div ref={layerRef} />
}
