import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]
const LINKS = ['PROJECTS', 'BLOG', 'ABOUT', 'RESUME']

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      className="relative z-40 flex w-full items-center justify-between px-[3.5vw] py-5 md:py-6"
    >
      {/* ---------- LEFT : logo ---------- */}
      <a
        href="#"
        className="group flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white md:text-[11px]"
      >
        <span className="inline-block text-[13px] leading-none transition-transform duration-700 ease-out group-hover:rotate-[180deg]">
          ✦
        </span>
        <span className="opacity-90 transition-opacity duration-300 group-hover:opacity-100">
          VIKTORGODDY
        </span>
      </a>

      {/* ---------- CENTER : nav links ---------- */}
      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex lg:gap-12">
        {LINKS.map((label, i) => (
          <motion.a
            key={label}
            href="#"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.07 }}
            className="group relative text-[10px] font-medium uppercase tracking-[0.26em] text-white/80 transition-colors duration-300 hover:text-white lg:text-[11px]"
          >
            {label}
            <span className="absolute -bottom-1.5 left-0 h-[1.5px] w-0 bg-white transition-all duration-300 ease-out group-hover:w-full" />
          </motion.a>
        ))}
      </nav>

      {/* ---------- RIGHT : hire me ---------- */}
      <motion.a
        href="#"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
        className="group flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-white md:text-[11px]"
      >
        <span className="text-white/60 transition-colors duration-300 group-hover:text-white">
          //
        </span>
        <span>HIRE ME</span>

        <span
          className="
            relative flex h-7 w-7 items-center justify-center rounded-full
            border border-white/55 text-white
            transition-all duration-300 ease-out
            group-hover:border-white group-hover:bg-white group-hover:text-[#FF4A12]
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3 w-3 transition-transform duration-300 ease-out group-hover:rotate-[-45deg]"
          >
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        </span>
      </motion.a>
    </motion.header>
  )
}