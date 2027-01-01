import { useEffect } from 'react'
import type { RefObject } from 'react'

const IDLE_MS = 2500 // after this long without mouse movement, the scan wave takes over
const CYCLE_MS = 5600 // one scan wave every 5.6 s…
const SWEEP_MS = 2600 // …taking 2.6 s to cross the name
const FIRST_SWEEP_MS = 1800 // wait for the intro animation before the first wave

/**
 * "X-ray lens" over the hero name. Sets three CSS variables on `root`:
 * --mx / --my (lens center, px from the top-left of root) and --r (lens radius).
 * CSS uses them to mask out the solid copy of the name so a hollow outline copy
 * underneath shows through. The lens follows the mouse near the name; with no
 * mouse (touch screens) or when it's idle, it sweeps across on its own.
 */
export function useXray(root: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = root.current
    if (!el || !enabled) return

    const start = performance.now()
    const lens = { x: -9999, y: 0, r: 0 }
    let pointer: { x: number; y: number } | null = null
    let lastMove = -Infinity
    let raf = 0

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer = { x: e.clientX, y: e.clientY }
      lastMove = performance.now()
    }
    const onLeave = () => { pointer = null }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const box = el.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return // off screen: do nothing

      const em = parseFloat(getComputedStyle(el).fontSize)
      const size = em * 0.75
      let target: { x: number; y: number; r: number } | null = null

      const near = pointer
        && pointer.x > box.left - size && pointer.x < box.right + size
        && pointer.y > box.top - size && pointer.y < box.bottom + size
      if (pointer && near && now - lastMove < IDLE_MS) {
        target = { x: pointer.x - box.left, y: pointer.y - box.top, r: size }
      } else if (!near || now - lastMove >= IDLE_MS) {
        const t = now - start - FIRST_SWEEP_MS
        if (t >= 0 && t % CYCLE_MS < SWEEP_MS) {
          const k = (t % CYCLE_MS) / SWEEP_MS
          const eased = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
          target = { x: -size + (box.width + 2 * size) * eased, y: box.height / 2, r: size * 1.2 }
        }
      }

      // Ease toward the target: the lens glides, and grows/shrinks in and out
      if (target) {
        if (lens.r < 1) { lens.x = target.x; lens.y = target.y } // appear where it's needed
        lens.x += (target.x - lens.x) * 0.2
        lens.y += (target.y - lens.y) * 0.2
        lens.r += (target.r - lens.r) * 0.12
      } else {
        lens.r += (0 - lens.r) * 0.12
        if (lens.r < 0.5) lens.r = 0
      }

      el.style.setProperty('--mx', `${lens.x.toFixed(1)}px`)
      el.style.setProperty('--my', `${lens.y.toFixed(1)}px`)
      el.style.setProperty('--r', `${lens.r.toFixed(1)}px`)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      for (const v of ['--mx', '--my', '--r']) el.style.removeProperty(v)
    }
  }, [root, enabled])
}
