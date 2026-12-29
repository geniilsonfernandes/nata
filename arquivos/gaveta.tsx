import { X } from 'lucide-react'
import { useEffect, useState, type CSSProperties, type FocusEvent, type ReactNode } from 'react'
import { Drawer } from 'vaul'
import { Discard, IconButton } from './ui'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  /** há algo digitado e não salvo: pergunta antes de fechar */
  dirty?: boolean
  /** ponha os botões num <div className="sheet-foot"> no fim; recebe dismiss, para o Cancelar também perguntar */
  children: ReactNode | ((dismiss: () => void) => ReactNode)
}

/** Parte da tela acima do teclado. inset = quanto o teclado cobre embaixo */
function useVisibleArea(active: boolean) {
  const [area, setArea] = useState(() => ({ height: window.innerHeight, inset: 0 }))
  useEffect(() => {
    const vv = window.visualViewport
    if (!active || !vv) return
    const update = () => setArea({ height: vv.height, inset: Math.max(0, window.innerHeight - vv.height - vv.offsetTop) })
    update()
    vv.addEventListener('resize', update)
    vv.addEventListener('scroll', update)
    return () => {
      vv.removeEventListener('resize', update)
      vv.removeEventListener('scroll', update)
    }
  }, [active])
  return area
}

/** Centraliza o campo em foco. Repete depois que o teclado termina de abrir */
const showField = (e: FocusEvent<HTMLElement>) => {
  const el = e.target
  const text = el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && !['checkbox', 'radio', 'range'].includes(el.type))
  if (!text) return
  const center = () => document.activeElement === el && el.scrollIntoView({ block: 'center' })
  setTimeout(center, 50)
  setTimeout(center, 400)
}

export function Gaveta({ open, onClose, title, description, dirty = false, children }: Props) {
  const { height, inset } = useVisibleArea(open)
  const [asking, setAsking] = useState(false)
  if (asking && !(open && dirty)) setAsking(false)
  const dismiss = () => (dirty ? setAsking(true) : onClose())
  // com algo digitado o Vaul não fecha sozinho; tocar fora e Esc passam a perguntar
  const ask = (e: Event) => {
    if (!dirty) return
    e.preventDefault()
    setAsking(true)
  }
  return (
    <Drawer.Root open={open} onOpenChange={(o) => !o && onClose()} dismissible={!dirty} repositionInputs={false}>
      <Drawer.Portal>
        <Drawer.Overlay className="overlay" />
        <Drawer.Content className="sheet" onPointerDownOutside={ask} onEscapeKeyDown={ask} style={{ bottom: inset, maxHeight: Math.round(height * 0.92) }}>
          <div className="sheet-handle" />
          <div className="sheet-body" onFocus={showField} style={{ '--foot': inset > 0 ? '16px' : 'max(24px, env(safe-area-inset-bottom))' } as CSSProperties}>
            <div className="panel-head">
              <Drawer.Title>{title}</Drawer.Title>
              <IconButton label="Fechar" onClick={dismiss}><X size={20} aria-hidden /></IconButton>
            </div>
            <Drawer.Description className={description ? 'panel-text' : 'sr-only'}>{description ?? title}</Drawer.Description>
            <div className="sheet-content">{typeof children === 'function' ? children(dismiss) : children}</div>
          </div>
          {asking && <Discard onDiscard={onClose} onKeep={() => setAsking(false)} />}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
