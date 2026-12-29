import { useState, type RefObject } from 'react'
import { Button, Field } from '../../arquivos/ui'

export function FormPlanta({ nome, setNome, campo, onSave, onCancel, rodape, focar = false }: {
  nome: string
  setNome: (v: string) => void
  campo: RefObject<HTMLInputElement | null>
  onSave: () => void
  onCancel: () => void
  rodape: string
  focar?: boolean
}) {
  const [tentou, setTentou] = useState(false)
  const erro = nome.trim() ? '' : 'Escreva um nome.'
  return (
    <form
      className="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        setTentou(true)
        if (erro) return campo.current?.focus()
        onSave()
      }}
    >
      <Field label="Nome" error={tentou ? erro : ''}>
        {(p) => <input {...p} ref={campo} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Jiboia" autoComplete="off" autoFocus={focar} />}
      </Field>
      <Field label="Cuidados" optional hint="Rega, sol e adubo.">{(p) => <textarea {...p} />}</Field>
      <div className={rodape}>
        <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" type="submit">Salvar</Button>
      </div>
    </form>
  )
}
