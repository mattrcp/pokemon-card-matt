'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { CardData } from '@/app/data/cards'
import { CardWrapper } from '@/components/CardWrapper'
import { SwipeHint } from '@/components/ui/SwipeHint'

const CARD_W = 340
const CARD_H = 476

interface CardStackProps {
  cards: CardData[]
  onRestart: () => void
  cardBackImage?: string
}

export function CardStack({ cards, onRestart, cardBackImage }: CardStackProps) {
  const [index, setIndex] = useState(0)
  const [hasSwipedOnce, setHasSwipedOnce] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [exitDir, setExitDir] = useState<number | null>(null)

  const isLast = index === cards.length - 1
  const dismissing = exitDir !== null

  const dismiss = useCallback((dir: number) => {
    if (dismissing || isLast) return
    setExitDir(dir)
    setTimeout(() => {
      setExitDir(null)
      setIndex((i) => i + 1)
      setHasSwipedOnce(true)
      setShowHint(false)
    }, 380)
  }, [dismissing, isLast])

  useEffect(() => {
    if (hasSwipedOnce || isLast) return
    const t = setTimeout(() => setShowHint(true), 2800)
    return () => clearTimeout(t)
  }, [index, hasSwipedOnce, isLast])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') dismiss(1)
      if (e.key === 'ArrowLeft') dismiss(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [dismiss])

  // Show at most 3 cards in the visual stack
  const visibleCards = cards.slice(index, index + 3)

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Progress dots */}
      <div className="flex gap-2" style={{ pointerEvents: 'none' }}>
        {cards.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === index ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: i === index ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Stack area */}
      <div style={{ position: 'relative', width: CARD_W, height: CARD_H + 28 }}>
        {/*
          Render bottom-to-top so the top card ends up on top in DOM order.
          visibleCards[0] = top of stack, visibleCards[1] = one below, etc.
          We reverse so deeper cards render first (lower z-index).
        */}
        {[...visibleCards].reverse().map((card, reversedPos) => {
          const stackPos = visibleCards.length - 1 - reversedPos
          const isTopCard = stackPos === 0
          const isExiting = isTopCard && dismissing

          // Transform for each stack depth
          const stackAnim = {
            x: 0,
            y: stackPos * 11,
            scale: 1 - stackPos * 0.042,
            rotate: stackPos === 1 ? 2.5 : stackPos === 2 ? -2 : 0,
            opacity: 1,
            filter: stackPos === 0 ? 'blur(0px)' : stackPos === 1 ? 'blur(3px)' : 'blur(6px)',
          }

          const exitAnim = {
            x: exitDir! * 580,
            y: -24,
            rotate: exitDir! * 26,
            opacity: 0,
            scale: 0.9,
            filter: 'blur(0px)',
          }

          return (
            <motion.div
              key={card.id}
              drag={isTopCard && !dismissing ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              dragDirectionLock
              onDragEnd={(_, info) => {
                if (info.velocity.x < -280) dismiss(-1)
                else if (info.velocity.x > 280) dismiss(1)
              }}
              whileDrag={{ scale: 1.04 }}
              animate={isExiting ? exitAnim : stackAnim}
              transition={
                isExiting
                  ? { duration: 0.35, ease: [0.4, 0, 0.8, 1] }
                  : { type: 'spring', stiffness: 320, damping: 32 }
              }
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                zIndex: 10 - stackPos,
                cursor: isTopCard && !dismissing ? 'grab' : 'default',
                touchAction: isTopCard ? 'pan-y' : 'auto',
              }}
            >
              <CardWrapper card={card} isTop={isTopCard} cardBackImage={cardBackImage} />
            </motion.div>
          )
        })}
      </div>

      <SwipeHint show={!hasSwipedOnce && showHint && !isLast} />

      {/* Restart button */}
      <motion.button
        onClick={onRestart}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{
          background: 'rgba(100,140,255,0.16)',
          borderColor: 'rgba(100,140,255,0.45)',
          color: 'rgba(180,210,255,0.95)',
        }}
        whileTap={{ scale: 0.96 }}
        style={{
          padding: '8px 24px',
          borderRadius: 24,
          background: 'rgba(100,140,255,0.07)',
          border: '1px solid rgba(100,140,255,0.22)',
          color: 'rgba(140,170,255,0.6)',
          fontSize: 11,
          letterSpacing: '0.12em',
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'inherit',
        }}
      >
        ↺ OPEN ANOTHER PACK
      </motion.button>
    </div>
  )
}
