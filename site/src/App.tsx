import {
  ArrowLeft, Bell, Check, ChevronRight, CircleAlert, Download, Ellipsis, LoaderCircle, LogOut, Pencil, Plus, Search, Sprout, Star, Trash2, TriangleAlert, Upload, X,
} from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import css from '../../arquivos/nata.css?raw'
import { Gaveta } from '../../arquivos/gaveta'
import { Modal } from '../../arquivos/modal'
import { Pizza } from '../../arquivos/pizza'
import { Button, ErrorText, Field, focusOnOpen, IconButton, Options, Progress } from '../../arquivos/ui'
import { FormPlanta } from './FormPlanta'
import { Gavetas } from './Gavetas'
import { Movimento } from './Movimento'
import { Bloco, Codigo, comando, Copiar, Secao } from './pecas'

const SECOES = [
  ['sobre', 'Sobre'], ['instalar', 'Instalar'], ['exemplo', 'Exemplo'], ['cores', 'Cores'], ['fontes', 'Fontes'], ['cantos', 'Cantos'], ['botoes', 'Botões'], ['campos', 'Campos'],
  ['selecao', 'Seleção'], ['avisos', 'Avisos'], ['janelas', 'Janelas'], ['gavetas', 'Gavetas'], ['pizza', 'Pizza'], ['movimento', 'Movimento'], ['icones', 'Ícones'],
] as const

/** Os valores saem do próprio nata.css, então nunca ficam desatualizados aqui */
const CORES = [
  ['bg', 'Fundo da tela'], ['surface', 'Cartões'], ['raised', 'Janela e gaveta'], ['field', 'Dentro dos campos'], ['hover', 'Realce'], ['soft', 'Botão secundário'],
  ['text', 'Texto'], ['muted', 'Texto de apoio'], ['line', 'Divisões'], ['field-line', 'Borda de campo'], ['accent', 'Ação principal'], ['on-accent', 'Texto sobre a ação'],
  ['hl', 'Destaque'], ['hl-text', 'Texto em destaque'], ['danger', 'Erro'], ['warn', 'Aviso'],
].map(([nome, uso]) => {
  const [, claro = '', escuro = ''] = css.match(new RegExp(`--${nome}: light-dark\\((#\\w+), (#\\w+)\\)`)) ?? []
  return { nome, uso, claro, escuro }
})

const CANTOS = [['sm', 'Caixa de seleção'], ['md', 'Campos e blocos'], ['lg', 'Cartões e janelas'], ['xl', 'Topo da gaveta'], ['full', 'Botões e etiquetas']]

const ICONES = [
  [Plus, 'Adicionar'], [Pencil, 'Editar'], [Trash2, 'Excluir'], [X, 'Fechar'], [ArrowLeft, 'Voltar'], [ChevronRight, 'Abrir'], [Search, 'Buscar'], [Ellipsis, 'Mais opções'],
  [Download, 'Exportar'], [Upload, 'Importar'], [LogOut, 'Sair'], [Check, 'Concluído'], [Star, 'Favorito'], [Bell, 'Lembretes'], [CircleAlert, 'Erro'], [TriangleAlert, 'Aviso'],
] as const

type Tema = 'auto' | 'light' | 'dark'

function useTema() {
  const [tema, setTema] = useState<Tema>(() => {
    const c = document.documentElement.classList
    return c.contains('dark') ? 'dark' : c.contains('light') ? 'light' : 'auto'
  })
  const mudar = (t: Tema) => {
    setTema(t)
    document.documentElement.classList.remove('light', 'dark')
    if (t !== 'auto') document.documentElement.classList.add(t)
    try {
      if (t === 'auto') localStorage.removeItem('nata-tema')
      else localStorage.setItem('nata-tema', t)
    } catch { /* sem armazenamento, vale só para esta visita */ }
  }
  // a barra do navegador no celular acompanha o tema escolhido
  useEffect(() => {
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      const escuro = tema === 'auto' ? m.media.includes('dark') : tema === 'dark'
      m.content = escuro ? '#171513' : '#f8f7f2'
    })
  }, [tema])
  return [tema, mudar] as const
}

