'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SealedPack } from '@/components/SealedPack'
import { PackTearAnimation } from '@/components/PackTearAnimation'
import { CardStack } from '@/components/CardStack'
import { PACK_CONFIG, PackConfig } from '@/app/data/cards'

type Phase = 'sealed' | 'tearing' | 'browsing'

interface PackExperienceProps {
  config?: PackConfig  // optional — falls back to PACK_CONFIG when not provided
}

export function PackExperience({ config }: PackExperienceProps) {
  const [phase, setPhase] = useState<Phase>('sealed')
  const active = config ?? PACK_CONFIG

  return (
    <div className="flex items-center justify-center w-full h-full">
      <AnimatePresence mode="wait">
        {phase === 'sealed' && (
          <motion.div
            key="sealed"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <SealedPack
              coverImage={active.coverImage}
              onOpen={() => setPhase('tearing')}
            />
          </motion.div>
        )}

        {phase === 'tearing' && (
          <motion.div
            key="tearing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <PackTearAnimation
              coverImage={active.coverImage}
              cardBackImage={active.cardBackImage}
              onComplete={() => setPhase('browsing')}
            />
          </motion.div>
        )}

        {phase === 'browsing' && (
          <motion.div
            key="browsing"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <CardStack
              cards={active.cards}
              cardBackImage={active.cardBackImage}
              onRestart={() => setPhase('sealed')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
