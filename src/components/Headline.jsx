import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

/**
 * "NEW DESIGN ERA" — rendered as SVG text with \`textLength\` so it
 * stretches edge-to-edge at ANY viewport width (100 % of the stage).
 */
export default function Headline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 46, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
      className="pointer-events-none absolute left-0 right-0 top-[19%] z-10 w-full select-none"
    >
      <svg
        viewBox="0 0 1200 178"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-full"
        role="img"
        aria-label="New Design Era"
      >
        <text
          x="600"
          y="160"
          textAnchor="middle"
          textLength="1180"
          lengthAdjust="spacingAndGlyphs"
          fill="#FFFFFF"
          style={{
            fontFamily: '"Anton", Impact, "Arial Narrow", sans-serif',
            fontSize: '200px',
            fontWeight: 400,
            letterSpacing: '-0.02em',
          }}
        >
          NEW DESIGN ERA
        </text>
      </svg>
    </motion.div>
  )
}