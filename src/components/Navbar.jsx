import { motion, useScroll, useSpring } from 'framer-motion'

const links = [['About', '#about'], ['Experiments', '#experiments'], ['UX Learning', '#ux-learning'], ['Learning', '#learning'], ['Tools', '#tools']]

export default function Navbar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav aria-label="Main" className="mx-3 mt-3 flex max-w-5xl flex-col items-center justify-between gap-2 rounded-3xl border border-plum/10 bg-canvas/95 px-4 py-3 shadow-sm backdrop-blur sm:mx-auto sm:flex-row sm:rounded-full sm:px-5 sm:py-2.5">
        <a href="#top" className="font-display text-base font-bold tracking-tight text-plum">✦ UI Playground</a>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-plum sm:gap-6 sm:text-base">
          {links.map(([t, h]) => (
            <li key={h}><a href={h} className="transition-colors hover:text-plum">{t}</a></li>
          ))}
        </ul>
      </nav>
      <motion.div style={{ scaleX }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-lavender" />
    </header>
  )
}
