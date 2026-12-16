import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export default function SideCopy() {
  return (
    <>
      {/* ---------- MID LEFT ---------- */}
      <motion.p
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
        className="
          absolute left-[3.5vw] top-[46%] z-30 hidden max-w-[240px]
          font-mono text-[10px] uppercase leading-[1.85] tracking-[0.14em]
          text-white/85 lg:block xl:text-[11px]
        "
      >
        <span className="text-white/55">//</span> I&rsquo;M OLIVIA — A FREELANCE UI/UX
        DESIGNER HELPING STARTUPS AND BUSINESSES BUILD CLEAN, INTUITIVE DIGITAL
        PRODUCTS.
      </motion.p>

      {/* ---------- MID RIGHT ---------- */}
      <motion.p
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1 }}
        className="
          absolute right-[3.5vw] top-[54%] z-30 max-w-[52vw] text-right
          font-mono text-[9px] uppercase leading-[1.8] tracking-[0.18em]
          text-white/90 md:max-w-none md:text-[10px] lg:top-[52%] lg:text-[11px]
        "
      >
        <span className="text-white/55">//</span> DESIGN THAT SPEAKS YOUR BRAND
      </motion.p>
    </>
  )
}