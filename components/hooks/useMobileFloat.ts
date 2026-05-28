'use client'
import { useEffect, useRef } from 'react'
import { useMotionValue, MotionValue } from 'framer-motion'

export interface MobileFloatValues {
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  glareX: MotionValue<string>
  glareY: MotionValue<string>
  floatY: MotionValue<number>
}

export function useMobileFloat(active: boolean): MobileFloatValues {
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const glareX  = useMotionValue('50%')
  const glareY  = useMotionValue('50%')
  const floatY  = useMotionValue(0)
  const rafRef  = useRef<number>(0)

  useEffect(() => {
    if (!active) return
    const start = performance.now()

    const tick = (now: number) => {
      const t = (now - start) / 1000
      // Left/right tilt: ±9°, ~10.5s cycle
      const ry = Math.sin(t * 0.6) * 9
      // Up/down tilt: ±3°, offset phase
      const rx = Math.sin(t * 0.4 + 0.8) * 3
      // Gentle float: ±7px
      const fy = Math.sin(t * 0.5 + 0.3) * 7

      rotateY.set(ry)
      rotateX.set(rx)
      floatY.set(fy)
      // Drive shimmer glare from rotation
      glareX.set(`${((ry / 9)  *  0.5 + 0.5) * 100}%`)
      glareY.set(`${((rx / 3)  * -0.5 + 0.5) * 100}%`)

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, rotateX, rotateY, glareX, glareY, floatY])

  return { rotateX, rotateY, glareX, glareY, floatY }
}
