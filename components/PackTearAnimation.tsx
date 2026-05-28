'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PackVisual } from '@/components/SealedPack'

interface PackTearAnimationProps {
  onComplete: () => void
  coverImage?: string
  cardBackImage?: string
}

type TearPhase = 'shaking' | 'tearing' | 'burst' | 'done'

// Jagged tear polygon at ~47% height
const JAGGED_TOP =
  'polygon(0% 0%, 100% 0%, 100% 52%, 88% 47%, 75% 53%, 63% 47%, 50% 52%, 38% 46%, 25% 52%, 12% 47%, 0% 51%)'
const JAGGED_BOTTOM =
  'polygon(0% 51%, 12% 47%, 25% 52%, 38% 46%, 50% 52%, 63% 47%, 75% 53%, 88% 47%, 100% 52%, 100% 100%, 0% 100%)'

const BURST_CARDS = [
  { dx: -90, dy: -110, rot: -22 },
  { dx: 0, dy: -140, rot: 5 },
  { dx: 90, dy: -110, rot: 20 },
]

export function PackTearAnimation({ onComplete, coverImage, cardBackImage }: PackTearAnimationProps) {
  const [phase, setPhase] = useState<TearPhase>('shaking')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('tearing'), 480)
    const t2 = setTimeout(() => setPhase('burst'), 900)
    const t3 = setTimeout(() => setPhase('done'), 1300)
    const t4 = setTimeout(onComplete, 1400)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [onComplete])

  const isTearing = phase === 'tearing' || phase === 'burst' || phase === 'done'

  return (
    <div style={{ position: 'relative', width: 240, height: 340 }}>
      {/* Top half */}
      <motion.div
        style={{ position: 'absolute', inset: 0, clipPath: JAGGED_TOP }}
        animate={{ y: isTearing ? '-130%' : 0 }}
        transition={{ duration: 0.42, ease: [0.55, 0, 1, 0.7] }}
      >
        <motion.div
          animate={
            phase === 'shaking'
              ? {
                  x: [0, -7, 7, -7, 7, -4, 4, -2, 2, 0],
                  rotate: [0, -2, 2, -2, 2, -1, 1, 0],
                }
              : { x: 0, rotate: 0 }
          }
          transition={
            phase === 'shaking'
              ? { duration: 0.45, times: [0, 0.1, 0.25, 0.35, 0.5, 0.65, 0.75, 0.85, 0.92, 1] }
              : {}
          }
        >
          <PackVisual coverImage={coverImage} />
        </motion.div>
      </motion.div>

      {/* Bottom half */}
      <motion.div
        style={{ position: 'absolute', inset: 0, clipPath: JAGGED_BOTTOM }}
        animate={{ y: isTearing ? '130%' : 0 }}
        transition={{ duration: 0.42, ease: [0.55, 0, 1, 0.7] }}
      >
        <motion.div
          animate={
            phase === 'shaking'
              ? {
                  x: [0, -7, 7, -7, 7, -4, 4, -2, 2, 0],
                  rotate: [0, -2, 2, -2, 2, -1, 1, 0],
                }
              : { x: 0, rotate: 0 }
          }
          transition={
            phase === 'shaking'
              ? { duration: 0.45, times: [0, 0.1, 0.25, 0.35, 0.5, 0.65, 0.75, 0.85, 0.92, 1] }
              : {}
          }
        >
          <PackVisual coverImage={coverImage} />
        </motion.div>
      </motion.div>

      {/* Flash at tear line */}
      <AnimatePresence>
        {phase === 'tearing' && (
          <motion.div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '45%',
              height: 12,
              background: 'linear-gradient(90deg, transparent, rgba(200, 230, 255, 0.9), rgba(255,255,255,1), rgba(200, 230, 255, 0.9), transparent)',
              filter: 'blur(4px)',
            }}
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: [0, 1, 0.7, 0] }}
            transition={{ duration: 0.35 }}
          />
        )}
      </AnimatePresence>

      {/* Card burst particles */}
      <AnimatePresence>
        {(phase === 'burst' || phase === 'done') &&
          BURST_CARDS.map(({ dx, dy, rot }, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 50,
                height: 70,
                borderRadius: 6,
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #1a1a3e, #0d1b4b)',
                border: '1px solid rgba(100, 140, 255, 0.5)',
                marginLeft: -25,
                marginTop: -35,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
              }}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 0.7 }}
              animate={{ x: dx, y: dy, rotate: rot, opacity: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.2, 0, 0.5, 1] }}
            >
              {cardBackImage
                ? <img src={cardBackImage} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : '⚡'
              }
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  )
}
