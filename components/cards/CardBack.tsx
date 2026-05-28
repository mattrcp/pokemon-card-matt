'use client'
import { useState } from 'react'

interface CardBackProps {
  imageSrc?: string
}

export function CardBack({ imageSrc }: CardBackProps) {
  const [imgError, setImgError] = useState(false)
  const showImage = imageSrc && !imgError

  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden relative select-none"
      style={{
        background: showImage
          ? '#0a0a14'
          : 'linear-gradient(155deg, #1a1a3e 0%, #0d1b4b 45%, #0a1a6e 100%)',
        border: '2px solid rgba(100, 140, 255, 0.2)',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.05)',
      }}
    >
      {/* Custom back image */}
      {showImage && (
        <img
          src={imageSrc}
          alt="card back"
          onError={() => setImgError(true)}
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      )}

      {/* Coded fallback */}
      {!showImage && (
        <>
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(100,140,255,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(100,140,255,0.4) 1px, transparent 1px)
              `,
              backgroundSize: '30px 30px',
            }}
          />
          <div className="absolute inset-[10px] rounded-xl" style={{ border: '1px solid rgba(100,140,255,0.15)' }} />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(80,130,255,0.15) 0%, transparent 65%)' }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div style={{ fontSize: 56, lineHeight: 1, filter: 'drop-shadow(0 0 20px rgba(100,180,255,0.8))' }}>⚡</div>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.3em', color: 'rgba(160,190,255,0.7)' }}>
              ABOUT ME
            </div>
          </div>
          {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
            <div key={i} className={`absolute ${pos}`} style={{ fontSize: 8, color: 'rgba(100,140,255,0.4)' }}>◆</div>
          ))}
          <div className="absolute bottom-5 left-0 right-0 text-center" style={{ fontSize: 9, letterSpacing: '0.25em', color: 'rgba(100,140,255,0.35)' }}>
            SPECIAL COLLECTION
          </div>
        </>
      )}
    </div>
  )
}