/** Seção que está no alto da tela */
function useSecaoAtual() {
  const [atual, setAtual] = useState<string>(SECOES[0][0])
  useEffect(() => {
    const ver = () => {
      const fim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passou = SECOES.filter(([id]) => document.getElementById(id)!.getBoundingClientRect().top < 160)
      setAtual((fim ? SECOES.at(-1)! : passou.at(-1) ?? SECOES[0])[0])
    }
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    window.addEventListener('resize', ver)
    return () => {
      window.removeEventListener('scroll', ver)
      window.removeEventListener('resize', ver)
    }
  }, [])
  return atual
}

/** Uma tela pequena montada só com as peças da Nata */
function Exemplo() {
  const [plantas, setPlantas] = useState([
    { nome: 'Samambaia da varanda dos fundos', onde: 'Varanda', feita: true },
    { nome: 'Costela-de-adão', onde: 'Sala', feita: true },
    { nome: 'Manjericão', onde: 'Cozinha', feita: false },
  ])
  const [aberta, setAberta] = useState(false)
  const [nome, setNome] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  const feitas = plantas.filter((p) => p.feita).length
  const fechar = () => { setAberta(false); setNome('') }
  return (
    <div className="exemplo">
      <p className="titulo-tela">Regas de hoje</p>
      <div className="card bloco">
        <div className="entre">
          <strong>Progresso</strong>
          <span className="apoio numero">{feitas} de {plantas.length} regadas</span>
        </div>
        <Progress value={(feitas / plantas.length) * 100} label="Regas de hoje" />
        <ul className="lista">
          {plantas.map((p, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" className="check" checked={p.feita} onChange={() => setPlantas(plantas.map((x, j) => (j === i ? { ...x, feita: !x.feita } : x)))} />
                <span><b>{p.nome}</b><span className="apoio">{p.onde}</span></span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <Button variant="primary" onClick={() => setAberta(true)}><Plus size={20} aria-hidden />Adicionar planta</Button>
      <Gaveta open={aberta} onClose={fechar} title="Adicionar planta" dirty={!!nome}>
        {(dismiss) => (
          <FormPlanta nome={nome} setNome={setNome} campo={campo} onCancel={dismiss} rodape="sheet-foot" onSave={() => { setPlantas([...plantas, { nome: nome.trim(), onde: 'Nova', feita: false }]); fechar() }} />
        )}
      </Gaveta>
    </div>
  )
}

function Campos() {
  const [email, setEmail] = useState('')
  const [tentou, setTentou] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const campo = useRef<HTMLInputElement>(null)
  const erro = /^\S+@\S+\.\S+$/.test(email) ? '' : 'Escreva um e-mail como nome@site.com.'
  return (
    <div className="grade">
      <Bloco
        titulo="Formulário"
        codigo={`<Field label="E-mail" error={tentou ? erro : ''}>
  {(p) => <input {...p} type="email" value={email} onChange={...} />}
</Field>
<Field label="Recado" optional hint="Até 200 letras.">
  {(p) => <textarea {...p} maxLength={200} />}
</Field>
<Button variant="primary" type="submit">Enviar</Button>`}
      >
        <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); setTentou(true); setEnviado(!erro); if (erro) campo.current?.focus() }}>
          <Field label="E-mail" error={tentou ? erro : ''}>
            {(p) => <input {...p} ref={campo} type="email" value={email} onChange={(e) => { setEmail(e.target.value); setEnviado(false) }} placeholder="Ex.: nome@site.com" autoComplete="off" />}
          </Field>
          <Field label="Recado" optional hint="Até 200 letras.">{(p) => <textarea {...p} maxLength={200} />}</Field>
          <div className="linha">
            <Button variant="primary" type="submit">Enviar</Button>
            <span className="apoio" role="status">{enviado ? 'Tudo certo. É só um teste, nada foi enviado.' : 'Tente enviar vazio.'}</span>
          </div>
        </form>
      </Bloco>
      <Bloco
        titulo="Estados"
        codigo={`<Field label="Nome" error="Escreva um nome.">{(p) => <input {...p} />}</Field>
<input className="input input-search" aria-label="Buscar" />`}
      >
        <div className="form">
          <Field label="Preenchido">{(p) => <input {...p} defaultValue="Costela-de-adão" />}</Field>
          <Field label="Com erro" error="Escreva um nome.">{(p) => <input {...p} placeholder="Ex.: Jiboia" />}</Field>
          <Field label="Busca">{(p) => <input {...p} type="search" className="input input-search" placeholder="Buscar planta" />}</Field>
        </div>
      </Bloco>
    </div>
  )
}

