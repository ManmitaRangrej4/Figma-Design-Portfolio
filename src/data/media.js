// Auto-loads every file dropped into src/assets/experiments/
// Supported: png, jpg, webp, gif, svg (images) and mp4, webm (animation exports).
const files = import.meta.glob(
  '/src/assets/experiments/**/*.{png,jpg,jpeg,webp,gif,svg,mp4,webm}',
  { eager: true, query: '?url', import: 'default' }
)

const byFilename = new Map()
Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .forEach(([path, src]) => {
    const file = path.split('/').pop()
    const alt = file.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim()
    byFilename.set(file, {
      src,
      type: /\.(mp4|webm)$/i.test(file) ? 'video' : 'image',
      alt: alt || 'Figma experiment',
    })
  })

export const getMedia = (filenames) => filenames.map((filename) => byFilename.get(filename)).filter(Boolean)
