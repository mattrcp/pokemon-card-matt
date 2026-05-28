'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface PackVisualProps {
  style?: React.CSSProperties
  coverImage?: string
}

export function PackVisual({ style, coverImage }: PackVisualProps) {
  const [imgError, setImgError] = useState(false)
  const showImage = coverImage && !imgError

  return (
    <div
      style={{
        width: 240,
        height: 340,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        background: showImage
          ? '#0a0a14'
          : 'linear-gradient(165deg, #1a1a3e 0%, #0d1b4b 45%, #0a1a6e 100%)',
        border: '1.5px solid rgba(100, 140, 255, 0.2)',
        ...style,
      }}
    >
      {/* ── Custom cover image ─────────────────────────────── */}
      {showImage && (
        <img
          src={coverImage}
          alt="pack"
          onError={() => setImgError(true)}
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      )}

      {/* ── Shimmer overlay (always on top of image or bg) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(100deg, transparent 30%, rgba(200,220,255,0.09) 50%, transparent 70%)',
          backgroundSize: '200% 100%',
          animation: 'packShimmer 3s ease infinite',
          pointerEvents: 'none',
        }}
      />

      {/* ── Coded fallback design (no image provided) ──────── */}
      {!showImage && (
        <>
          {/* Top tear strip */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 44,
              background: 'linear-gradient(90deg, #c0392b, #e63946)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.25em', color: 'rgba(255,255,255,0.9)' }}>
              ▸ OPEN HERE ◂
            </span>
            <div style={{ position: 'absolute', bottom: 0, left: 8, right: 8, borderBottom: '1.5px dashed rgba(255,255,255,0.4)' }} />
          </div>

          {/* Grid pattern */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              marginTop: 44,
              opacity: 0.06,
              backgroundImage: `
                linear-gradient(rgba(100,140,255,0.8) 1px, transparent 1px),
                linear-gradient(90deg, rgba(100,140,255,0.8) 1px, transparent 1px)
              `,
              backgroundSize: '28px 28px',
            }}
          />

          {/* Center glow */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 55%, rgba(100,180,255,0.12) 0%, transparent 60%)',
            }}
          />

          {/* Main content */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              marginTop: 44,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 64, lineHeight: 1, filter: 'drop-shadow(0 0 24px rgba(100,200,255,0.9))' }}>⚡</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '0.25em', color: 'rgba(180,210,255,0.9)' }}>
                ABOUT ME
              </div>
              <div style={{ fontSize: 8, letterSpacing: '0.2em', color: 'rgba(100,140,255,0.5)', fontWeight: 600, marginTop: 4 }}>
                SPECIAL COLLECTION
              </div>
            </div>
            <div
              style={{
                marginTop: 16,
                padding: '4px 12px',
                borderRadius: 20,
                background: 'rgba(100,140,255,0.1)',
                border: '1px solid rgba(100,140,255,0.2)',
                fontSize: 9,
                color: 'rgba(150,180,255,0.6)',
                letterSpacing: '0.1em',
                fontWeight: 600,
              }}
            >
              ✦ 3 CARDS INSIDE ✦
            </div>
          </div>

          {/* Corner diamonds */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: i < 2 ? 50 : 'auto',
                bottom: i >= 2 ? 6 : 'auto',
                left: i % 2 === 0 ? 8 : 'auto',
                right: i % 2 === 1 ? 8 : 'auto',
                fontSize: 8,
                color: 'rgba(100,140,255,0.3)',
              }}
            >
              ◆
            </div>
          ))}

          {/* Left edge highlight */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 44,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(180deg, transparent, rgba(100,200,255,0.5), transparent)',
              animation: 'pulseGlow 2.5s ease infinite alternate',
            }}
          />
        </>
      )}
    </div>
  )
}

interface SealedPackProps {
  onOpen: () => void
  coverImage?: string
}

export function SealedPack({ onOpen, coverImage }: SealedPackProps) {
  return (
    <div className="flex flex-col items-center gap-8">
      <motion.div
        style={{ cursor: 'pointer' }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.96 }}
        onClick={onOpen}
      >
        <PackVisual
          coverImage={coverImage}
          style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.65), 0 0 50px rgba(80,120,255,0.12)' }}
        />
      </motion.div>

      <motion.div
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em', fontWeight: 500 }}
      >
        tap to open
      </motion.div>
    </div>
  )
}
