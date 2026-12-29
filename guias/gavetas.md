# Gavetas

Qual gaveta usar e como ela se comporta. Os componentes estão em `../arquivos/gaveta.tsx` e `../arquivos/gaveta-dupla.tsx`, e funcionam em https://nata-ui.vercel.app/#gavetas.

## Qual usar

| Situação | Peça |
|---|---|
| Formulário no celular | `<Gaveta>` |
| Filtros ou detalhe de um item | `<Gaveta side="right">` |
| Percorrer uma lista vendo cada item | `<GavetaDupla>` |
| Escolher algo no meio de um formulário | `<Gaveta>` dentro de outra `<Gaveta>` |
| Recado ou pergunta curta | `<Gaveta floating>` |
| Algo que não dá para desfazer | `<Modal>`, não gaveta |

`side="left"` fica para menu e navegação. Detalhe abre pela direita.

## Regras

1. No máximo duas gavetas ao mesmo tempo, lado a lado ou empilhadas. Precisou da terceira, é uma tela.
2. Um botão preto por gaveta, no `sheet-foot`, sempre à vista.
3. Esc fecha uma por vez, a última primeiro. Tocar fora da dupla fecha as duas.
4. Com algo digitado, passe `dirty`: fechar ou trocar de item pergunta antes.
5. O foco entra na gaveta que abriu e volta para quem abriu. Se esse item foi excluído, fica na lista.

## Dupla

- A partir de 900 px, a primeira anda para o lado e continua em uso. Abaixo disso, a segunda cobre a primeira e o X vira Voltar.
- `detail` nulo é a segunda fechada. O `id` do `detail` muda junto com o item, para o conteúdo recomeçar limpo.
- O `onClose` da gaveta limpa também o item escolhido.
- Marque o item aberto na lista com `className="row"` e `aria-current`.
- Não fecha arrastando.

## Conferir

- [ ] Em 360, 768 e 1280 px.
- [ ] Esc, X, tocar fora e arrastar, com e sem algo digitado.
- [ ] Arrastar com a página de trás rolada.
- [ ] Num celular de verdade, com o teclado aberto.
