'use client'
import { motion } from 'framer-motion'

export function SwipeHint({ show }: { show: boolean }) {
  if (!show) return null
  return (
    <motion.div
      className="absolute bottom-[-48px] left-0 right-0 flex justify-center pointer-events-none"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ delay: 0.6 }}
    >
      <motion.div
        className="flex items-center gap-2 px-4 py-2 rounded-full"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.5 }}
      >
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
          swipe for next card
        </span>
        <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>›</span>
      </motion.div>
    </motion.div>
  )
}
