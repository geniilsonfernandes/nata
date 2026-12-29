// Gera em public/r o catálogo que o comando "npx shadcn add" lê, a partir de ../arquivos.
// NATA_URL troca o endereço, para testar no computador antes de publicar.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const URL_BASE = process.env.NATA_URL ?? 'https://nata-ui.vercel.app'
const ler = (f) => readFileSync(new URL(`../arquivos/${f}`, import.meta.url), 'utf8')
const { dependencies: versoes } = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'))
const dep = (nomes) => nomes.map((n) => `${n}@${versoes[n]}`)
const arquivo = (f) => ({ path: `arquivos/${f}`, type: 'registry:file', target: `@components/nata/${f}`, content: ler(f) })
const doTailwind = Object.fromEntries([...ler('tailwind.css').matchAll(/^\s*--([\w-]+): (.+);$/gm)].map(([, nome, valor]) => [nome, valor]))

const FONTES = ['@fontsource-variable/figtree', '@fontsource-variable/fraunces']
const tema = { arquivos: ['tema.ts', 'nata.css'], deps: FONTES, cssVars: { theme: doTailwind } }
const PECAS = [
  // extends none: começa sem as cores do shadcn, que usam nomes iguais aos da Nata
  { name: 'nata', type: 'registry:style', extends: 'none', title: 'Nata', description: 'Tema creme com fontes, cores, botões e campos. Comece por aqui.', ...tema, precisa: ['ui'] },
  { name: 'tema', title: 'Tema', description: 'Só as fontes, as cores e as classes.', ...tema },
  { name: 'ui', title: 'Botões e campos', description: 'Botão, campo, erro, opções e progresso.', arquivos: ['ui.tsx'], deps: ['lucide-react'], precisa: ['tema'] },
  { name: 'modal', title: 'Janela', description: 'Janela para o computador, que pergunta antes de descartar.', arquivos: ['modal.tsx'], deps: ['lucide-react', 'radix-ui'], precisa: ['ui'] },
  { name: 'gaveta', title: 'Gaveta', description: 'De baixo, lateral, flutuante e empilhada.', arquivos: ['gaveta.tsx'], deps: ['lucide-react', 'vaul'], precisa: ['ui'] },
  { name: 'gaveta-dupla', title: 'Gaveta dupla', description: 'Lista e detalhe lado a lado.', arquivos: ['gaveta-dupla.tsx'], deps: ['lucide-react', 'radix-ui'], precisa: ['gaveta'] },
  { name: 'pizza', title: 'Pizza', description: 'Divide um total em até cinco partes, com lista ao lado.', arquivos: ['pizza.tsx'], deps: ['lucide-react'], precisa: ['tema'] },
]

const itens = PECAS.map(({ arquivos, deps, precisa = [], ...item }) => ({
  $schema: 'https://ui.shadcn.com/schema/registry-item.json',
  type: 'registry:component',
  ...item,
  author: 'Genilson Fernandes <https://github.com/geniilsonfernandes>',
  dependencies: dep(deps),
  registryDependencies: precisa.map((n) => `${URL_BASE}/r/${n}.json`),
  files: arquivos.map(arquivo),
}))

const pasta = new URL('public/r/', import.meta.url)
rmSync(pasta, { recursive: true, force: true })
mkdirSync(pasta, { recursive: true })
const gravar = (nome, dados) => writeFileSync(new URL(`${nome}.json`, pasta), JSON.stringify(dados, null, 2) + '\n')
for (const item of itens) gravar(item.name, item)
gravar('registry', {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'nata',
  homepage: URL_BASE,
  items: itens.map(({ $schema, files, ...i }) => ({ ...i, files: files.map(({ content, ...f }) => f) })),
})
console.log(`catálogo: ${itens.map((i) => i.name).join(', ')}`)
