import { useEffect, useState } from 'react'
import css from '../../arquivos/nata.css?raw'
import { Button, Options } from '../../arquivos/ui'
import { Bloco } from './pecas'

/** Lê o valor direto do nata.css */
const valor = (nome: string) => css.match(new RegExp(`--${nome}: ([^;]+);`))?.[1] ?? ''

const TEMPOS = [
  ['t-press', 'Toque no botão'], ['t-exit', 'Menu e janela saindo'], ['t-fast', 'Cor, caixa, menu entrando'], ['t-base', 'Janela entrando'], ['t-progress', 'Barra de progresso'], ['t-sheet', 'Gaveta'],
]

const CURVAS = [
  ['ease-out', 'Entrar, sair, responder ao toque', valor('ease-out')], ['ease-move', 'Mudar de lugar na tela', valor('ease-move')], ['ease-sheet', 'Gaveta', valor('ease-sheet')],
  ['', 'Evite: ease-in começa devagar e parece atraso', 'ease-in'],
]

const RECEITAS = [
  ['Botão', 'Encolhe para 97% enquanto pressionado', '120 ms', '120 ms'],
  ['Passar o mouse', 'Só a cor muda', '160 ms', '160 ms'],
  ['Caixa de seleção', 'Cor, e a marca cresce de 80%', '160 ms', '160 ms'],
  ['Menu', 'Cresce de 96% a partir do botão que abriu', '160 ms', '120 ms'],
  ['Janela', 'Cresce de 96% a partir do centro', '200 ms', '120 ms'],
  ['Gaveta', 'Sobe da borda e segue o dedo', '500 ms', '500 ms'],
  ['Gaveta dupla', 'As duas andam juntas para o lado', '500 ms', '500 ms'],
  ['Seção que abre', 'Só a seta gira; o conteúdo aparece direto', '200 ms', '200 ms'],
  ['Progresso', 'O preenchimento desliza', '400 ms', '400 ms'],
  ['Carregando', 'Giro contínuo, só depois de 300 ms de espera', '800 ms por volta', 'Na hora'],
]

function Trilha({ nome, uso, detalhe, ida, transicao }: { nome: string; uso: string; detalhe: string; ida: boolean; transicao: string }) {
  return (
    <div className="trilha">
      <div className="entre"><strong>{uso}</strong><span className="apoio numero">{detalhe}</span></div>
      <div className="pista" aria-hidden><i style={{ transform: ida ? 'translateX(calc(100% - 24px))' : 'none', transition: `transform ${transicao}` }} /></div>
      {nome && <span className="apoio">--{nome}</span>}
    </div>
  )
}

function useMenosMovimento() {
  const [menos, setMenos] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const ver = () => setMenos(mq.matches)
    mq.addEventListener('change', ver)
    return () => mq.removeEventListener('change', ver)
  }, [])
  return menos
}

export function Movimento() {
  const [ritmo, setRitmo] = useState<'normal' | 'lento'>('normal')
  const [tempos, setTempos] = useState(false)
  const [curvas, setCurvas] = useState(false)
  const menos = useMenosMovimento()
  const vezes = ritmo === 'lento' ? 5 : 1
  return (
    <>
      <div className="grade">
        <Bloco titulo="Antes de animar">
          <ol className="passos">
            <li><strong>A pessoa vê isso dezenas de vezes por dia?</strong> Mude só a cor, ou nada.</li>
            <li><strong>O movimento explica algo?</strong> Um toque recebido, de onde a peça veio ou o que mudou. "Fica bonito" não basta.</li>
            <li><strong>Foi pelo teclado?</strong> Então não anima.</li>
          </ol>
        </Bloco>
        <Bloco titulo="Não animam">
          <ul className="pontos">
            <li>Troca de tela, de aba ou de mês</li>
            <li>Valores em dinheiro: o número muda na hora</li>
            <li>Busca e filtros enquanto a pessoa digita</li>
            <li>Listas ao abrir a tela: nada entra um por um</li>
          </ul>
        </Bloco>
      </div>

      <div className="ritmo">
        <Options label="Velocidade das demonstrações" options={[['normal', 'Velocidade real'], ['lento', '5× mais lento']]} value={ritmo} onChange={setRitmo} />
        {menos && <p className="apoio" role="note">Seu aparelho pede menos movimento, então as bolinhas trocam de lado sem deslizar.</p>}
      </div>
      <div className="grade">
        <Bloco
          titulo="Tempos"
          codigo={TEMPOS.map(([n]) => `--${n}: ${valor(n)};`).join('\n')}
        >
          {TEMPOS.map(([n, uso]) => <Trilha key={n} nome={n} uso={uso} detalhe={valor(n).replace('ms', ' ms')} ida={tempos} transicao={menos ? '0s' : `${parseInt(valor(n)) * vezes}ms ${n === 't-sheet' ? valor('ease-sheet') : valor('ease-out')}`} />)}
          <div className="linha"><Button onClick={() => setTempos(!tempos)}>Mover tempos</Button></div>
        </Bloco>
        <Bloco
          titulo="Curvas"
          codigo={CURVAS.slice(0, 3).map(([n, , v]) => `--${n}: ${v};`).join('\n')}
        >
          <p className="apoio">Todas com 400 ms, para comparar só o ritmo.</p>
          {CURVAS.map(([n, uso, v]) => <Trilha key={uso} nome={n} uso={uso} detalhe="" ida={curvas} transicao={menos ? '0s' : `${400 * vezes}ms ${v}`} />)}
          <div className="linha"><Button onClick={() => setCurvas(!curvas)}>Mover curvas</Button></div>
        </Bloco>
      </div>

      <div className="card bloco">
        <h3>O que cada peça faz</h3>
        <table className="receitas">
          <thead><tr><th>Peça</th><th>Movimento</th><th>Entrada</th><th>Saída</th></tr></thead>
          <tbody>
            {RECEITAS.map(([peca, mov, entra, sai]) => <tr key={peca}><th scope="row">{peca}</th><td>{mov}</td><td data-t="Entrada">{entra}</td><td data-t="Saída">{sai}</td></tr>)}
          </tbody>
        </table>
      </div>

      <div className="grade">
        <Bloco
          titulo="Como escrever"
          codigo={`.btn {
  transition: transform var(--t-press) var(--ease-out),
              background-color var(--t-fast) ease;
}
.btn:active:not(:disabled) { transform: scale(0.97); }

.modal[data-state="open"] {
  animation: nata-pop-in var(--t-base) var(--ease-out);
}
.modal[data-state="closed"] {
  animation: nata-pop-out var(--t-exit) var(--ease-out) forwards;
}`}
        >
          <ul className="pontos">
            <li>Anime só posição, tamanho visual e opacidade (<code>transform</code> e <code>opacity</code>), além de cores</li>
            <li>Nunca use <code>transition: all</code> nem comece do tamanho zero</li>
            <li>A saída é igual ou mais rápida que a entrada</li>
            <li>Deixe a janela montada enquanto fecha, ou a saída não aparece</li>
          </ul>
        </Bloco>
        <Bloco
          titulo="Menos movimento"
          codigo={`@media (prefers-reduced-motion: reduce) {
  .btn:active:not(:disabled) { transform: none; }
  .progress > i { transition: none; }
  .modal[data-state="open"] { animation: nata-fade-in 200ms ease; }
}`}
        >
          <p>Quem liga essa opção no aparelho continua vendo cor e opacidade, mas nada desliza nem muda de tamanho.</p>
          <p className="apoio">Os componentes da Nata já respeitam isso.</p>
        </Bloco>
      </div>
    </>
  )
}
