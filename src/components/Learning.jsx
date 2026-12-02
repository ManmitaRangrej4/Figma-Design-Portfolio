import Reveal from './Reveal.jsx'
import { learned } from '../data/content.js'

export default function Learning() {
  return (
    <section id="learning" className="scroll-mt-24 bg-canvas">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-plum sm:text-4xl lg:text-5xl">Every Experiment Is a Step Forward.</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-plum sm:text-lg">Design is a continuous learning journey. Every experiment helps me understand something new about creativity, usability and digital experiences.</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learned.map((l, i) => (
            <li key={l} className="group rounded-3xl border border-lilac bg-lilac/55 p-6 transition duration-300 hover:-translate-y-1 hover:bg-lilac/80 last:sm:col-span-2 last:lg:col-span-1">
              <span aria-hidden="true" className="mb-4 block h-1.5 w-10 rounded-full bg-lavender transition-all duration-300 group-hover:w-20" />
              <p className="font-display text-lg leading-snug text-plum sm:text-xl">{l}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
