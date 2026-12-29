'use client'

import { ArrowLeft, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { foot, showField, useVisibleArea } from './gaveta'
import { Discard, IconButton, useReturnFocus } from './ui'

interface Panel {
  title: string
  /** há algo digitado e não salvo: pergunta antes de fechar ou de trocar de item */
  dirty?: boolean
  /** recebe dismiss, para o botão Cancelar também perguntar */
  children: ReactNode | ((dismiss: () => void) => ReactNode)
}

interface Props extends Panel {
  open: boolean
  /** fecha as duas: limpe aqui também o detail */
  onClose: () => void
  /** segunda gaveta; null = fechada. id muda quando muda o item mostrado */
  detail: (Panel & { id: string; onClose: () => void }) | null
}

const query = '(min-width: 900px)' // o mesmo valor do CSS
const useWide = () =>
  useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
    () => false, // no servidor
  )

const render = (c: Panel['children'], dismiss: () => void) => (typeof c === 'function' ? c(dismiss) : c)

/**
 * Lista e detalhe lado a lado. No computador a primeira anda para o lado e continua em uso;
 * em tela estreita a segunda cobre a primeira e ganha o botão Voltar.
 */
export function GavetaDupla({ open, onClose, title, dirty = false, children, detail }: Props) {
  const wide = useWide()
  const { inset } = useVisibleArea(open)
  const returnFocus = useReturnFocus(open)
  const detailTitle = useId()
  const first = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const isOpen = useRef(open)
  const detailOpen = open && !!detail

  // guarda o último conteúdo para ele não sumir durante a saída
  const [last, setLast] = useState(detail)
  if (detail && detail !== last) setLast(detail)
  useEffect(() => {
    if (detail) return
    const t = setTimeout(() => setLast(null), 500)
    return () => clearTimeout(t)
  }, [detail])

  const [asking, setAsking] = useState<'detail' | 'all' | null>(null)
  if (asking && !(open && (detail?.dirty || (asking === 'all' && dirty)))) setAsking(null)
  const closeDetail = () => (detail?.dirty ? setAsking('detail') : detail?.onClose())
  const closeAll = () => (dirty || detail?.dirty ? setAsking('all') : onClose())
  const question = asking && <Discard onDiscard={() => (asking === 'all' ? onClose() : detail?.onClose())} onKeep={() => setAsking(null)} />

  // o foco entra na segunda gaveta e, ao fechar, volta para o item que a abriu
  const item = useRef<Element | null>(null)
  useLayoutEffect(() => { isOpen.current = open }, [open])
  useLayoutEffect(() => {
    if (detailOpen) item.current = document.activeElement
  }, [detailOpen])
  useEffect(() => {
    if (!detailOpen) return
    // um campo com autoFocus já pode ter recebido o foco
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus({ preventScroll: true })
    const [from, list] = [item.current, first.current]
    return () => {
      requestAnimationFrame(() => {
        if (!isOpen.current) return
        // o item pode ter sido excluído: nesse caso o foco fica na lista
        const target = from?.isConnected ? from : list
        if (target instanceof HTMLElement) target.focus()
      })
    }
  }, [detailOpen])

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && closeAll()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay duo-overlay" />
        <Dialog.Content
          className="duo"
          data-detail={detail ? '' : undefined}
          aria-describedby={undefined}
          onCloseAutoFocus={returnFocus}
          onEscapeKeyDown={(e) => {
            if (!detail) return
            e.preventDefault() // Esc fecha uma gaveta por vez
            closeDetail()
          }}
          style={{ '--keyboard': `${inset}px`, '--foot': foot(inset) } as CSSProperties}
        >
          <div ref={first} tabIndex={-1} className="duo-panel" inert={!!detail && !wide}>
            <div className="sheet-body" onFocus={showField}>
              <div className="panel-head">
                <Dialog.Title>{title}</Dialog.Title>
                <IconButton label="Fechar" onClick={closeAll}><X size={20} aria-hidden /></IconButton>
              </div>
              <div
                className="sheet-content"
                onClickCapture={(e) => {
                  if (!detail?.dirty) return
                  e.preventDefault()
                  e.stopPropagation()
                  setAsking('detail')
                }}
              >
                {render(children, closeAll)}
              </div>
            </div>
            {!detail && question}
          </div>
          <section ref={panel} className="duo-panel duo-detail" tabIndex={-1} aria-labelledby={detailTitle} inert={!detail}>
            {last && (
              <div key={last.id} className="sheet-body" onFocus={showField}>
                <div className="panel-head">
                  {!wide && <IconButton label="Voltar" className="duo-back" onClick={closeDetail}><ArrowLeft size={20} aria-hidden /></IconButton>}
                  <h2 id={detailTitle}>{last.title}</h2>
                  {wide && <IconButton label={`Fechar ${last.title}`} onClick={closeDetail}><X size={20} aria-hidden /></IconButton>}
                </div>
                <div className="sheet-content">{render(last.children, closeDetail)}</div>
              </div>
            )}
            {detail && question}
          </section>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
