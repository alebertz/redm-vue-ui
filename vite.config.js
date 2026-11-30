import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve, join, extname } from 'path'
import { readdirSync, readFileSync } from 'fs'
import { createHash } from 'crypto'

// NOTE: in lib mode Vite force-inlines every url() asset as a base64
// data URI (vite:asset's shouldInline() returns true when build.lib is
// set, so assetsInlineLimit below has no effect on its own). Without
// this plugin ~1.2 MB of fonts/textures would be baked into
// dist/style.css. This plugin extracts those inlined data URIs back
// into real files under dist/assets/ (original basenames preserved)
// and rewrites the url() references to point at them.
function libExternalizeCssAssets() {
  const assetExts = new Set([
    '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.avif',
    '.ttf', '.otf', '.woff', '.woff2', '.eot'
  ])
  let root = ''
  const sniffExt = (buf) => {
    if (buf[0] === 0x89 && buf[1] === 0x50) return '.png'
    if (buf[0] === 0xff && buf[1] === 0xd8) return '.jpg'
    if (buf[0] === 0x47 && buf[1] === 0x49) return '.gif'
    if (buf[0] === 0x52 && buf[1] === 0x49) return '.webp'
    if (buf[0] === 0x00 && buf[1] === 0x01) return '.ttf'
    const tag = buf.subarray(0, 4).toString('latin1')
    if (tag === 'OTTO') return '.otf'
    if (tag === 'wOFF') return '.woff'
    if (tag === 'wOF2') return '.woff2'
    if (tag.trimStart().startsWith('<')) return '.svg'
    return '.bin'
  }
  return {
    name: 'lib-externalize-css-assets',
    enforce: 'post',
    configResolved(config) {
      root = config.root
    },
    generateBundle(_, bundle) {
      const style = bundle['style.css']
      if (!style || style.type !== 'asset') return
      // Map base64 payload -> original basename by scanning source assets.
      const payloadToName = new Map()
      const walk = (dir) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const full = join(dir, entry.name)
          if (entry.isDirectory()) {
            walk(full)
          } else if (assetExts.has(extname(entry.name).toLowerCase())) {
            try {
              payloadToName.set(readFileSync(full).toString('base64'), entry.name)
            } catch {
              // ignore unreadable files
            }
          }
        }
      }
      walk(join(root, 'src'))
      const emitted = new Map() // fileName -> payload
      const css = style.source.toString().replace(
        /url\(\s*(['"]?)data:[^;,)]+;base64,([A-Za-z0-9+/=]+)\1\s*\)/g,
        (match, _quote, payload) => {
          const buf = Buffer.from(payload, 'base64')
          let name = payloadToName.get(payload)
          if (!name) {
            const hash = createHash('sha256').update(buf).digest('hex').slice(0, 8)
            name = `asset-${hash}${sniffExt(buf)}`
          }
          let fileName = `assets/${name}`
          const prev = emitted.get(fileName)
          if (prev && prev !== payload) {
            // Same basename but different bytes: disambiguate.
            const hash = createHash('sha256').update(buf).digest('hex').slice(0, 8)
            const dot = name.lastIndexOf('.')
            fileName = `assets/${name.slice(0, dot)}-${hash}${name.slice(dot)}`
          }
          if (!emitted.has(fileName)) {
            emitted.set(fileName, payload)
            this.emitFile({ type: 'asset', fileName, source: buf })
          }
          return `url(./${fileName})`
        }
      )
      style.source = css
    }
  }
}

export default defineConfig({
  plugins: [vue(), libExternalizeCssAssets()],
  build: {
    assetsInlineLimit: 0,
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'RedmVueUI',
      fileName: (format) => `redm-vue-ui.${format === 'es' ? 'js' : 'umd.cjs'}`
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue'
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'style.css'
          return 'assets/[name][extname]'
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
