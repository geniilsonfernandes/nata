# Cores, fontes e cantos

Base visual da Nata. Os exemplos ficam em `../exemplo.html`.
O arquivo pronto para copiar é `../arquivos/nata.css`. Se mudar um valor, mude nos dois.

## O jeito da casa

Fundo creme, cartões brancos sem borda, ações em preto e títulos com serifa. O laranja aparece pouco, e é isso que faz ele chamar atenção.

## Tokens

O primeiro valor é o do tema claro; o segundo, o do escuro.

```css
:root {
  color-scheme: light dark;

  /* fundos */
  --bg: light-dark(#f8f7f2, #171513);        /* tela */
  --surface: light-dark(#fff, #221f1c);      /* cartões, menu lateral, barras */
  --raised: light-dark(#fff, #2c2824);       /* menu aberto, janela, gaveta */
  --field: light-dark(#faf7f2, #2a2622);     /* dentro dos campos */
  --hover: light-dark(#f3ede5, #332e29);     /* realce, campo inativo */
  --soft: light-dark(#ede4da, #3b342e);      /* botão secundário, item atual do menu */

  /* texto e linhas */
  --text: light-dark(#1c1b1a, #f5efe6);
  --muted: light-dark(#6b645c, #b3a99d);
  --line: light-dark(#e9e2d8, #38322d);      /* divisões dentro de cartões */
  --field-line: light-dark(#8d8276, #81766b); /* borda de campo */

  /* ação: preto no claro, creme no escuro */
  --accent: light-dark(#1c1b1a, #f5efe6);
  --on-accent: light-dark(#fff, #1c1b1a);

  /* destaque */
  --hl: light-dark(#f58350, #ff9a68);        /* preenchimento */
  --hl-text: light-dark(#ad4311, #ffa67a);   /* texto */

  /* avisos */
  --danger: light-dark(#b3261e, #ff9b90);
  --warn: light-dark(#8a5200, #f5c04f);

  /* cantos */
  --r-sm: 5px;
  --r-md: 12px;
  --r-lg: 20px;
  --r-xl: 28px;
  --r-full: 99px;

  --shadow: 0 8px 28px light-dark(rgb(60 45 30 / .14), rgb(0 0 0 / .5));
}
```

### Cores do assunto: o exemplo do Finanças

Cada app pode ter as suas, com nome próprio e contraste de 4.5:1 nos dois temas.

```css
:root {
  --entrada: light-dark(#2b6a4a, #8fcfae);   /* verde */
  --saida: light-dark(#9c3448, #f3a3ae);     /* vinho */
  --cartao: light-dark(#69478a, #cdb0ea);    /* roxo */
  --beneficio: light-dark(#1d6274, #8cc8d8); /* petróleo */
}
```

Vão no ícone da seção, no total e nas etiquetas. O fundo da etiqueta é a mesma cor a 13%. O sinal de `+` ou `−` sempre acompanha o valor.

## Regras de cor

- **Preto (`--accent`)** é ação principal, item marcado e foco. Um botão principal por tela ou janela.
- **Laranja (`--hl`)** é progresso, contador e novidade. Nunca em botão, erro ou valor em dinheiro.
- **Texto laranja** usa `--hl-text`. Texto em cima do laranja é sempre `#1c1b1a`; branco não dá contraste.
- **Erro** usa `--danger`, sempre com ícone e texto.
- **Cartão de saldo:** fundo `#1c1b1a` com texto `#f8f3ec` no claro; fundo `#ede4da` com texto `#1c1b1a` no escuro. Só ele inverte o fundo.
- As cores das categorias do Inscrições são escolhidas pela pessoa e aparecem só como ponto ou etiqueta.

## Cantos

| Token | Onde |
|---|---|
| `--r-sm`, 5 px | caixa de seleção |
| `--r-md`, 12 px | campos, miniaturas pequenas, blocos dentro de cartões |
| `--r-lg`, 20 px | cartões, janelas, miniatura principal |
| `--r-xl`, 28 px | cartão de saldo, formulário, topo da gaveta |
| `--r-full` | botões, busca, etiquetas, menu lateral, opções lado a lado, progresso |

Exceção: o menu aberto usa 22 px, para acompanhar os itens em pílula com 6 px de respiro.

## Bordas e sombra

- Cartão não tem borda nem sombra: o branco sobre o creme já separa.
- Busca, botão de contorno e opções lado a lado: 1,5 px em `--text`.
- Campos: 1 px em `--field-line`.
- Sombra só no que flutua sobre a tela, como o menu.

## Fontes

| Uso | Fonte | Tamanho e peso |
|---|---|---|
| Título da tela | Fraunces | 28 px, 500 |
| Título de seção ou de janela | Fraunces | 17 a 18 px, 500 |
| Valor em destaque | Figtree | 38 px, 700 |
| Texto e listas | Figtree | 15 px, 400 |
| Botões e itens importantes | Figtree | 15 a 16 px, 600 |
| Campos | Figtree | 16 px, 400 |
| Apoio | Figtree | 13 px, 400 |

- Fraunces só em títulos. Nunca em botão, rótulo, campo ou valor.
- Títulos das seções de lançamentos do Finanças ficam em Figtree 600, porque dividem a linha com um valor.
- Valores usam `font-variant-numeric: tabular-nums`, para alinhar nas listas.

## Ícone dos apps

Fundo `#1c1b1a`, forma `#f3e9dd` e um único detalhe `#f58350`: a barra mais alta no Finanças e o triângulo no Inscrições. A base para um app novo é `../arquivos/icone.svg`.

## Conferir

- [ ] Nenhuma cor escrita direto no componente, só tokens.
- [ ] Um botão preto por tela ou janela.
- [ ] Laranja só em progresso, contador ou novidade.
- [ ] Texto com contraste de 4.5:1 e borda de campo com 3:1, nos dois temas.
- [ ] Fraunces só em títulos.
