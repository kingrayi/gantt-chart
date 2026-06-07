import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

function injectCssIntoBundle() {
  return {
    name: 'inject-css-into-bundle',
    apply: 'build',
    closeBundle() {
      const outputDirectory = path.resolve('dist')
      const cssPath = path.join(outputDirectory, 'gantt-plugin.css')
      const jsPath = path.join(outputDirectory, 'gantt-plugin.js')

      if (!fs.existsSync(cssPath) || !fs.existsSync(jsPath)) return

      const css = fs.readFileSync(cssPath, 'utf8')
      const js = fs.readFileSync(jsPath, 'utf8')
      const styleLoader = [
        `const __GANTT_CSS__=${JSON.stringify(css)};`,
        'if(typeof document!=="undefined"&&!document.querySelector("style[data-vue-gantt]")){',
        'const style=document.createElement("style");',
        'style.dataset.vueGantt="";',
        'style.textContent=__GANTT_CSS__;',
        'document.head.appendChild(style);',
        '}'
      ].join('')

      fs.writeFileSync(jsPath, `${styleLoader}\n${js}`)
      fs.unlinkSync(cssPath)
    }
  }
}

export default defineConfig(({ command }) => ({
  plugins: [vue(), injectCssIntoBundle()],
  build: command === 'build'
    ? {
        lib: {
          entry: path.resolve('src/index.js'),
          formats: ['es'],
          fileName: () => 'gantt-plugin.js'
        },
        cssCodeSplit: false,
        rollupOptions: {
          external: ['vue'],
          output: {
            assetFileNames: 'gantt-plugin.css',
            inlineDynamicImports: true
          }
        }
      }
    : undefined,
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js']
  }
}))
