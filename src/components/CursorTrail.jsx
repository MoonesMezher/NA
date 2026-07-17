import { useEffect, useRef } from 'react'
import { useMousePosition } from '../hooks/useMousePosition'

const MAX_PETALS = 12

/**
 * Lightweight rose-petal cursor trail using rAF + canvas-free DOM nodes.
 * Disabled when user prefers reduced motion or on coarse pointers.
 */
export default function CursorTrail() {
  const { x, y } = useMousePosition(true)
  const petalsRef = useRef([])
  const containerRef = useRef(null)
  const enabledRef = useRef(true)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqPointer = window.matchMedia('(pointer: fine)')
    const sync = () => {
      enabledRef.current = !mqMotion.matches && mqPointer.matches
      if (containerRef.current) {
        containerRef.current.style.display = enabledRef.current ? '' : 'none'
      }
    }
    sync()
    mqMotion.addEventListener('change', sync)
    mqPointer.addEventListener('change', sync)
    return () => {
      mqMotion.removeEventListener('change', sync)
      mqPointer.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabledRef.current || !containerRef.current) return

    const petal = document.createElement('span')
    petal.className =
      'pointer-events-none absolute size-2 rounded-full bg-accent/50 blur-[0.5px]'
    petal.style.left = `${x}px`
    petal.style.top = `${y}px`
    petal.style.transform = 'translate(-50%, -50%)'
    petal.style.opacity = '0.7'
    containerRef.current.appendChild(petal)
    petalsRef.current.push({ el: petal, born: performance.now() })

    while (petalsRef.current.length > MAX_PETALS) {
      const old = petalsRef.current.shift()
      old?.el.remove()
    }
  }, [x, y])

  useEffect(() => {
    let raf
    const tick = (now) => {
      petalsRef.current = petalsRef.current.filter(({ el, born }) => {
        const age = now - born
        const life = 500
        if (age >= life) {
          el.remove()
          return false
        }
        const t = age / life
        el.style.opacity = String(0.7 * (1 - t))
        el.style.transform = `translate(-50%, -50%) translateY(${t * 18}px) scale(${1 - t * 0.5})`
        return true
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      petalsRef.current.forEach(({ el }) => el.remove())
      petalsRef.current = []
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[55] overflow-hidden"
      aria-hidden
    />
  )
}
