import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Must match the GitHub repository name for project Pages.
export default defineConfig({
  plugins: [react()],
  base: '/sagar-cloud-devops-portfolio/',
})
