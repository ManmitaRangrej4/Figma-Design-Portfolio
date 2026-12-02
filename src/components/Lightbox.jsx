import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const item = items[index]
  const go = (d) => onChange((index + d + items.length) % items.length)

  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prevFocus?.focus?.()
    }
  })

  const btn = 'glass absolute z-10 flex h-11 w-11 items-center justify-center rounded-full text-lg text-plum transition hover:bg-lilac'
  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Image preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum/55 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button ref={closeRef} onClick={onClose} aria-label="Close preview" className={`${btn} right-4 top-4`}>✕</button>
      {items.length > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous" className={`${btn} left-4 top-1/2 -translate-y-1/2`}>‹</button>
          <button onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next" className={`${btn} right-4 top-1/2 -translate-y-1/2`}>›</button>
        </>
      )}
      <motion.figure key={item.src} className="max-h-full max-w-5xl rounded-3xl border border-white/70 bg-white p-3 shadow-2xl"
        initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}>
        {item.type === 'video'
          ? <video src={item.src} controls autoPlay loop muted playsInline className="max-h-[80vh] rounded-2xl" />
          : <img src={item.src} alt={item.alt} className="max-h-[80vh] rounded-2xl object-contain" />}
        <figcaption className="mt-3 text-center text-sm capitalize text-muted">{item.alt} · {index + 1}/{items.length}</figcaption>
      </motion.figure>
    </motion.div>
  )
}
