import { readFile, stat } from 'node:fs/promises'
import { transform } from 'esbuild'

const sourceDirectory = new URL('./src/react/', import.meta.url)
const manifest = JSON.parse(await readFile(new URL('modules.json', sourceDirectory), 'utf8'))
const modules = new Map(Object.entries(manifest))
const compiled = new Map()

export function hasReactModule(assetPath) {
  return assetPath.startsWith('/assets/') && modules.has(assetPath.slice('/assets/'.length))
}

export async function loadReactModule(assetPath) {
  const source = modules.get(assetPath.slice('/assets/'.length))
  const file = new URL(source, sourceDirectory)
  const { mtimeNs, size } = await stat(file, { bigint: true })
  const cached = compiled.get(source)
  if (cached?.mtimeNs === mtimeNs && cached.size === size) return cached.result

  const result = readFile(file, 'utf8').then(async (input) => {
    const { code } = await transform(input, {
      format: 'esm',
      loader: source.endsWith('.jsx') ? 'jsx' : 'js',
      target: 'esnext',
      jsx: 'automatic',
      jsxImportSource: './edition-react',
      sourcefile: source,
      sourcemap: 'inline',
      legalComments: 'inline',
    })
    return Buffer.from(code)
  })
  compiled.set(source, { mtimeNs, size, result })
  return result
}
