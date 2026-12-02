import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Print assets belong in the private .wedding-qr folder, never in the build.
  publicDir: false,
  plugins: [react(), tailwindcss()],
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.wedding-qr/**'],
    },
  },
})
