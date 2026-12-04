import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import { createSeoHeadHtml, normalizeSiteUrl } from './src/seo/seoMetadata.js'

const seoMarker = '<!-- SEO_HEAD -->'
const business = JSON.parse(readFileSync(new URL('./src/config/businessConfig.json', import.meta.url), 'utf8'))

function seoHtmlPlugin(config, verification) {
  return {
    name: 'leela-seo-html',
    transformIndexHtml(html) {
      if (!html.includes(seoMarker)) {
        throw new Error(`SEO HTML marker "${seoMarker}" is missing from index.html.`)
      }

      return html.replace(seoMarker, createSeoHeadHtml(config, verification))
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const config = {
    ...business,
    siteUrl: normalizeSiteUrl(env.VITE_SITE_URL?.trim() || business.siteUrl),
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      seoHtmlPlugin(config, {
        google: env.VITE_GOOGLE_SITE_VERIFICATION?.trim(),
        bing: env.VITE_BING_SITE_VERIFICATION?.trim(),
      }),
    ],
  }
})
