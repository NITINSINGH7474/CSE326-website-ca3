import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/CSE326-website-ca3/',
  server: {
    open: true
  }
})
