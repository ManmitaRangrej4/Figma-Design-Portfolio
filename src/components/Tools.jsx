import Reveal from './Reveal.jsx'
import { skills, tools } from '../data/content.js'

export default function Tools() {
  return (
    <section id="tools" className="scroll-mt-24 bg-canvas text-plum">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-plum sm:text-base">Things I’m learning with</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-plum sm:text-4xl lg:text-5xl">My Creative Toolkit.</h2>
        </Reveal>
        <div className="mt-9 grid gap-8 md:grid-cols-2">
          {[
            { title: 'Tools', values: tools },
            { title: 'Design Skills', values: skills },
          ].map((group) => (
            <div key={group.title} className="rounded-3xl border border-lilac bg-lilac/65 p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-plum">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {group.values.map((value, i) => (
                  <li key={value} className={`rounded-full border px-4 py-2 text-base transition duration-300 hover:-translate-y-0.5 ${i % 3 === 0 ? 'border-light-lavender bg-light-lavender/30 text-plum hover:bg-light-lavender/45' : i % 3 === 1 ? 'border-lavender bg-lavender/15 text-plum hover:bg-lavender/25' : 'border-lilac bg-lilac/45 text-plum hover:bg-lilac/70'}`}>
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
