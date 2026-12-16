import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

const BRANDS = [
  {
    name: 'GUCCI',
    className: 'font-serif font-medium tracking-[0.34em] text-[11px] md:text-[14px]',
  },
  {
    name: 'ZARA',
    className: 'font-serif font-bold tracking-[-0.03em] text-[15px] md:text-[19px]',
  },
  {
    name: 'VOGUE',
    className: 'font-serif font-bold tracking-[0.07em] text-[13px] md:text-[17px]',
  },
  {
    name: 'SONY',
    className: 'font-sans font-extrabold tracking-[0.22em] text-[11px] md:text-[14px]',
  },
  {
    name: 'ZALORA',
    className: 'font-sans font-black italic tracking-[0.08em] text-[13px] md:text-[16px]',
  },
]

export default function BrandBar() {
  return (
    <motion.footer
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.09, delayChildren: 0.95 } },
      }}
      className="
        relative z-30 flex w-full items-center justify-between gap-3
        border-t border-white/20 px-[4vw] py-[2.4vh]
      "
    >
      {BRANDS.map((brand) => (
        <motion.span
          key={brand.name}
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
          }}
          whileHover={{ scale: 1.12, opacity: 1, transition: { duration: 0.22 } }}
          className={\`
            inline-block cursor-default select-none whitespace-nowrap
            text-white/70 transition-colors duration-300 hover:text-white
            \${brand.className}
          \`}
        >
          {brand.name}
        </motion.span>
      ))}
    </motion.footer>
  )
}