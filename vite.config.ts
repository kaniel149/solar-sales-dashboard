import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/solar-sales-dashboard/',
  server: { port: 8891 }
})
