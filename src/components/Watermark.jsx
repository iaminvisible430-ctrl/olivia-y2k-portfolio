import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export default function Watermark() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden"
    >
      <motion.span
        initial={{ opacity: 0, scale: 1.12, letterSpacing: '0.06em' }}
        animate={{ opacity: 1, scale: 1, letterSpacing: '-0.03em' }}
        transition={{ duration: 1.9, ease: EASE }}
        className="
          block select-none whitespace-nowrap font-display leading-none
          text-[30vw] text-[#FFB067] opacity-[0.28]
          mix-blend-soft-light
          md:text-[29vw]
        "
        style={{ marginTop: '-6vh' }}
      >
        OLIVIA
      </motion.span>
    </div>
  )
}