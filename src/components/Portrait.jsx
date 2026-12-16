import { useState } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export default function Portrait() {
  const [imgOk, setImgOk] = useState(true)

  return (
    /* Wrapper handles centering (CSS transform) so Framer can own the inner transform */
    <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-[96%] w-[min(600px,86vw)] -translate-x-1/2">
      {/* warm halo behind the head */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[14%] h-[52vh] w-[52vh] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[#FFD7A6] opacity-45 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 74, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
        className="portrait-fade relative h-full w-full"
      >
        {imgOk ? (
          /* ---------------------------------------------------------------
             DROP-IN SLOT
             Replace /public/portrait.png with your transparent PNG cut-out.
             Recommended: 1200×1800, subject head near the TOP edge,
             transparent background, torso cropped at the bottom.
          ---------------------------------------------------------------- */
          <img
            src="/portrait.png"
            alt="Olivia wearing futuristic AR/VR goggles with glowing red lenses"
            onError={() => setImgOk(false)}
            draggable="false"
            className="h-full w-full select-none object-contain object-bottom drop-shadow-[0_30px_60px_rgba(120,20,0,0.45)]"
          />
        ) : (
          <FallbackSilhouette />
        )}
      </motion.div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Stylised placeholder shown until portrait.png exists.
   -------------------------------------------------------------------------- */
function FallbackSilhouette() {
  return (
    <svg
      viewBox="0 0 400 560"
      preserveAspectRatio="xMidYMax meet"
      className="h-full w-full drop-shadow-[0_30px_60px_rgba(120,20,0,0.45)]"
      role="img"
      aria-label="Portrait placeholder"
    >
      <defs>
        <linearGradient id="pg-jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f3f3f3" />
          <stop offset="100%" stopColor="#d5d5d5" />
        </linearGradient>

        <linearGradient id="pg-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eab68f" />
          <stop offset="100%" stopColor="#c98a62" />
        </linearGradient>

        <radialGradient id="pg-lens" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#ff9b52" />
          <stop offset="45%" stopColor="#ff2d0a" />
          <stop offset="100%" stopColor="#8e0d00" />
        </radialGradient>

        <filter id="pg-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ---------- jacket / shoulders ---------- */}
      <path
        d="M36 560 C36 430 92 348 150 314 L250 314 C308 348 364 430 364 560 Z"
        fill="url(#pg-jacket)"
      />

      {/* ---------- high collar ---------- */}
      <path d="M148 322 L164 214 L196 250 L168 322 Z" fill="#ffffff" />
      <path d="M252 322 L236 214 L204 250 L232 322 Z" fill="#ffffff" />
      <path d="M148 322 L164 214 L196 250 L168 322 Z" fill="none" stroke="#e2e2e2" strokeWidth="2" />
      <path d="M252 322 L236 214 L204 250 L232 322 Z" fill="none" stroke="#e2e2e2" strokeWidth="2" />

      {/* ---------- neck ---------- */}
      <rect x="178" y="176" width="44" height="76" rx="20" fill="#d09468" />

      {/* ---------- head ---------- */}
      <ellipse cx="200" cy="112" rx="72" ry="88" fill="url(#pg-skin)" />

      {/* ---------- hair ---------- */}
      <path
        d="M128 118 C128 42 164 8 200 8 C236 8 272 42 272 118
           C258 68 232 52 200 52 C168 52 142 68 128 118 Z"
        fill="#241a15"
      />

      {/* ---------- goggles strap ---------- */}
      <rect x="122" y="92" width="156" height="16" rx="8" fill="#f5f5f5" />

      {/* ---------- goggle housing ---------- */}
      <rect
        x="116"
        y="86"
        width="168"
        height="72"
        rx="34"
        fill="#ffffff"
        stroke="#e6e6e6"
        strokeWidth="2"
      />

      {/* ---------- lenses ---------- */}
      <g filter="url(#pg-glow)">
        <ellipse cx="164" cy="122" rx="33" ry="23" fill="url(#pg-lens)" />
        <ellipse cx="236" cy="122" rx="33" ry="23" fill="url(#pg-lens)" />
      </g>
      <ellipse cx="164" cy="122" rx="33" ry="23" fill="none" stroke="#ffffff" strokeWidth="3" />
      <ellipse cx="236" cy="122" rx="33" ry="23" fill="none" stroke="#ffffff" strokeWidth="3" />

      {/* lens specular */}
      <ellipse cx="152" cy="112" rx="11" ry="6" fill="#ffffff" opacity="0.5" />
      <ellipse cx="224" cy="112" rx="11" ry="6" fill="#ffffff" opacity="0.5" />

      {/* ---------- mouth ---------- */}
      <path
        d="M182 168 Q200 178 218 168"
        fill="none"
        stroke="#a06a48"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}