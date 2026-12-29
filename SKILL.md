---
name: nata
description: Aplica a Nata, a identidade visual creme dos apps do Genilson (fundo creme, cartões brancos, ação em preto, títulos com serifa, botões em pílula, laranja só em detalhes) em um app novo ou existente. Traz cores, componentes React, formulários, ícones, movimento e ícone do app prontos para copiar. Use quando pedirem "Nata", "identidade creme", "meu estilo", "o mesmo visual do Finanças ou do Inscrições", ou ao criar ou mudar telas de um app que já usa essa identidade.
---

# Nata

A identidade creme dos apps.

Rápida, calma e com poucas cores. O que faz os apps parecerem da mesma família:

- fundo creme e cartões brancos, sem borda e sem sombra
- ação principal em preto (creme no escuro), uma por tela
- títulos em Fraunces; todo o resto em Figtree
- botões, busca e etiquetas em pílula
- laranja só em progresso, contador e novidade

**Cada app escolhe:** o símbolo do ícone e as cores do próprio assunto, como o verde de entrada no Finanças. Dê nome a essas cores e mantenha-as fora dos botões.

## O que há aqui

| Arquivo | Para quê |
|---|---|
| `arquivos/nata.css` | cores, cantos, tempos e classes dos componentes, claro e escuro |
| `arquivos/tailwind.css` | liga as cores ao Tailwind v4 (`bg-surface`, `text-muted`, `rounded-card`) |
| `arquivos/tema.ts` | importa as fontes e o `nata.css`; `ui.tsx` já o chama |
| `arquivos/ui.tsx` | botão, botão de ícone, campo, erro, opções, progresso |
| `arquivos/modal.tsx` | janela para computador (Radix) |
| `arquivos/gaveta.tsx` | gaveta de baixo, lateral, flutuante e empilhada (Vaul) |
| `arquivos/gaveta-dupla.tsx` | duas gavetas lado a lado, lista e detalhe (Radix); copie junto com `gaveta.tsx` |
| `arquivos/pizza.tsx` | gráfico de pizza com lista, até cinco partes |
| `arquivos/icone.svg` e `gerar-icones.mjs` | base do ícone do app e geração dos PNGs |
| `guias/cores-e-cantos.md` | leia antes de escolher cor, canto ou fonte |
| `guias/formularios.md` | leia antes de mexer em campo, validação ou formulário |
| `guias/gavetas.md` | leia antes de usar gaveta: qual estilo serve para quê |
| `guias/icones.md` | leia antes de escolher ícone |
| `guias/movimento.md` | leia antes de animar |
| `site/` | página que mostra os componentes de `arquivos/` funcionando; não copie para o app |
| `exemplo.html` | estudo das telas do Finanças e do Inscrições; abra no navegador para comparar |

## App novo

**Do zero, em Vite, comece pelo modelo.** Já vem com menu, temas, ícone, janela e gaveta:

1. `npx degit geniilsonfernandes/nata-modelo <pasta>`, depois `npm install`.
2. Siga o `README.md` dele: nome, ícone e telas. O menu sai de `src/telas.ts`.
3. Troque a tela de exemplo pela primeira tela do app e apague `Tarefas.tsx` e `tarefas.dados.ts`.
4. Não traz login, sincronização nem uso offline: só acrescente se a pessoa pedir.

**Em Next.js, ou em projeto já criado com React 19, TypeScript e Tailwind 4, use o catálogo:**

1. O atalho `@/` precisa existir. No Next.js já vem; no Vite, configure em `vite.config.ts`, `tsconfig.json` e `tsconfig.app.json`, e deixe `@import "tailwindcss";` no CSS principal.
2. `npx shadcn@latest init https://nata-ui.vercel.app/r/nata.json` traz fontes, cores, botões e campos. Não rode o `init` padrão do shadcn: as cores dele têm nomes iguais aos daqui.
3. `npx shadcn@latest add https://nata-ui.vercel.app/r/<peça>.json` para `modal`, `gaveta`, `gaveta-dupla` e `pizza`. Cada peça traz as que ela usa.
4. Tudo fica em `components/nata`. As cores já seguem o tema do aparelho; não use `dark:` para trocá-las.

**Sem Tailwind ou em JavaScript, copie:**

