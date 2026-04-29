import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  // `tsconfigPaths` in Vite resolve keeps alias handling explicit in one place.
  resolve: { tsconfigPaths: true },
  // Mantine + Tailwind are both first-class in this template.
  plugins: [devtools(), tailwindcss(), tanstackStart(), viteReact()],
})

export default config
