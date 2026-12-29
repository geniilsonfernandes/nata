# Movimento

Regras de animação dos apps com a Nata. Valem para quem for escrever o código, pessoa ou agente.
Os exemplos interativos ficam na seção "Movimento" de `../exemplo.html`. As cores e os cantos citados aqui estão em `cores-e-cantos.md`.

## O jeito da casa

Rápido, discreto e sem quicar. O movimento confirma um toque ou mostra de onde algo veio. Se não faz uma dessas duas coisas, não anima.

## Antes de animar

1. **Quantas vezes por dia a pessoa vê isso?** Dezenas de vezes: só cor ou nada. De vez em quando (janela, gaveta, aviso): animação padrão.
2. **O que o movimento explica?** Toque recebido, origem do elemento ou mudança de estado. "Fica bonito" não basta.
3. **Foi pelo teclado?** Então não anima.

### Não animam

- Trocar de mês, de aba ou de tela.
- Valores em dinheiro. O número muda na hora, sem contagem.
- Resultados de busca e filtros enquanto a pessoa digita.
- Atalhos de teclado, como os da Revisão.
- Listas ao abrir a tela. Os itens não entram um por um.

## Tokens

```css
:root {
  --ease-out: cubic-bezier(.23, 1, .32, 1);     /* entrar, sair, responder ao toque */
  --ease-move: cubic-bezier(.77, 0, .175, 1);   /* algo que já está na tela e muda de lugar */
  --ease-sheet: cubic-bezier(.32, .72, 0, 1);   /* gavetas (a mesma do Vaul) */

  --t-press: 120ms;    /* toque */
  --t-fast: 160ms;     /* cor, caixa, chave, menu entrando */
  --t-base: 200ms;     /* janela entrando, seção recolhendo */
  --t-exit: 120ms;     /* menu e janela saindo */
  --t-progress: 400ms; /* barra de progresso */
  --t-sheet: 500ms;    /* gaveta */
}
```

Não use `ease-in` (começa devagar e parece atraso), `transition: all` nem durações fora desta lista. A gaveta é a única peça de tela acima de 400 ms: a curva percorre quase todo o caminho no começo, e o valor acompanha o Vaul.

## Receita por componente

| Peça | Movimento | Entrada | Saída |
|---|---|---|---|
| Botão | `scale(.97)` enquanto pressionado | `--t-press` | `--t-press` |
| Hover | só cor de fundo ou borda | `--t-fast`, `ease` | igual |
| Caixa de "pago" | cor + marca de `scale(.8)` e opacidade 0 | `--t-fast` | `--t-fast` |
| Chave | botão desliza com `translateX` | `--t-fast` | `--t-fast` |
| Menu e seletor | `scale(.96)` + opacidade, a partir do botão que abriu | `--t-fast` | `--t-exit` |
| Janela | `scale(.96)` + opacidade, a partir do centro | `--t-base` | `--t-exit` |
| Fundo escurecido | opacidade | igual à peça que ele acompanha | igual |
| Gaveta | `translateY(100%)`, segue o dedo | `--t-sheet` | `--t-sheet` |
| Gaveta dupla | as duas andam juntas com `translateX` | `--t-sheet` | `--t-sheet` |
| Gaveta empilhada | a de baixo recua para `scale(.95)` | `--t-sheet` | `--t-sheet` |
| Aviso | padrão do Sonner | padrão | padrão |
| Seção recolhível | só a seta gira; o conteúdo aparece direto | `--t-base` | `--t-base` |
| Progresso | `translateX` do preenchimento, em `--hl` | `--t-progress` | igual |
| Carregando | giro linear de 800 ms, só depois de 300 ms de espera | | |

## Código

### Botão

```css
.btn { transition: transform var(--t-press) var(--ease-out), background-color var(--t-fast) ease; }
.btn:active:not(:disabled) { transform: scale(.97); }
```

### Menu e janela (Radix)

O Radix espera o fim de uma `animation` para remover o elemento, mas não espera uma `transition`. Por isso a saída usa `@keyframes`.

```css
.menu { transform-origin: var(--radix-popper-transform-origin); }
.menu[data-state=open]    { animation: pop-in var(--t-fast) var(--ease-out); }
.menu[data-state=closed]  { animation: pop-out var(--t-exit) var(--ease-out) forwards; }
.modal[data-state=open]   { animation: pop-in var(--t-base) var(--ease-out); }
.modal[data-state=closed] { animation: pop-out var(--t-exit) var(--ease-out) forwards; }
@keyframes pop-in  { from { opacity: 0; transform: scale(.96); } }
@keyframes pop-out { to   { opacity: 0; transform: scale(.98); } }
```

A saída só aparece se o componente continuar montado enquanto fecha: controle `open` com estado, em vez de `{aberto && <Modal open />}`.

### Gaveta

Use o Vaul com a animação padrão dele. Ele já cuida do arrasto, da velocidade do gesto e da interrupção no meio. Não escreva outra transição por cima.

### Progresso

```css
.bar { overflow: hidden; }
.bar > i { display: block; width: 100%; transform: translateX(calc(var(--p) - 100%)); transition: transform var(--t-progress) var(--ease-out); }
```

`--p` é a porcentagem, por exemplo `60%`. Mover em vez de mudar `width` evita recalcular o layout.

## Movimento reduzido

Quem pede menos movimento no aparelho continua vendo cor e opacidade, mas nada desliza nem muda de tamanho.

```css
@media (prefers-reduced-motion: reduce) {
  .btn:active:not(:disabled) { transform: none; }
  .menu[data-state], .modal[data-state] { animation-name: fade-in; }
  .menu[data-state=closed], .modal[data-state=closed] { animation-name: fade-out; }
  .bar > i, .switch span, .chevron { transition: none; }
}
@keyframes fade-in  { from { opacity: 0; } }
@keyframes fade-out { to   { opacity: 0; } }
```

## Conferir antes de publicar

- [ ] Só `transform`, `opacity` e cores são animados.
- [ ] Hover fica dentro de `@media (hover: hover)`.
- [ ] Nada começa em `scale(0)`.
- [ ] Dá para tocar de novo no meio da animação sem travar nem pular.
- [ ] Pelo teclado, a resposta é imediata.
- [ ] Testado com movimento reduzido ligado.
- [ ] Gavetas testadas num celular de verdade.
