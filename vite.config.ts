import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools, type OutputFormat } from 'vite-imagetools'

// Largeurs générées au build selon le suffixe d'import (ex. "./photo.webp?photo").
// Les originaux du dossier src/assets/images ne sont jamais envoyés au navigateur.
const presets: Record<string, string> = {
  photo: '640;960;1600', // carrousels (la plus grande sert à la popup)
  hero: '960;1400;1840', // grande image de l'accueil
  portrait: '300;500;750',
  logo: '150;300;450',
}

// Format de sortie correspondant au type ResponsiveImage (src/types/images.ts)
const responsive: OutputFormat = () => (images) => {
  const sorted = [...images].sort((a, b) => Number(a.width) - Number(b.width))
  const largest = sorted[sorted.length - 1]
  return {
    src: largest.src,
    srcSet: sorted.map((image) => `${image.src} ${image.width}w`).join(', '),
    width: largest.width,
    height: largest.height,
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    imagetools({
      defaultDirectives: (url) => {
        const preset = Object.keys(presets).find((name) => url.searchParams.has(name))
        if (!preset) return new URLSearchParams()
        return new URLSearchParams({
          w: presets[preset],
          format: 'webp',
          quality: '75',
          as: 'responsive',
        })
      },
      extendOutputFormats: (builtins) => ({ ...builtins, responsive }),
    }),
    react(),
  ],
})