1. `npm install @fontsource-variable/figtree @fontsource-variable/fraunces lucide-react`, mais `radix-ui` se usar a janela, `vaul` se usar a gaveta e os dois para a dupla. As gavetas pedem React 19.
2. Copie de `arquivos/` só o que for usar, sempre com `tema.ts` e `nata.css`. O app passa a ser dono da cópia.
3. Em JavaScript, tire os tipos e renomeie para `.jsx`.

**Sem o modelo:** `theme-color` `#f8f7f2` no claro e `#171513` no escuro.

## App que já existe

1. Branch separada. Leia todas as telas antes de mudar a primeira.
2. **Se o app já usa esta identidade, siga os nomes dele** (veja abaixo) e não copie os arquivos de novo.
3. Troque as cores do app pelos tokens. Depois fontes e cantos, componentes, ícones, formulários e, por último, movimento.
4. Mantenha dados, login e sincronização como estão. Mudança de comportamento só as dos guias, e conte quais foram.
5. Procure sobras: cor escrita direto no componente, símbolo ou emoji no lugar de ícone, texto menor que 13 px.

O CSS daqui fica em `@layer`. Um reset antigo fora de camada, como `button { padding: 0 }`, ganha dele: ponha esse reset em `@layer base`.

### Nomes em cada app

| Aqui e no Inscrições | Finanças |
|---|---|
| `--bg` | `--tela` |
| `--surface` | `--superficie` |
| `--raised` | `--elevado` |
| `--field`, `--field-line` | `--campo`, `--linha-campo` |
| `--hover`, `--soft` | `--realce`, `--suave` |
| `--text`, `--muted`, `--line` | `--texto`, `--apagado`, `--linha` |
| `--accent`, `--on-accent` | `--acao`, `--sobre-acao` |
| `--hl`, `--hl-text` | `--destaque`, `--destaque-texto` |
| `--danger`, `--warn` | `--perigo`, `--aviso` |

## Outra tecnologia

Em React Native, Swift ou outra, use os valores de `guias/cores-e-cantos.md` e as regras dos guias, e refaça os componentes com o que a plataforma oferece. O tema escuro precisa dos dois valores de cada cor.

## Erros que já aconteceram

- **Lista em grid passando da borda no celular:** use `grid-template-columns: minmax(0, 1fr)`.
- **Foco perdido:** se um menu abre uma janela e fecha com animação, ele rouba o foco de volta. Evite com `onCloseAutoFocus`.
- **Rodapé fixo da gaveta:** precisa descontar o respiro de baixo, senão o conteúdo aparece sob o botão. A classe `.sheet-foot` já faz isso.
- **Foco que não volta ao fechar:** o Radix só devolve o foco com o `Trigger` dele. As peças daqui usam `useReturnFocus`, de `ui.tsx`.
- **Esc logo depois de digitar fecha sem perguntar:** se o formulário avisa a gaveta por efeito que há algo digitado, use `useLayoutEffect`; com `useEffect` o aviso chega tarde.
- **Gaveta flutuante que não arrasta:** não remova o `::after` que o Vaul cria; deixe transparente.
- **`field-sizing: content`** ignora `rows`: defina `min-height` no texto longo.
- **Barra de progresso preta em um lugar e laranja em outro:** é sempre `--hl`. Só vira `--danger` ou `--warn` quando avisa de um limite.
- **Uso offline:** a Fraunces traz vários alfabetos. Guarde só o latino no service worker.

## Ao mudar a Nata

A página em `site/` usa os arquivos de `arquivos/` diretamente. Componente novo ganha um bloco em `site/src/App.tsx` e uma linha em `site/catalogo.mjs`, que gera o catálogo a cada build. Para testar a instalação antes de publicar, gere com `NATA_URL=http://localhost:5899` e sirva `site/public`. Confira com `npm --prefix site run build`. Cada envio à `main` publica em https://nata-ui.vercel.app, então só envie quando a pessoa pedir.

## Conferir antes de entregar

Olhe as telas de verdade, com dados de exemplo e nunca com os dados reais da pessoa:

- [ ] 360 px e 1280 px, claro e escuro, sem rolagem para o lado
- [ ] nome longo, valor alto e lista vazia
- [ ] salvar com campo vazio: o erro aparece e o foco vai até ele
- [ ] fechar com algo digitado: o app pergunta
- [ ] Tab, Enter e Esc funcionam, e o foco fica dentro da janela
- [ ] build e testes do projeto
- [ ] diga o que não testou, como celular de verdade e login real
