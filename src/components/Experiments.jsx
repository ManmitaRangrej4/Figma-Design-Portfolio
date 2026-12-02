import Reveal from './Reveal.jsx'
import Gallery from './Gallery.jsx'
import { experiments } from '../data/content.js'
import { getMedia } from '../data/media.js'

function Category({ exp }) {
  return (
    <article className="grid gap-7 py-12 sm:py-14 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-12">
      <div className="self-start">
        <span className="font-display text-6xl font-extrabold text-lavender">{exp.id}</span>
        <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-plum sm:text-3xl">{exp.title}</h3>
        <div className="mt-7 border-t border-lavender/40 pt-5">
          <h4 className="text-base font-semibold uppercase tracking-[0.12em] text-plum sm:text-lg">What I Learned</h4>
          <p className="mt-2 max-w-md text-base leading-relaxed text-plum sm:text-lg">{exp.learned}</p>
        </div>
      </div>
      <Gallery items={getMedia(exp.media)} accent={exp.from} />
    </article>
  )
}

export default function Experiments() {
  return (
    <section id="experiments" className="scroll-mt-24 bg-lilac">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-plum sm:text-4xl lg:text-5xl">Where My Creativity Takes Shape.</h2>
        </Reveal>
        <div className="mt-6 divide-y divide-plum/15">
          {experiments.map((e) => <Category key={e.id} exp={e} />)}
        </div>
      </div>
    </section>
  )
}
