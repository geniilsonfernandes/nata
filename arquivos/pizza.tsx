'use client'

import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import './tema'

export interface Slice {
  id: string
  label: string
  value: number
  /** o que tocar na fatia ou na linha abre */
  onClick?: () => void
}

interface Props {
  title: ReactNode
  slices: Slice[]
  /** como escrever os valores; por padrão, número em português */
  format?: (value: number) => string
}

/** fatias com cor própria; a quinta é sempre neutra */
const COLORED = 4
const color = (n: number) => (n < COLORED ? `var(--pie-${n + 1})` : 'var(--field-line)')

/** Setor de raio 50 que começa no topo; from e to vão de 0 a 1 */
const sector = (from: number, to: number) => {
  const point = (f: number) => {
    const a = f * 2 * Math.PI - Math.PI / 2
    // arredonda para o servidor e o navegador escreverem o mesmo número
    return `${(50 + 50 * Math.cos(a)).toFixed(3)} ${(50 + 50 * Math.sin(a)).toFixed(3)}`
  }
  return `M50 50 L${point(from)} A50 50 0 ${to - from > 0.5 ? 1 : 0} 1 ${point(to)}Z`
}

/** Divide um total em até cinco partes. A lista ao lado diz o mesmo em texto */
export function Pizza({ title, slices, format = (v) => v.toLocaleString('pt-BR') }: Props) {
  const titleId = useId()
  const [focused, setFocused] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false)

  const sorted = slices.filter((s) => s.value > 0).sort((a, b) => b.value - a.value)
  const rest = sorted.length > COLORED + 1 ? sorted.slice(COLORED) : []
  const shown: Slice[] = rest.length
    ? [
        ...sorted.slice(0, COLORED),
        { id: 'nata-outros', label: 'Outros', value: rest.reduce((t, s) => t + s.value, 0), onClick: () => setExpanded((e) => !e) },
      ]
    : sorted
  const total = shown.reduce((t, s) => t + s.value, 0)
  if (!total) return null
  const start = (n: number) => shown.slice(0, n).reduce((t, s) => t + s.value, 0) / total
  const active = shown.some((s) => s.id === focused) ? focused : null

  const row = (s: Slice, dot?: string, group = false) => {
    const p = (s.value / total) * 100
    const content = (
      <>
        <i aria-hidden style={{ background: dot }} />
        <span className="pie-label">
          <span>{s.label}</span>
          {group && <ChevronDown size={16} aria-hidden />}
        </span>
        <span className="pie-value">{format(s.value)}</span>
        <b>{p < 1 ? '<1%' : `${p.toFixed(0)}%`}</b>
      </>
    )
    return s.onClick ? (
      <button type="button" className="pie-row" onClick={s.onClick} aria-expanded={group ? expanded : undefined}>{content}</button>
    ) : (
      <div className="pie-row">{content}</div>
    )
  }

  return (
    <section className="card pie" aria-labelledby={titleId}>
      <div className="pie-head">
        <h3 id={titleId}>{title}</h3>
        <span className="pie-value">{format(total)}</span>
      </div>
      <div className="pie-body">
        <svg viewBox="-1 -1 102 102" aria-hidden>
          {shown.map((s, n) => {
            const common = {
              fill: color(n),
              onClick: s.onClick,
              onPointerEnter: () => setFocused(s.id),
              onPointerLeave: () => setFocused(null),
              style: { cursor: s.onClick && 'pointer', opacity: active && active !== s.id ? 0.35 : 1 },
            }
            return shown.length === 1
              ? <circle key={s.id} cx="50" cy="50" r="50" {...common} />
              : <path key={s.id} d={sector(start(n), start(n + 1))} {...common} />
          })}
        </svg>
        <ul>
          {shown.map((s, n) => {
            const group = rest.length > 0 && n === COLORED
            return (
              <li
                key={s.id}
                data-active={active === s.id || undefined}
                onPointerEnter={() => setFocused(s.id)}
                onPointerLeave={() => setFocused(null)}
                onFocus={() => setFocused(s.id)}
                onBlur={() => setFocused(null)}
              >
                {row(s, color(n), group)}
                {group && expanded && <ul>{rest.map((r) => <li key={r.id}>{row(r)}</li>)}</ul>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