function Selecao() {
  const [periodo, setPeriodo] = useState<'dia' | 'semana' | 'mes'>('semana')
  const [marcas, setMarcas] = useState([true, false])
  const [p, setP] = useState(60)
  return (
    <div className="grade">
      <Bloco
        titulo="Opções lado a lado"
        codigo={`<Options
  label="Período"
  options={[['dia', 'Dia'], ['semana', 'Semana'], ['mes', 'Mês']]}
  value={periodo}
  onChange={setPeriodo}
/>`}
      >
        <Options label="Período" options={[['dia', 'Dia'], ['semana', 'Semana'], ['mes', 'Mês']]} value={periodo} onChange={setPeriodo} />
        <p className="apoio">De duas a quatro opções curtas.</p>
      </Bloco>
      <Bloco titulo="Caixa de seleção" codigo={`<input type="checkbox" className="check" checked={feito} onChange={...} />`}>
        <ul className="lista">
          {['Regar pela manhã', 'Adubar no domingo'].map((t, i) => (
            <li key={t}><label><input type="checkbox" className="check" checked={marcas[i]} onChange={() => setMarcas(marcas.map((m, j) => (j === i ? !m : m)))} />{t}</label></li>
          ))}
        </ul>
      </Bloco>
      <Bloco titulo="Progresso" codigo={`<Progress value={60} label="Regas da semana" />`}>
        <div className="entre"><strong>Regas da semana</strong><span className="apoio numero">{p}%</span></div>
        <Progress value={p} label="Regas da semana" />
        <div className="linha">
          <Button onClick={() => setP(Math.max(0, p - 20))}>Menos</Button>
          <Button onClick={() => setP(Math.min(100, p + 20))}>Mais</Button>
        </div>
      </Bloco>
      <Bloco
        titulo="Etiqueta e contador"
        codigo={`<span className="tag" style={{ color: 'var(--hl-text)' }}>Novo</span>
<span className="badge">3</span>`}
      >
        <div className="linha">
          <span className="tag" style={{ color: 'var(--hl-text)' }}>Novo</span>
          <span className="tag" style={{ color: 'var(--muted)' }}>Varanda</span>
          <span className="tag" style={{ color: 'var(--danger)' }}>Atrasada</span>
          <span className="tag" style={{ color: 'var(--warn)' }}>Hoje</span>
          <span className="badge" aria-label="3 novidades">3</span>
        </div>
        <p className="apoio">A cor do texto, bem clara, vira o fundo da etiqueta.</p>
      </Bloco>
    </div>
  )
}

