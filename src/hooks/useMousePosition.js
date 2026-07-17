import { useEffect, useRef, useState } from 'react'

/**
 * Tracks mouse position with requestAnimationFrame for performant cursor effects.
 */
export function useMousePosition(enabled = true) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const rafId = useRef(null)
  const latest = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!enabled) return undefined

    const onMove = (e) => {
      latest.current = { x: e.clientX, y: e.clientY }
      if (rafId.current != null) return
      rafId.current = requestAnimationFrame(() => {
        setPosition(latest.current)
        rafId.current = null
      })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafId.current != null) cancelAnimationFrame(rafId.current)
    }
  }, [enabled])

  return position
}
