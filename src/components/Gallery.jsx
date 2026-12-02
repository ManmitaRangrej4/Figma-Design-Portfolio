import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lightbox from './Lightbox.jsx'

function Media({ item, className }) {
  return item.type === 'video'
    ? <video src={item.src} muted loop playsInline autoPlay preload="metadata" className={className} />
    : <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className={className} />
}

export default function Gallery({ items }) {
  const [open, setOpen] = useState(null)
  if (!items.length) return null

  const multiple = items.length > 1
  return (
    <>
      {multiple ? (
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">
          {items.map((item, index) => (
            <button
              key={item.src}
              onClick={() => setOpen(index)}
              aria-label={`Open preview: ${item.alt}`}
              className="group min-w-0 overflow-hidden rounded-3xl bg-canvas p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(64,55,71,0.12)] focus-visible:outline-offset-4 sm:p-4"
            >
              <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl">
                <Media
                  item={item}
                  className="h-full w-full object-contain"
                />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <button
          onClick={() => setOpen(0)}
          aria-label={`Open preview: ${items[0].alt}`}
          className="group flex w-full justify-center overflow-hidden rounded-3xl bg-canvas/80 p-2 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(64,55,71,0.12)] focus-visible:outline-offset-4 sm:p-3"
        >
          <Media
            item={items[0]}
            className="block h-auto max-h-[600px] max-w-full w-auto rounded-2xl object-contain"
          />
        </button>
      )}
      <AnimatePresence>
        {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </>
  )
}
