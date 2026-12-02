import { vidyaSetu } from './content.js'

const files = import.meta.glob(
  '/src/assets/vidyasetu/*.{png,jpg,jpeg,webp}',
  { eager: true, query: '?url', import: 'default' }
)

const mediaByName = new Map(
  Object.entries(files).map(([path, src]) => {
    const file = path.split('/').pop()
    const name = file.replace(/\.[^.]+$/, '')
    return [name, src]
  })
)

export const vidyaSetuScreens = vidyaSetu.screens.map((screen) => ({
  ...screen,
  src: mediaByName.get(screen.file),
}))
