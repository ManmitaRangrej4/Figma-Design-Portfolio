import { site } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-plum px-6 pb-12 pt-20 text-white sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 px-8 py-16 text-center sm:px-16">
          <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {site.closingTitle}
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{site.closing}</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={site.figmaUrl || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!site.figmaUrl}
              onClick={(event) => {
                if (!site.figmaUrl) event.preventDefault()
              }}
              className="rounded-full bg-lavender px-6 py-3 text-xl font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-butter hover:text-plum aria-disabled:cursor-not-allowed aria-disabled:opacity-70"
            >
              Figma Link ↗
            </a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="rounded-full border border-white/35 bg-white px-6 py-3 text-base font-semibold text-plum transition duration-300 hover:-translate-y-0.5 hover:bg-lilac">
              Back to Top ↑
            </button>
          </div>
        </div>
        <p className="mt-8 text-center text-base text-white/85">{site.name} · UI Playground · Made with Figma</p>
      </div>
    </footer>
  )
}
