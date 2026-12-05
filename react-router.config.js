import { readFileSync } from 'node:fs'
import { vercelPreset } from '@vercel/react-router/vite'

const business = JSON.parse(
  readFileSync(new URL('./src/config/businessConfig.json', import.meta.url), 'utf8'),
)

export default {
  ssr: true,
  prerender: business.publishedRoutes,
  presets: [vercelPreset()],
}
