import { ChevronRight, Droplets, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { Gaveta } from '../../arquivos/gaveta'
import { GavetaDupla } from '../../arquivos/gaveta-dupla'
import { Button, Field, Options } from '../../arquivos/ui'
import { FormPlanta } from './FormPlanta'
import { Bloco } from './pecas'

const PLANTAS = [
  { id: 'samambaia', nome: 'Samambaia da varanda dos fundos', onde: 'Varanda', nota: 'Gosta de sombra e terra úmida.' },
  { id: 'costela', nome: 'Costela-de-adão', onde: 'Sala', nota: 'Girar o vaso uma vez por mês.' },
  { id: 'manjericao', nome: 'Manjericão', onde: 'Cozinha', nota: '' },
  { id: 'jiboia', nome: 'Jiboia', onde: 'Quarto', nota: 'Podar quando passar da estante.' },
]
const LUGARES = ['Varanda', 'Sala', 'Cozinha', 'Quarto']

function Baixo() {
  const [aberta, setAberta] = useState(false)
  const [nome, setNome] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  const fechar = () => { setAberta(false); setNome('') }
  return (
    <Bloco
      titulo="De baixo"
      codigo={`<Gaveta open={aberta} onClose={fechar} title="Nova planta" dirty={!!nome}>
  {(dismiss) => (
    <form className="form">
      ...
      <div className="sheet-foot">
        <Button variant="ghost" onClick={dismiss}>Cancelar</Button>
        <Button variant="primary" type="submit">Salvar</Button>
      </div>
    </form>
  )}
</Gaveta>`}
    >
      <p className="apoio">A padrão do celular. Dá para arrastar para baixo, e os botões ficam sempre à vista.</p>
      <div className="linha"><Button onClick={() => setAberta(true)}>Abrir de baixo</Button></div>
      <Gaveta open={aberta} onClose={fechar} title="Nova planta" dirty={!!nome}>
        {(dismiss) => <FormPlanta nome={nome} setNome={setNome} campo={campo} onSave={fechar} onCancel={dismiss} rodape="sheet-foot" />}
      </Gaveta>
    </Bloco>
  )
}

function Lateral() {
  const [aberta, setAberta] = useState(false)
  const [lado, setLado] = useState<'right' | 'left'>('right')
  const [lugares, setLugares] = useState(['Sala'])
  return (
    <Bloco
      titulo="Lateral"
      codigo={`<Gaveta side="right" open={aberta} onClose={fechar} title="Filtros">
  ...
</Gaveta>`}
    >
      <p className="apoio">Para filtros e detalhes no computador. Arraste para o lado para fechar.</p>
      <Options label="Lado da gaveta" options={[['left', 'Esquerda'], ['right', 'Direita']]} value={lado} onChange={setLado} />
      <div className="linha"><Button onClick={() => setAberta(true)}>Abrir lateral</Button></div>
      <Gaveta side={lado} open={aberta} onClose={() => setAberta(false)} title="Filtros">
        <div className="form">
          <ul className="lista">
            {LUGARES.map((l) => (
              <li key={l}><label><input type="checkbox" className="check" checked={lugares.includes(l)} onChange={() => setLugares(lugares.includes(l) ? lugares.filter((x) => x !== l) : [...lugares, l])} />{l}</label></li>
            ))}
          </ul>
          <div className="sheet-foot">
            <Button variant="ghost" onClick={() => setLugares([])}>Limpar</Button>
            <Button variant="primary" onClick={() => setAberta(false)}>Ver plantas</Button>
          </div>
        </div>
      </Gaveta>
    </Bloco>
  )
}

function Dupla() {
  const [aberta, setAberta] = useState(false)
  const [notas, setNotas] = useState(() => Object.fromEntries(PLANTAS.map((p) => [p.id, p.nota])))
  const [id, setId] = useState<string | null>(null)
  const [texto, setTexto] = useState('')
  const planta = PLANTAS.find((p) => p.id === id)
  const abrir = (novo: string) => { setId(novo); setTexto(notas[novo]) }
  return (
    <Bloco
      titulo="Dupla, lado a lado"
      codigo={`<GavetaDupla
  open={aberta}
  onClose={() => { setAberta(false); setPlanta(null) }}
  title="Plantas"
  detail={planta && {
    id: planta.id,
    title: planta.nome,
    dirty: mudou,
    onClose: () => setPlanta(null),
    children: <Detalhe planta={planta} />,
  }}
>
  {plantas.map((p) => (
    <button key={p.id} className="row" aria-current={p.id === planta?.id} onClick={() => setPlanta(p)}>
      <span>{p.nome}</span><ChevronRight size={20} aria-hidden />
    </button>
  ))}
</GavetaDupla>`}
    >
      <p className="apoio">A segunda abre ao lado e a primeira continua funcionando: toque em outro item para trocar. No celular, a segunda cobre a primeira.</p>
      <div className="linha"><Button onClick={() => setAberta(true)}>Abrir dupla</Button></div>
      <GavetaDupla
        open={aberta}
        onClose={() => { setAberta(false); setId(null) }}
        title="Plantas"
        detail={planta ? {
          id: planta.id,
          title: planta.nome,
          dirty: texto !== notas[planta.id],
          onClose: () => setId(null),
          children: (dismiss) => (
            <form className="form" onSubmit={(e) => { e.preventDefault(); setNotas({ ...notas, [planta.id]: texto }); setId(null) }}>
              <span className="tag" style={{ color: 'var(--muted)' }}>{planta.onde}</span>
              <Field label="Notas" optional hint="Mude o texto e toque em outra planta: ela pergunta antes.">
                {(p) => <textarea {...p} value={texto} onChange={(e) => setTexto(e.target.value)} />}
              </Field>
              <div className="sheet-foot">
                <Button variant="ghost" onClick={dismiss}>Cancelar</Button>
                <Button variant="primary" type="submit">Salvar notas</Button>
              </div>
            </form>
          ),
        } : null}
      >
        <ul className="itens">
          {PLANTAS.map((p) => (
            <li key={p.id}>
              <button type="button" className="row" aria-current={p.id === id} onClick={() => abrir(p.id)}>
                <span className="duas"><b>{p.nome}</b><span className="apoio">{p.onde}</span></span>
                <ChevronRight size={20} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </GavetaDupla>
    </Bloco>
  )
}

function Empilhada() {
  const [aberta, setAberta] = useState(false)
  const [escolhendo, setEscolhendo] = useState(false)
  const [lugar, setLugar] = useState('Sala')
  return (
    <Bloco
      titulo="Empilhada"
      codigo={`<Gaveta open={aberta} onClose={fechar} title="Mudar de lugar">
  <Button onClick={() => setEscolhendo(true)}>{lugar}</Button>

  <Gaveta open={escolhendo} onClose={() => setEscolhendo(false)} title="Escolher lugar">
    ...
  </Gaveta>
</Gaveta>`}
    >
      <p className="apoio">Uma escolha rápida no meio de outra tarefa. A de baixo recua e espera. No máximo duas.</p>
      <div className="linha"><Button onClick={() => setAberta(true)}>Abrir empilhada</Button></div>
      <Gaveta open={aberta} onClose={() => setAberta(false)} title="Mudar de lugar" description="Para onde vai a Costela-de-adão?">
        <div className="form">
          <button type="button" className="row" onClick={() => setEscolhendo(true)}>
            <span className="duas"><span className="apoio">Lugar</span><b>{lugar}</b></span><MapPin size={20} aria-hidden />
          </button>
          <Field label="Motivo" optional hint="As regas e as notas vão junto com a planta.">{(p) => <textarea {...p} rows={6} style={{ minHeight: 168 }} />}</Field>
          <div className="sheet-foot"><Button variant="primary" onClick={() => setAberta(false)}>Mudar para {lugar}</Button></div>
        </div>
        <Gaveta open={escolhendo} onClose={() => setEscolhendo(false)} title="Escolher lugar">
          <ul className="itens">
            {LUGARES.map((l) => <li key={l}><button type="button" className="row" aria-pressed={l === lugar} onClick={() => { setLugar(l); setEscolhendo(false) }}><b>{l}</b></button></li>)}
          </ul>
        </Gaveta>
      </Gaveta>
    </Bloco>
  )
}

function Flutuante() {
  const [aberta, setAberta] = useState(false)
  return (
    <Bloco
      titulo="Flutuante"
      codigo={`<Gaveta floating open={aberta} onClose={fechar} title="Hora de regar">
  ...
</Gaveta>`}
    >
      <p className="apoio">Solta das bordas, para um recado ou uma pergunta curta. Também funciona de lado.</p>
      <div className="linha"><Button onClick={() => setAberta(true)}>Abrir flutuante</Button></div>
      <Gaveta floating open={aberta} onClose={() => setAberta(false)} title="Hora de regar" description="O Manjericão está sem água desde ontem.">
        <div className="sheet-foot">
          <Button variant="ghost" onClick={() => setAberta(false)}>Depois</Button>
          <Button variant="primary" onClick={() => setAberta(false)}><Droplets size={20} aria-hidden />Já reguei</Button>
        </div>
      </Gaveta>
    </Bloco>
  )
}

export function Gavetas() {
  return (
    <>
      <div className="grade"><Dupla /><Lateral /><Baixo /><Empilhada /><Flutuante /></div>
      <div className="card bloco">
        <h3>Qual usar</h3>
        <dl className="qual">
          {[
            ['Formulário no celular', 'De baixo'], ['Filtros ou detalhe de um item', 'Lateral'], ['Percorrer uma lista vendo cada item', 'Dupla'],
            ['Escolher algo no meio de um formulário', 'Empilhada'], ['Recado ou pergunta curta', 'Flutuante'], ['Algo que não dá para desfazer', 'Janela de confirmação'],
          ].map(([caso, qual]) => <div key={caso}><dt>{caso}</dt><dd>{qual}</dd></div>)}
        </dl>
      </div>
    </>
  )
}