function Janelas() {
  const [aberta, setAberta] = useState<'janela' | 'excluir' | null>(null)
  const [nome, setNome] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  const fechar = () => { setAberta(null); setNome('') }
  return (
    <div className="grade">
      <Bloco
        titulo="Janela"
        codigo={`<Modal open={aberta} onClose={fechar} title="Nova planta" dirty={!!nome}>
  {(dismiss) => (
    <form className="form">
      ...
      <div className="actions">
        <Button variant="ghost" onClick={dismiss}>Cancelar</Button>
        <Button variant="primary" type="submit">Salvar</Button>
      </div>
    </form>
  )}
</Modal>`}
      >
        <p className="apoio">Para o computador. Escreva algo e feche: ela pergunta antes de descartar.</p>
        <div className="linha"><Button onClick={() => setAberta('janela')}>Abrir janela</Button></div>
      </Bloco>
      <Bloco
        titulo="Confirmação"
        codigo={`<Modal open={aberta} onClose={fechar} title="Excluir Manjericão?" description="...">
  <div className="actions">
    <Button variant="ghost" onClick={fechar}>Cancelar</Button>
    <Button variant="danger" onClick={excluir}>Excluir</Button>
  </div>
</Modal>`}
      >
        <p className="apoio">Só para o que não dá para desfazer. O título diz o que vai acontecer.</p>
        <div className="linha"><Button onClick={() => setAberta('excluir')}>Abrir confirmação</Button></div>
      </Bloco>
      <Modal open={aberta === 'janela'} onClose={fechar} title="Nova planta" dirty={!!nome}>
        {(dismiss) => <FormPlanta nome={nome} setNome={setNome} campo={campo} onSave={fechar} onCancel={dismiss} rodape="actions" focar={focusOnOpen()} />}
      </Modal>
      <Modal open={aberta === 'excluir'} onClose={fechar} title="Excluir Manjericão?" description="As regas e as notas dela também serão apagadas.">
        <div className="actions">
          <Button variant="ghost" onClick={fechar}>Cancelar</Button>
          <Button variant="danger" onClick={fechar}><Trash2 size={20} aria-hidden />Excluir</Button>
        </div>
      </Modal>
    </div>
  )
}

const GASTOS = [
  { id: 'terra', label: 'Terra e adubo', value: 92 }, { id: 'vasos', label: 'Vasos', value: 78 }, { id: 'mudas', label: 'Mudas', value: 64 }, { id: 'agua', label: 'Água', value: 41 },
  { id: 'luz', label: 'Luz de cultivo', value: 23 }, { id: 'luvas', label: 'Luvas', value: 14 }, { id: 'etiquetas', label: 'Etiquetas', value: 2 },
]

