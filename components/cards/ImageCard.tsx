"use client";
import { useState } from "react";
import { MotionValue } from "framer-motion";
import { HoloShimmer } from "@/components/ui/HoloShimmer";
import { CardRarity, CardLink } from "@/app/data/cards";

interface ImageCardProps {
  imageSrc: string;
  rarity: CardRarity;
  cardNumber?: string;
  links?: CardLink[];
  glareX: MotionValue<string>;
  glareY: MotionValue<string>;
}

// ── Deterministic sparkle positions (SS Rare) ───────────────────
const SPARKLES = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 97.3 + 13) % 100,
  y: (i * 163.7 + 7) % 100,
  size: 1 + (i % 3) * 0.7,
  delay: (i * 0.31) % 2.5,
  dur: 1.4 + ((i * 0.19) % 1.6),
}));

// ── Placeholder gradients shown when image fails to load ────────
const PLACEHOLDER_BG: Record<CardRarity, string> = {
  common: "linear-gradient(135deg, #1e2030 0%, #141520 100%)",
  rare: "linear-gradient(135deg, #1a2540 0%, #0e1a30 100%)",
  "super-rare": "linear-gradient(135deg, #1e1040 0%, #100828 100%)",
  "ss-rare": "linear-gradient(135deg, #2a1a08 0%, #1a1008 100%)",
};

const RARITY_LABEL: Record<CardRarity, string> = {
  common: "COMMON",
  rare: "RARE",
  "super-rare": "SUPER RARE",
  "ss-rare": "SS RARE",
};

// ── Box-shadow glow per rarity ──────────────────────────────────
const RARITY_SHADOW: Record<CardRarity, string> = {
  common: "0 0 0 1.5px rgba(180,185,210,0.28)",
  rare: "0 0 0 1.5px rgba(220,185,60,0.5), 0 0 20px rgba(220,185,60,0.14)",
  "super-rare":
    "0 0 0 1.5px rgba(160,100,255,0.55), 0 0 28px rgba(160,100,255,0.16)",
  "ss-rare": "0 0 0 2px rgba(255,215,60,0.65), 0 0 42px rgba(255,165,40,0.22)",
};

function resolveHref(url: string): string {
  const v = url.trim();
  if (!v) return v;
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(v)) return v;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return `mailto:${v}`;
  if (/^\+?[\d\s\-().]{7,}$/.test(v))
    return `tel:${v.replace(/[\s\-().]/g, "")}`;
  return `https://${v}`;
}

export function ImageCard({
  imageSrc,
  rarity,
  cardNumber,
  links,
  glareX,
  glareY,
}: ImageCardProps) {
  const [imgError, setImgError] = useState(false);
  const showImg = !!imageSrc && !imgError;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 16,
        overflow: "hidden",
        position: "relative",
        userSelect: "none",
        boxShadow: RARITY_SHADOW[rarity],
      }}
    >
      {/* ── Base: image or placeholder ─────────────────────── */}
      {showImg ? (
        <img
          src={imageSrc}
          alt={RARITY_LABEL[rarity]}
          onError={() => setImgError(true)}
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            background: PLACEHOLDER_BG[rarity],
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <div style={{ fontSize: 40, opacity: 0.15 }}>◈</div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.18)",
              fontWeight: 700,
            }}
          >
            {RARITY_LABEL[rarity]}
          </div>
          {cardNumber && (
            <div
              style={{
                fontSize: 9,
                color: "rgba(255,255,255,0.1)",
                letterSpacing: "0.1em",
              }}
            >
              {cardNumber}
            </div>
          )}
          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.22)",
              letterSpacing: "0.08em",
              fontWeight: 600,
              marginTop: 6,
            }}
          >
            ADD IMAGE →
          </div>
        </div>
      )}

      {/* ── Rare: subtle gold shimmer ──────────────────────── */}
      {rarity === "rare" && (
        <HoloShimmer glareX={glareX} glareY={glareY} intensity={0.45} />
      )}

      {/* ── Super Rare: rainbow holo + animated border ─────── */}
      {rarity === "super-rare" && (
        <>
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, #6ee7f7, #b57cee, #f7a26e, #6ee7f7)",
              padding: "1.5px",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              animation: "foilSlide 5s linear infinite",
            }}
          />
          <HoloShimmer glareX={glareX} glareY={glareY} intensity={1.2} />
        </>
      )}

      {/* ── SS Rare: prismatic + sparkles + golden border ──── */}
      {rarity === "ss-rare" && (
        <>
          {/* Spinning rainbow border */}
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, #FFD700, #ff6eb4, #6ee7f7, #a78bfa, #FFD700)",
              padding: "2px",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              animation: "foilSlide 3s linear infinite",
            }}
          />
          {/* Intense holo */}
          <HoloShimmer glareX={glareX} glareY={glareY} intensity={1.8} />
          {/* Extra gold tint */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,215,60,0.07) 0%, transparent 50%, rgba(255,100,180,0.07) 100%)",
              mixBlendMode: "color-dodge",
            }}
          />
          {/* Sparkle particles */}
          {SPARKLES.map((s, i) => (
            <div
              key={i + 1}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.size,
                height: s.size,
                background: "#fff",
                animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
              }}
            />
          ))}
        </>
      )}

      {/* ── Contact links overlay ──────────────────────────── */}
      {links && links.length > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "20px 16px 16px",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {links.map((link) => {
            const href = resolveHref(link.url);
            const isExternal =
              !href.startsWith("mailto:") && !href.startsWith("tel:");
            return (
              <a
                key={link.url}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                // Prevent drag from triggering when tapping a link
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "9px 12px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "rgba(255,255,255,0.88)",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  cursor: "pointer",
                  transition: "background 0.15s, border-color 0.15s",
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
