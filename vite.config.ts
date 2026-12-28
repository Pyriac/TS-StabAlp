import { defineConfig } from 'vite'
import { reactRouter } from '@react-router/dev/vite'
import { responsiveImages } from './responsive-images'

// https://vite.dev/config/
export default defineConfig({
  plugins: [responsiveImages(), reactRouter()],
})
