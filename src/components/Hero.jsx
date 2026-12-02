import { motion, useReducedMotion } from 'framer-motion'
import HeroOrb from './HeroOrb.jsx'
import { currentlyExploring, site } from '../data/content.js'

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  })
  return (
    <section id="top" className="bg-canvas text-plum">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-36 lg:min-h-[88vh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-16 lg:pt-28">
        <div id="about" className="scroll-mt-28">
          <motion.p {...rise(0)} className="text-xl font-bold tracking-[0.12em] text-plum sm:text-2xl">
            {site.greeting}
          </motion.p>
          <motion.h1 {...rise(1)} className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-plum sm:text-6xl lg:text-7xl">
            {site.heroTitle}
          </motion.h1>
          <motion.p {...rise(2)} className="mt-7 max-w-xl font-display text-lg leading-relaxed text-plum sm:text-xl">
            {site.heroIntro}
          </motion.p>
          <motion.p {...rise(3)} className="mt-5 max-w-xl text-base leading-relaxed text-plum sm:text-lg">{site.heroJourney}</motion.p>
          <motion.a {...rise(4)} href="#experiments"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-lavender px-7 py-3.5 text-base font-semibold text-plum shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-lavender/80">
            Explore My Work <span aria-hidden="true">↓</span>
          </motion.a>
        </div>
        <div className="mx-auto w-full max-w-xl">
          <HeroOrb />
          <div className="mt-3">
            <h2 className="font-display text-center text-xl font-bold text-plum">Currently Exploring</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              {currentlyExploring.map((item, i) => (
                <motion.li {...rise(i + 2)} key={item.title} className="rounded-2xl border border-lilac bg-lilac/65 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-lavender">
                  <h3 className="font-display text-base font-bold text-plum">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-plum">{item.description}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
