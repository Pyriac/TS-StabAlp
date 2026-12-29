import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { basename, join, parse } from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

// Largeurs générées selon le suffixe d'import (ex. "./photo.webp?photo").
// Les originaux du dossier src/assets/images ne sont jamais envoyés au navigateur.
const presets: Record<string, number[]> = {
  photo: [320, 640, 960, 1600], // vignettes, cartes, galeries et plein écran
  hero: [960, 1400, 1840], // grande image de l'accueil
  portrait: [300, 500, 750],
  logo: [150, 300, 450],
}
const QUALITY = 75
const CACHE = 'node_modules/.cache/responsive-images'
const DEV_URL = '/@responsive-images/'

type Variant = { file: string; width: number; height: number }
const running = new Map<string, Promise<Variant>>()

/** Crée une déclinaison WebP, ou la reprend du cache si l'original n'a pas changé. */
function createVariant(source: Buffer, name: string, width: number, height: number) {
  const hash = createHash('sha1').update(source).update(`${width}-${QUALITY}`).digest('hex')
  const file = `${name}-${hash.slice(0, 12)}.webp`
  let job = running.get(file)
  if (!job) {
    job = (async () => {
      const path = join(CACHE, file)
      if (!existsSync(path)) {
        await mkdir(CACHE, { recursive: true })
        const output = await sharp(source).resize({ width }).webp({ quality: QUALITY }).toBuffer()
        await writeFile(`${path}.tmp`, output)
        await rename(`${path}.tmp`, path) // jamais de fichier à moitié écrit dans le cache
      }
      return { file, width, height }
    })()
    running.set(file, job)
  }
  return job
}

/** Transforme `import x from "./image.webp?photo"` en objet ResponsiveImage. */
export function responsiveImages(): Plugin {
  let isBuild = false
  return {
    name: 'responsive-images',
    enforce: 'pre',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    configureServer(server) {
      server.middlewares.use(DEV_URL, async (req, res, next) => {
        try {
          const file = await readFile(join(CACHE, basename(req.url ?? '')))
          res.setHeader('Content-Type', 'image/webp')
          res.end(file)
        } catch {
          next()
        }
      })
    },
    async load(id) {
      const [path, query] = id.split('?')
      if (!query || !/\.(webp|png|jpe?g)$/i.test(path)) return null
      const params = new URLSearchParams(query)
      const preset = Object.keys(presets).find((name) => params.has(name))
      if (!preset) return null

      this.addWatchFile(path)
      const source = await readFile(path)
      const original = await sharp(source).metadata()
      // Jamais plus grand que l'original
      const widths = [...new Set(presets[preset].map((w) => Math.min(w, original.width)))]
      const name = parse(path).name
      const variants = await Promise.all(
        widths.map((w) =>
          createVariant(source, name, w, Math.round((w * original.height) / original.width)),
        ),
      )
      const urls = await Promise.all(
        variants.map(async ({ file }) => {
          if (!isBuild) return DEV_URL + file
          const ref = this.emitFile({
            type: 'asset',
            name: `${name}.webp`,
            source: await readFile(join(CACHE, file)),
          })
          return `__VITE_ASSET__${ref}__` // remplacé par l'URL finale par Vite
        }),
      )
      const largest = variants.length - 1
      return `export default ${JSON.stringify({
        src: urls[largest],
        srcSet: variants.map(({ width }, i) => `${urls[i]} ${width}w`).join(', '),
        width: variants[largest].width,
        height: variants[largest].height,
      })}`
    },
  }
}
