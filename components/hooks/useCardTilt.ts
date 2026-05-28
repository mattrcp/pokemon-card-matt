'use client'
import { useRef, useCallback } from 'react'
import { useMotionValue, useTransform, MotionValue } from 'framer-motion'

export interface CardTiltValues {
  ref: React.RefObject<HTMLDivElement | null>
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  glareX: MotionValue<string>
  glareY: MotionValue<string>
  onMouseMove: (e: React.MouseEvent) => void
  onMouseLeave: () => void
}

export function useCardTilt(maxDeg = 8): CardTiltValues {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0) // normalized -1 to 1
  const my = useMotionValue(0)

  const rotateY = useTransform(mx, [-1, 1], [-maxDeg, maxDeg])
  const rotateX = useTransform(my, [-1, 1], [maxDeg, -maxDeg])
  const glareX = useTransform(mx, [-1, 1], ['0%', '100%'])
  const glareY = useTransform(my, [-1, 1], ['0%', '100%'])

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
      my.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
    },
    [mx, my],
  )

  const onMouseLeave = useCallback(() => {
    mx.set(0)
    my.set(0)
  }, [mx, my])

  return { ref, rotateX, rotateY, glareX, glareY, onMouseMove, onMouseLeave }
}
