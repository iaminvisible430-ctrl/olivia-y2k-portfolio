import { motion } from 'framer-motion'
import Backdrop from './components/Backdrop.jsx'
import Watermark from './components/Watermark.jsx'
import Navbar from './components/Navbar.jsx'
import Headline from './components/Headline.jsx'
import Portrait from './components/Portrait.jsx'
import SideCopy from './components/SideCopy.jsx'
import BrandBar from './components/BrandBar.jsx'

export default function App() {
  return (
    <main className="relative flex h-[100svh] w-full flex-col overflow-hidden bg-[#FF4A12] font-sans antialiased">
      {/* ---------- Layer 0 : background stack ---------- */}
      <Backdrop />

      {/* ---------- Layer 1 : giant watermark ---------- */}
      <Watermark />

      {/* ---------- Layer 40 : navigation ---------- */}
      <Navbar />

      {/* ---------- Stage (fills remaining height) ---------- */}
      <section className="relative z-10 flex-1 overflow-hidden">
        {/* z-10 → headline sits behind the subject */}
        <Headline />
        {/* z-20 → subject head overlaps "NEW DESIGN ERA" */}
        <Portrait />
        {/* z-30 → supporting copy floats on top */}
        <SideCopy />
      </section>

      {/* ---------- Layer 30 : brand bar ---------- */}
      <BrandBar />
    </main>
  )
}