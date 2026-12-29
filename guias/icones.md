# Ícones

Regras de ícones dos apps com a Nata. Os exemplos ficam na seção "Ícones" de `../exemplo.html`. As cores e os cantos citados aqui estão em `cores-e-cantos.md`.

## Regras

1. **Só Lucide** (`lucide-react`). Nada de emoji nem de caractere no lugar de ícone (`‹ ▾ ⋯ ✓ 🗑`).
2. **Um significado por ícone.** Use a tabela abaixo. Ação nova entra na tabela antes de entrar no app.
3. **Ícone acompanha texto.** Sozinho, só para ações muito conhecidas: fechar, voltar, buscar, adicionar, mais opções, favoritar.
4. **A cor vem do texto** (`currentColor`). Cor própria só para as categorias do Finanças (`--entrada`, `--saida`, `--cartao`, `--beneficio`), erro (`--danger`) e favorito marcado (`--warn`). Ícone nunca é laranja; a exceção é o ícone do próprio app.
5. **Contorno por padrão.** Preenchido só em dois casos: favorito marcado e "assistir".

## Tamanhos

| Tamanho | Onde | Traço |
|---|---|---|
| 16 px | ao lado de texto de 13 ou 14 px: mensagem de campo, etiqueta | 2 |
| 20 px | padrão: botões, menus, campos, navegação | 2 |
| 24 px | destaque dentro de um cartão | 2 |
| 32 px | tela ou lista vazia | 1.5 |

Não use tamanhos intermediários (13, 14, 17, 18, 22). O espaço entre ícone e texto é de 8 px em botões e 10 a 14 px em menus e navegação.

Botão só com ícone é redondo (`--r-full`), com 44 px, ícone em `--muted` e fundo `--hover` ao passar o mouse. Ícone de destaque num cartão fica num círculo `--soft`, com o traço em `--text`.

## Tabela de significados

| Nos dois | Ícone | | Finanças | Ícone | | Inscrições | Ícone |
|---|---|---|---|---|---|---|---|
| Adicionar | `Plus` | | Entrada | `ArrowDownLeft` | | Início | `House` |
| Editar | `Pencil` | | Saída | `ArrowUpRight` | | Listas | `ListVideo` |
| Excluir | `Trash2` | | Cartão | `CreditCard` | | Canais | `TvMinimalPlay` |
| Fechar, limpar | `X` | | Benefício | `Utensils` | | Categorias | `Tags` |
| Voltar | `ArrowLeft` | | Resumo | `Wallet` | | Favorito | `Star` |
| Abrir | `ChevronRight` | | Lançamentos | `ReceiptText` | | Revisão | `Brain` |
| Mostrar opções | `ChevronDown` | | Metas | `Target` | | Lembretes | `Bell` |
| Buscar | `Search` | | Histórico | `History` | | Notas | `NotebookPen` |
| Mais opções | `Ellipsis` | | Mês fechado | `Lock` | | Assistir | `Play` |
| Exportar | `Download` | | Apagar dígito | `Delete` | | Ocultar | `EyeOff` |
| Importar | `Upload` | | | | | | |
| Sair | `LogOut` | | | | | | |
| Concluído | `Check` | | | | | | |
| Erro | `CircleAlert` | | | | | | |
| Aviso | `TriangleAlert` | | | | | | |
| Carregando | `LoaderCircle` | | | | | | |

`ChevronLeft` e `ChevronRight` lado a lado trocam o mês. `ArrowLeft` volta para a tela anterior.

## O que não vira ícone

- Os sinais `÷ × − + =` da calculadora e os sinais `+ −` dos valores: são texto.
- O mini cartão colorido do Finanças: identifica o banco.
- A foto do canal no Inscrições.

## Código

```jsx
// Com texto: o ícone é decoração
<Button><Plus size={20} aria-hidden="true" />Adicionar</Button>

// Sozinho: área de toque de 44 px e nome para leitor de tela
<IconButton label="Editar lista"><Pencil size={20} aria-hidden="true" /></IconButton>

// Favorito: o preenchimento mostra o estado
<IconButton label="Favorito" aria-pressed={fav}><Star size={20} fill={fav ? 'currentColor' : 'none'} /></IconButton>
```

## Conferir

- [ ] O ícone está na tabela, com o mesmo significado.
- [ ] O tamanho é 16, 20, 24 ou 32.
- [ ] Botão só com ícone tem `aria-label` e 44 px de área de toque.
- [ ] O estado não depende só da cor do ícone.
