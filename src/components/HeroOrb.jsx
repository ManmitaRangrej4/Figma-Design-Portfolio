import { motion, useReducedMotion } from 'framer-motion'

function FloatingPanel({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function HeroOrb() {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[1.08/1] w-full max-w-[420px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 390" fill="none">
        <path d="M66 282 125 225l54 38 79-107 82 44" stroke="#8B78A1" strokeWidth="2" strokeDasharray="4 7" />
        <path d="M94 111 149 81l48 35" stroke="#E8C978" strokeWidth="2" strokeDasharray="4 7" />
        <circle cx="66" cy="282" r="5" fill="#E8C978" />
        <circle cx="179" cy="263" r="5" fill="#E8C978" />
        <circle cx="337" cy="200" r="5" fill="#8B78A1" />
        <circle cx="94" cy="111" r="4" fill="#8B78A1" />
        <circle cx="197" cy="116" r="4" fill="#E8C978" />
      </svg>

      <FloatingPanel className="absolute left-[13%] top-[14%] z-10 w-[72%] -rotate-2 rounded-[1.6rem] border border-plum/10 bg-white p-4 shadow-[0_12px_28px_rgba(64,53,75,0.07)] sm:p-5">
        <div className="flex items-center justify-between border-b border-plum/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-butter" />
            <span className="h-2 w-2 rounded-full bg-lavender" />
            <span className="h-2 w-2 rounded-full bg-butter" />
          </div>
          <span className="text-[9px] font-medium tracking-wide text-muted">DESIGN CANVAS</span>
        </div>
        <div className="mt-4 grid grid-cols-[1.1fr_0.9fr] gap-3">
          <div className="space-y-2.5">
            <div className="h-2 w-3/4 rounded-full bg-plum/75" />
            <div className="h-1.5 w-full rounded-full bg-plum/10" />
            <div className="h-1.5 w-4/5 rounded-full bg-plum/10" />
            <div className="mt-4 inline-flex rounded-full bg-lavender px-3 py-1.5 text-[9px] font-semibold text-plum">Explore idea</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="aspect-square rounded-xl bg-butter" />
            <div className="aspect-square rounded-xl bg-butter/70" />
            <div className="col-span-2 grid grid-cols-3 gap-1.5 rounded-xl border border-plum/10 p-2">
              <span className="h-5 rounded bg-lavender/70" />
              <span className="h-5 rounded bg-butter" />
              <span className="h-5 rounded bg-butter/70" />
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          <span className="h-7 rounded-lg border border-plum/10 bg-canvas" />
          <span className="h-7 rounded-lg border border-plum/10 bg-butter/60" />
          <span className="h-7 rounded-lg border border-plum/10 bg-lavender/50" />
          <span className="h-7 rounded-lg border border-plum/10 bg-butter/50" />
        </div>
      </FloatingPanel>

      <FloatingPanel delay={0.6} className="absolute right-[2%] top-[9%] z-20 rounded-2xl border border-plum/10 bg-butter px-3 py-2.5 shadow-[0_8px_18px_rgba(64,53,75,0.06)]">
        <span className="font-mono text-lg font-semibold tracking-widest text-plum">{'{ }'}</span>
        <span className="ml-2 text-[9px] text-muted">ideas + code</span>
      </FloatingPanel>

      <FloatingPanel delay={1.1} className="absolute bottom-[13%] left-[1%] z-20 rounded-2xl border border-plum/10 bg-butter px-3 py-2.5 shadow-[0_8px_18px_rgba(64,53,75,0.06)]">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-butter text-xs text-plum">⌘</span>
          <span className="text-[10px] font-medium text-plum">Layout & structure</span>
        </div>
      </FloatingPanel>

      <motion.svg
        viewBox="0 0 44 54"
        className="absolute bottom-[23%] right-[11%] z-30 h-12 w-10 drop-shadow-[0_4px_5px_rgba(64,53,75,0.18)] sm:h-14 sm:w-12"
        animate={reduce ? undefined : { x: [0, -4, 0], y: [0, 3, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M5 4v35l9-9 7 15 7-3-7-15h13L5 4Z" fill="#403747" stroke="#F7F4F0" strokeWidth="2" strokeLinejoin="round" />
        <path d="m27 6 3-4m6 11 5-1m-9 10 4 3" stroke="#8B78A1" strokeWidth="2.5" strokeLinecap="round" />
      </motion.svg>

      <div className="absolute bottom-[5%] right-[14%] h-3 w-3 rounded-sm rotate-12 bg-butter" />
      <div className="absolute left-[8%] top-[38%] h-2.5 w-2.5 rounded-full bg-butter" />
    </div>
  )
}
