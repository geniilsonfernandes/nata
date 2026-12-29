import { ChevronRight, Copy } from 'lucide-react'
import { createContext, useContext, type ReactNode } from 'react'
import { IconButton } from '../../arquivos/ui'

export const Copiar = createContext<(texto: string, aviso: string) => void>(() => {})

/** Comando que instala uma peça do catálogo; os nomes estão em ../catalogo.mjs */
export const comando = (peca: string, acao = 'add') => `npx shadcn@latest ${acao} https://nata-ui.vercel.app/r/${peca}.json`

export function Secao({ id, titulo, texto, peca, children }: { id: string; titulo: string; texto: string; peca?: string; children: ReactNode }) {
  return (
    <section id={id} className="secao" aria-labelledby={`${id}-t`}>
      <header>
        <h2 id={`${id}-t`}>{titulo}</h2>
        <p>{texto}</p>
      </header>
      {peca && <Codigo texto={comando(peca)} nome={`comando de instalar ${titulo}`} />}
      {children}
    </section>
  )
}

/** Texto para copiar, sempre à vista */
export function Codigo({ texto, nome }: { texto: string; nome: string }) {
  const copiar = useContext(Copiar)
  return (
    <div className="trecho">
      <pre tabIndex={0}><code>{texto}</code></pre>
      <IconButton label={`Copiar ${nome}`} onClick={() => copiar(texto, 'Copiado')}><Copy size={20} aria-hidden /></IconButton>
    </div>
  )
}

/** Cartão com o componente funcionando e o código para copiar */
export function Bloco({ titulo, codigo, children }: { titulo: string; codigo?: string; children: ReactNode }) {
  return (
    <div className="card bloco">
      <h3>{titulo}</h3>
      {children}
      {codigo && (
        <details className="codigo">
          <summary><ChevronRight size={16} aria-hidden />Ver código</summary>
          <Codigo texto={codigo} nome={`código de ${titulo}`} />
        </details>
      )}
    </div>
  )
}
