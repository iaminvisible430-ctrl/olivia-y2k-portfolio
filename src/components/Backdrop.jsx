export default function Backdrop() {
  return (
    <>
      {/* 1. Core orange gradient: deep neon red-orange → warm tangerine */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#EE2C00_0%,#FF4A12_26%,#FF6B1E_56%,#FF8C2B_80%,#FFA83D_100%)]"
      />

      {/* 2. Warm radial bloom behind the subject's head */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[34%] z-0 h-[78vh] w-[78vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,222,168,0.55)_0%,rgba(255,190,120,0.18)_42%,transparent_70%)]"
      />

      {/* 3. Y2K technical grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.13] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:92px_92px]"
      />

      {/* 4. Corner vignette to push focus to center */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(115%_95%_at_50%_38%,transparent_38%,rgba(120,18,0,0.42)_100%)]"
      />

      {/* 5. Film grain */}
      <div aria-hidden className="grain pointer-events-none absolute inset-0 z-[35] opacity-[0.22]" />
    </>
  )
}