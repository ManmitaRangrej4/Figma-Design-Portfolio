import Reveal from './Reveal.jsx'
import { uxAreas, uxProcess, vidyaSetu } from '../data/content.js'
import { vidyaSetuScreens } from '../data/vidyaSetuMedia.js'

function LearningIcon({ name }) {
  const iconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    className: 'h-5 w-5',
  }

  const paths = {
    research: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5M8.5 10.8h4.6M10.8 8.5v4.6" /></>,
    persona: <><circle cx="12" cy="8" r="3.2" /><path d="M5 20c.7-3.1 3.2-5 7-5s6.3 1.9 7 5M18 5.5a3.1 3.1 0 0 1 0 5.8" /></>,
    flow: <><rect x="3" y="4" width="7" height="6" rx="1.5" /><rect x="14" y="14" width="7" height="6" rx="1.5" /><path d="M10 7h3a2 2 0 0 1 2 2v5M12 12l3 3 3-3" /></>,
    wireframe: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11M6 6.5h.01M8 6.5h.01" /></>,
    prototype: <><path d="M5 3v16l4.5-4.5L13 22l3-1.4-3.4-7H19L5 3Z" /><path d="m17 4 2-2m1 7h2" /></>,
    testing: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16.5 9" /></>,
  }

  return <svg {...iconProps}>{paths[name]}</svg>
}

export default function UXLearning() {
  return (
    <section id="ux-learning" className="scroll-mt-24 bg-canvas text-plum">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-plum sm:text-base">UX learning & exploration</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-plum sm:text-4xl lg:text-5xl">Beyond the Visuals.</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-plum sm:text-lg">Exploring the thinking behind meaningful digital experiences. Learning how to understand users, organise information and design experiences that feel simple and intuitive.</p>
        </Reveal>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {uxAreas.map((area, index) => (
          <li key={area.title} className="group rounded-3xl border border-lilac bg-lilac/65 p-6 transition duration-300 hover:-translate-y-1 hover:border-lavender">
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border text-lavender transition duration-300 group-hover:scale-105 ${index % 2 ? 'border-lavender/40 bg-white/60' : 'border-lavender bg-lavender/15'}`}>
              <LearningIcon name={area.icon} />
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-plum">{area.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-plum sm:text-lg">{area.description}</p>
          </li>
        ))}
      </ul>

      <Reveal delay={0.08}>
        <div className="mt-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-plum sm:text-base">A process I’m learning</p>
            <h3 className="mt-3 font-display text-2xl font-bold text-plum sm:text-3xl">From understanding to trying ideas.</h3>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {uxProcess.map((step, index) => (
              <li key={step.title} className="relative rounded-2xl border border-lilac bg-lilac/65 p-5 transition-colors hover:border-lavender">
                <div className="flex items-center gap-3">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border font-display text-sm font-bold text-lavender ${index % 2 ? 'border-lavender/40 bg-white/60' : 'border-lavender bg-lavender/15'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-display text-base font-bold text-plum">{step.title}</h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-plum sm:text-base">{step.description}</p>
                {index < uxProcess.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-lavender lg:block">→</span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-plum sm:text-base">A learning framework, not a record of completed research or testing.</p>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <article className="mt-14 overflow-hidden rounded-[2rem] border border-lavender/20 bg-lilac text-plum">
          <div className="p-7 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-plum sm:text-base">Learning in practice</p>
            <h3 className="mt-3 max-w-3xl font-display text-2xl font-bold leading-tight text-plum sm:text-3xl">{vidyaSetu.title}</h3>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-plum sm:text-lg">{vidyaSetu.description}</p>
            <p className="mt-4 inline-flex rounded-full border border-lavender bg-lavender/30 px-4 py-2 text-sm font-semibold text-plum sm:text-base">{vidyaSetu.status}</p>
            <div className="mt-7 border-t border-lavender/30 pt-5">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-plum sm:text-base">My role</p>
              <p className="mt-2 font-display text-base font-semibold text-plum sm:text-lg">{vidyaSetu.role}</p>
              <ul className="mt-4 grid gap-2 text-base sm:grid-cols-2 lg:grid-cols-3">
                {vidyaSetu.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {vidyaSetuScreens.map((screen) => (
                <figure key={screen.id} className="min-w-0">
                  <div
                    role={screen.src ? undefined : 'img'}
                    aria-label={screen.src ? undefined : `${screen.title} screenshot slot`}
                    className="aspect-video overflow-hidden rounded-2xl bg-canvas"
                  >
                    {screen.src && (
                      <img
                        src={screen.src}
                        alt={screen.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>
                  <figcaption className="mt-3 flex gap-3 text-base font-medium text-plum">
                    <span className="font-display font-bold text-mauve">{screen.id}</span>
                    <span>{screen.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </article>
      </Reveal>
      </div>
    </section>
  )
}
