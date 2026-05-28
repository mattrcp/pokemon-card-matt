'use client'
import { motion, MotionValue, useTransform } from 'framer-motion'

interface HoloShimmerProps {
  glareX: MotionValue<string>
  glareY: MotionValue<string>
  intensity?: number
}

export function HoloShimmer({ glareX, glareY, intensity = 1 }: HoloShimmerProps) {
  const bgPos = useTransform([glareX, glareY], (values) => {
    return `${values[0]} ${values[1]}`
  })

  return (
    <>
      {/* Rainbow holo layer */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(
            115deg,
            transparent 15%,
            rgba(255, 50, 128, ${0.25 * intensity}) 25%,
            rgba(255, 160, 0, ${0.2 * intensity}) 35%,
            rgba(255, 255, 50, ${0.2 * intensity}) 45%,
            rgba(50, 255, 160, ${0.2 * intensity}) 55%,
            rgba(50, 160, 255, ${0.25 * intensity}) 65%,
            rgba(160, 50, 255, ${0.2 * intensity}) 75%,
            transparent 85%
          )`,
          backgroundSize: '300% 300%',
          backgroundPosition: bgPos,
          mixBlendMode: 'color-dodge',
        }}
      />
      {/* Glare spot */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(
            circle at var(--gx, 50%) var(--gy, 50%),
            rgba(255,255,255,${0.08 * intensity}) 0%,
            transparent 60%
          )`,
          backgroundPosition: bgPos,
          mixBlendMode: 'screen',
        }}
      />
    </>
  )
}