function Graficos() {
  const [aberto, setAberto] = useState('')
  return (
    <div className="grade">
      <div>
        <Pizza title="Gastos com plantas" format={(v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} slices={GASTOS.map((g) => ({ ...g, onClick: () => setAberto(g.label) }))} />
      </div>
      <Bloco
        titulo="Como usar"
        codigo={`<Pizza
  title="Gastos com plantas"
  format={brl}
  slices={gastos.map((g) => ({
    id: g.id,
    label: g.nome,
    value: g.valor,
    onClick: () => abrir(g),
  }))}
/>`}
      >
        <ul className="pontos">
          <li>Até cinco fatias. O que passa disso vira “Outros”, que abre com um toque.</li>
          <li>Só para partes de um mesmo total. Para comparar meses, use barras.</li>
          <li>Tocar na fatia ou na linha abre o item, se você passar <code>onClick</code>.</li>
        </ul>
        <p className="apoio" role="status">{aberto ? `Você tocou em ${aberto}.` : 'Toque em uma fatia.'}</p>
      </Bloco>
    </div>
  )
}

export function App() {
  const [tema, setTema] = useTema()
  const atual = useSecaoAtual()
  const [fav, setFav] = useState(true)
  const [aviso, setAviso] = useState('')
  const relogio = useRef(0)
  const indice = useRef<HTMLElement>(null)

  // no celular o índice rola de lado: mantém o item atual à vista
  useEffect(() => {
    const nav = indice.current, a = nav?.querySelector<HTMLElement>('[aria-current]')
    if (nav && a && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 16 })
  }, [atual])

  const copiar = async (texto: string, ok: string) => {
    const deu = await navigator.clipboard.writeText(texto).then(() => true, () => false)
    setAviso(deu ? ok : 'Não deu para copiar')
    clearTimeout(relogio.current)
    relogio.current = window.setTimeout(() => setAviso(''), 2000)
  }

  return (
    <Copiar value={copiar}>
      <header className="topo">
        <h1 className="marca"><img src="/favicon.svg" alt="" />Nata</h1>
        <Options label="Tema" options={[['auto', 'Aparelho'], ['light', 'Claro'], ['dark', 'Escuro']]} value={tema} onChange={setTema} />
      </header>
      <div className="corpo">
        <nav ref={indice} className="indice" aria-label="Seções">
          {SECOES.map(([id, t]) => <a key={id} href={`#${id}`} aria-current={atual === id ? 'true' : undefined}>{t}</a>)}
        </nav>
        <main className="secoes">
          <section id="sobre" className="sobre" aria-labelledby="sobre-t">
            <h2 id="sobre-t">Uma identidade só para todos os meus apps</h2>
            <p>A Nata é um design system: um conjunto de cores, fontes, componentes e regras que deixa meus aplicativos com a mesma cara e o mesmo jeito de usar.</p>
            <p>Ela é calma de propósito. O fundo é creme, a ação principal é preta, os títulos têm serifa e o laranja aparece pouco, só para mostrar progresso e novidade. O nome vem daí: nata é o creme do leite e também a melhor parte das coisas.</p>
            <p>Já uso a Nata no meu app de finanças e no que organiza minhas inscrições do YouTube. Tudo nesta página funciona: toque, escreva e troque o tema.</p>
            <div className="autor">
              <img src="/genilson.webp" width={72} height={72} alt="Foto de Genilson Fernandes" />
              <div><span className="apoio">Criado por</span><strong>Genilson Fernandes</strong><span className="apoio">Desenvolvedor full stack</span></div>
            </div>
          </section>

          <Secao id="instalar" titulo="Instalar" texto="Há três jeitos, e eles funcionam juntos: o modelo é um app pronto para começar, o comando traz as peças, e a skill ensina o Claude Code a montar telas com elas.">
            <div className="card bloco">
              <h3>Do zero, com o modelo</h3>
              <ol className="instalar">
                <li>
                  <h4>1. Crie o app</h4>
                  <p>Um app em Vite com menu, temas, ícone e uma tela de exemplo. Troque <code>meu-app</code> pelo nome da pasta.</p>
                  <Codigo nome="comando de criar o app" texto="npx degit geniilsonfernandes/nata-modelo meu-app" />
                </li>
                <li>
                  <h4>2. Abra</h4>
                  <p>Entre na pasta, rode <code>npm install</code> e <code>npm run dev</code>. O <a href="https://github.com/geniilsonfernandes/nata-modelo#readme">passo a passo</a> mostra como trocar nome, ícone e telas.</p>
                </li>
              </ol>
            </div>
            <div className="card bloco">
              <h3>Em um projeto já criado, com um comando</h3>
              <ol className="instalar">
                <li>
                  <h4>1. Prepare o app</h4>
                  <p>Precisa de React 19, TypeScript e Tailwind 4. No Next.js já vem pronto. No Vite, siga a <a href="https://ui.shadcn.com/docs/installation/vite">preparação do shadcn</a> até antes do <code>init</code>.</p>
                </li>
                <li>
                  <h4>2. Instale a base</h4>
                  <p>Traz fontes, cores, botões e campos. Não use se o projeto já tem as cores do shadcn: elas têm nomes iguais aos da Nata.</p>
                  <Codigo nome="comando de instalar a base" texto={comando('nata', 'init')} />
                </li>
                <li>
                  <h4>3. Adicione o que precisar</h4>
                  <p>Janela, gavetas e pizza têm o comando na própria seção. O código fica no seu projeto, em <code>components/nata</code>.</p>
                  <Codigo nome="exemplo de comando" texto={comando('gaveta')} />
                </li>
                <li>
                  <h4>4. Atualize quando quiser</h4>
                  <p>Rode o comando da peça com <code>--diff</code> para ver o que mudou e com <code>--overwrite</code> para trocar. Trocar apaga o que você mudou no arquivo.</p>
                </li>
              </ol>
            </div>
            <div className="card bloco">
              <h3>Com o Claude Code, pela skill</h3>
              <ol className="instalar">
                <li>
                  <h4>1. Instale</h4>
                  <p>Cole no terminal. Precisa ter o Git e o Claude Code. No Windows, use o PowerShell.</p>
                  <Codigo nome="comando de instalar a skill" texto={'git clone https://github.com/geniilsonfernandes/nata.git "$HOME/.claude/skills/nata"'} />
                </li>
                <li>
                  <h4>2. Use</h4>
                  <p>Abra seu projeto numa conversa nova do Claude Code e peça com suas palavras, ou digite <code>/nata</code>.</p>
                  <Codigo nome="pedido de exemplo" texto="Aplica a Nata neste app" />
                </li>
                <li>
                  <h4>3. Atualize</h4>
                  <p>Traz a versão mais nova da skill. Os apps que já usam a Nata não mudam sozinhos.</p>
                  <Codigo nome="comando de atualizar a skill" texto={'git -C "$HOME/.claude/skills/nata" pull'} />
                </li>
              </ol>
            </div>
          </Secao>

          <Secao id="exemplo" titulo="Tudo junto" texto="Uma tela pequena, com um só botão preto e o laranja mostrando o progresso.">
            <Exemplo />
          </Secao>

          <Secao id="cores" titulo="Cores" texto="À esquerda, o valor no tema claro; à direita, no escuro. Toque para copiar o nome.">
            <div className="cores">
              {CORES.map((c) => (
                <button key={c.nome} type="button" className="card cor" onClick={() => copiar(`var(--${c.nome})`, `var(--${c.nome}) copiado`)}>
                  <i aria-hidden><span style={{ background: c.claro }} /><span style={{ background: c.escuro }} /></i>
                  <span><b>{c.uso}</b><span className="apoio">--{c.nome}</span><span className="apoio numero">{c.claro} · {c.escuro}</span></span>
                </button>
              ))}
            </div>
          </Secao>

          <Secao id="fontes" titulo="Fontes" texto="Fraunces só nos títulos. Figtree em todo o resto.">
            <div className="card bloco">
              <div>
                {([
                  ['Título da tela', 'Fraunces, 28 px', { font: '500 28px/1.25 var(--font-title)', letterSpacing: '-0.01em' }],
                  ['Título de seção', 'Fraunces, 18 px', { font: '500 18px/1.25 var(--font-title)' }],
                  ['R$ 1.284,50', 'Valor em destaque: Figtree, 38 px', { fontSize: 38, fontWeight: 700, lineHeight: 1.2 }],
                  ['Botões e itens importantes', 'Figtree, 15 px, mais forte', { fontWeight: 600 }],
                  ['Texto comum, para ler com calma.', 'Figtree, 15 px', {}],
                ] as [string, string, CSSProperties][]).map(([t, d, s]) => (
                  <div key={d} className="amostra"><span style={s}>{t}</span><span className="apoio">{d}</span></div>
                ))}
              </div>
            </div>
          </Secao>

          <Secao id="cantos" titulo="Cantos" texto="Quanto maior a peça, mais redondo o canto. Botões são sempre pílula.">
            <div className="card bloco cantos">
              {CANTOS.map(([n, uso]) => <div key={n}><i style={{ borderRadius: `var(--r-${n})` }} /><strong>{uso}</strong><div className="apoio">--r-{n}</div></div>)}
            </div>
          </Secao>

          <Secao id="botoes" titulo="Botões" texto="Um botão preto por tela. Os outros apoiam.">
            <div className="grade">
              <Bloco
                titulo="Tipos"
                codigo={`<Button variant="primary">Salvar</Button>
<Button>Secundário</Button>
<Button variant="outline">Contorno</Button>
<Button variant="ghost">Discreto</Button>
<Button variant="danger">Excluir</Button>`}
              >
                <div className="linha">
                  <Button variant="primary">Principal</Button><Button>Secundário</Button><Button variant="outline">Contorno</Button><Button variant="ghost">Discreto</Button><Button variant="danger">Excluir</Button>
                </div>
              </Bloco>
              <Bloco
                titulo="Com ícone"
                codigo={`<Button><Plus size={20} aria-hidden />Adicionar</Button>
<IconButton label="Editar"><Pencil size={20} aria-hidden /></IconButton>`}
              >
                <div className="linha">
                  <Button><Plus size={20} aria-hidden />Adicionar</Button>
                  <IconButton label="Editar"><Pencil size={20} aria-hidden /></IconButton>
                  <IconButton label="Favorito" aria-pressed={fav} onClick={() => setFav(!fav)} style={fav ? { color: 'var(--warn)' } : undefined}><Star size={20} fill={fav ? 'currentColor' : 'none'} aria-hidden /></IconButton>
                  <IconButton label="Mais opções"><Ellipsis size={20} aria-hidden /></IconButton>
                </div>
              </Bloco>
              <Bloco
                titulo="Esperando"
                codigo={`<Button disabled>
  <LoaderCircle size={20} className="spin" aria-hidden />Salvando…
</Button>`}
              >
                <div className="linha"><Button disabled><LoaderCircle size={20} className="spin" aria-hidden />Salvando…</Button></div>
                <p className="apoio">Só enquanto algo está sendo salvo. Se falta preencher um campo, o botão continua ativo e mostra o erro.</p>
              </Bloco>
            </div>
          </Secao>

          <Secao id="campos" titulo="Campos" texto="Rótulo em cima, ajuda ou erro embaixo. O erro só aparece depois de tentar enviar.">
            <Campos />
          </Secao>

          <Secao id="selecao" titulo="Seleção e progresso" texto="O preto mostra o que foi escolhido. O laranja mostra quanto já andou.">
            <Selecao />
          </Secao>

          <Secao id="avisos" titulo="Avisos e tela vazia" texto="Diga o que aconteceu e o que fazer. A cor nunca fala sozinha.">
            <div className="grade">
              <Bloco titulo="Erro e atenção" codigo={`<ErrorText>Não deu para salvar. Tente de novo.</ErrorText>`}>
                <ErrorText>Não deu para salvar. Tente de novo.</ErrorText>
                <p className="error" style={{ color: 'var(--warn)' }}><TriangleAlert size={16} aria-hidden />A rega do Manjericão está atrasada.</p>
              </Bloco>
              <Bloco titulo="Tela vazia">
                <div className="vazio">
                  <Sprout size={32} strokeWidth={1.5} aria-hidden />
                  <strong>Nenhuma planta ainda</strong>
                  <p>Adicione a primeira para lembrar das regas.</p>
                  <Button><Plus size={20} aria-hidden />Adicionar</Button>
                </div>
              </Bloco>
            </div>
          </Secao>

          <Secao id="janelas" peca="modal" titulo="Janelas" texto="Entram rápido, saem mais rápido ainda e nunca jogam fora o que foi escrito sem perguntar.">
            <Janelas />
          </Secao>

          <Secao id="gavetas" peca="gaveta-dupla" titulo="Gavetas" texto="Cinco jeitos de abrir algo sem sair da tela. Todas fecham com Esc, no X ou tocando fora. O comando traz todas.">
            <Gavetas />
          </Secao>

          <Secao id="pizza" peca="pizza" titulo="Pizza" texto="Mostra para onde vai um total. A lista diz o mesmo em texto, então a cor nunca fala sozinha.">
            <Graficos />
          </Secao>

          <Secao id="movimento" titulo="Movimento" texto="Rápido, discreto e sem quicar. Se não confirma um toque nem mostra de onde algo veio, não anima.">
            <Movimento />
          </Secao>

          <Secao id="icones" titulo="Ícones" texto="Todos do Lucide, com um significado para cada um. Tamanhos de 16, 20, 24 e 32 px.">
            <div className="card bloco">
              <ul className="icones">
                {ICONES.map(([I, t]) => <li key={t}><span className="disco"><I size={20} aria-hidden /></span>{t}</li>)}
              </ul>
            </div>
          </Secao>

          <p className="pe">Esta página usa os mesmos arquivos que a Nata copia para os apps. O <a href="https://github.com/geniilsonfernandes/nata">código está no GitHub</a>, com licença MIT.</p>
        </main>
      </div>
      <div className="copiado" role="status">{aviso}</div>
    </Copiar>
  )
}
