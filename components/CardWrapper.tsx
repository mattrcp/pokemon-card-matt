'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CardData } from '@/app/data/cards'
import { useCardTilt } from '@/components/hooks/useCardTilt'
import { useMobileFloat } from '@/components/hooks/useMobileFloat'
import { CardBack } from '@/components/cards/CardBack'
import { ImageCard } from '@/components/cards/ImageCard'

const CARD_W = 340
const CARD_H = 476

interface CardWrapperProps {
  card: CardData
  isTop: boolean
  cardBackImage?: string
}

export function CardWrapper({ card, isTop, cardBackImage }: CardWrapperProps) {
  const [flipped,   setFlipped]   = useState(false)
  const [glinted,   setGlinted]   = useState(false)
  const [isMobile,  setIsMobile]  = useState(false)

  // Detect touch-only device once on mount
  useEffect(() => {
    setIsMobile(window.matchMedia('(hover: none)').matches)
  }, [])

  // Auto-flip when this card reaches the top
  useEffect(() => {
    if (!isTop) return
    const t1 = setTimeout(() => setFlipped(true), 350)
    const t2 = setTimeout(() => setGlinted(true), 650)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [isTop])

  // Desktop: mouse-tracked tilt
  const desktop = useCardTilt(5)

  // Mobile: autonomous floating + rotation
  const mobile = useMobileFloat(isMobile && flipped && isTop)

  const glareX = isMobile ? mobile.glareX : desktop.glareX
  const glareY = isMobile ? mobile.glareY : desktop.glareY

  return (
    <div style={{ perspective: '1100px', width: CARD_W, height: CARD_H }}>
      <motion.div
        ref={isMobile ? undefined : desktop.ref}
        style={{
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          // Desktop: rotateX only (rotateY is handled by the flip inner div)
          // Mobile: both axes + float for shimmer sweep effect
          rotateX: flipped && isTop
            ? (isMobile ? mobile.rotateX : desktop.rotateX)
            : 0,
          rotateY: flipped && isTop
            ? (isMobile ? mobile.rotateY : desktop.rotateY)
            : 0,
          y: isMobile && flipped && isTop ? mobile.floatY : 0,
        }}
        onMouseMove={!isMobile && flipped && isTop ? desktop.onMouseMove : undefined}
        onMouseLeave={!isMobile && flipped && isTop ? desktop.onMouseLeave : undefined}
      >
        {/* Flip container */}
        <motion.div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            transformStyle: 'preserve-3d',
          }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Back face */}
          <div style={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}>
            <CardBack imageSrc={cardBackImage} />
          </div>

          {/* Front face */}
          <div style={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: 16,
            overflow: 'hidden',
          }}>
            <ImageCard
              imageSrc={card.imageSrc}
              rarity={card.rarity}
              cardNumber={card.cardNumber}
              links={card.links}
              glareX={glareX}
              glareY={glareY}
            />

            {/* Glint sweep on reveal */}
            <AnimatePresence>
              {glinted && (
                <motion.div
                  className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
                  onAnimationComplete={() => setGlinted(false)}
                >
                  <motion.div
                    style={{
                      position: 'absolute', top: 0, left: 0,
                      width: '32%', height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.38), transparent)',
                      transform: 'skewX(-18deg)',
                    }}
                    initial={{ x: '-100%' }}
                    animate={{ x: '420%' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: 'easeOut' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
