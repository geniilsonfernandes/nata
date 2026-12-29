# Campos e formulários

Regras de entrada de dados dos apps com a Nata. Os exemplos ficam na seção "Campos e formulários" de `../exemplo.html`. As cores e os cantos citados aqui estão em `cores-e-cantos.md`.

## Um campo, de cima para baixo

1. **Rótulo** sempre visível, acima do campo. 14 px, negrito médio.
2. **Campo** com 44 px de altura, cantos de 12 px (`--r-md`), fundo `--field` e texto de 16 px. Menos que isso faz o iPhone dar zoom na página.
3. **Ajuda ou erro** embaixo, 13 px. O erro ocupa o lugar da ajuda, com o ícone `CircleAlert`.

O texto de exemplo dentro do campo começa com "Ex.:" e nunca substitui o rótulo. A exceção é a busca: a lupa e o texto "Buscar canais" bastam, com `aria-label`. Ela também tem outra forma: pílula (`--r-full`), fundo `--surface` e contorno de 1,5 px em `--text`.

Marque o que é **opcional**, não o que é obrigatório.

## Estados

| Estado | Aparência |
|---|---|
| Normal | fundo `--field`, borda `--field-line` |
| Foco | borda e contorno `--accent` (preto no claro, creme no escuro) |
| Erro | borda `--danger` e mensagem embaixo |
| Inativo | fundo `--hover`, sem borda, texto `--muted` |

A borda usa `--field-line` porque tem contraste de 3:1. A `--line` é clara demais para um campo.

### Forma dos controles

| Controle | Desmarcado | Marcado |
|---|---|---|
| Opções lado a lado | pílula com contorno de 1,5 px em `--text` | item em pílula `--accent`, texto `--on-accent` |
| Caixa | borda de 1,5 px em `--muted`, cantos de 5 px (`--r-sm`) | fundo `--accent`, marca `--on-accent` |
| Chave | fundo `--muted` | fundo `--accent` |
| Controle deslizante | trilho neutro | trecho e botão em `--accent` |

O formulário fica num cartão `--surface` com cantos de 28 px (`--r-xl`). O botão principal é a pílula preta, e "Cancelar" ou "Limpar" é a pílula bege (`--soft`).

## Qual componente usar

| Para | Use | Detalhes |
|---|---|---|
| Nome, descrição | Campo de texto | `maxLength` quando houver limite |
| Valor em reais | Campo com `R$` na frente | `inputMode="decimal"`, aceita `1.650,00` e `1650`, formata ao sair |
| Conta com vários valores | Calculadora do Finanças | continua como está |
| Dia do mês | Campo curto | `inputMode="numeric"`, 1 a 31 |
| Nota, resposta | Texto longo | cresce com o conteúdo, a partir de 3 linhas |
| Link | Campo de texto | `type="url"`; para vários links, texto longo |
| 2 a 4 opções | Opções lado a lado | todas visíveis, uma marcada |
| 5 ou mais opções | Lista de opções | `Select` do Radix |
| Muitas opções, ou criar uma nova | Lista com busca | como o seletor de categorias do Inscrições |
| Marcar um item, ou um sim/não salvo com o formulário | Caixa | "Pago", "Repete todo mês" |
| Ajuste que vale na hora | Chave | "Receber lembretes" |
| Porcentagem aproximada | Controle deslizante | com o número ao lado |

## Montagem

- Uma coluna. Dois campos na mesma linha só se forem curtos e ligados, como valor e dia.
- 16 px entre campos, 6 px entre rótulo e campo, 24 px entre grupos.
- Peça só o necessário. Campo que depende de outro aparece quando fizer sentido, logo abaixo dele.
- Botão principal à direita, com o verbo da ação: "Adicionar", "Salvar", "Criar lista". Nunca "OK" ou "Enviar".
- "Excluir" fica à esquerda, separado, e pede confirmação ou oferece "Desfazer".
- No celular, o formulário fica numa gaveta e o botão principal ocupa a largura toda.

## Comportamento

- **Validar ao salvar.** Não mostre erro enquanto a pessoa ainda digita pela primeira vez.
- **Depois do erro, conferir a cada tecla**, para a mensagem sumir assim que estiver certo.
- **Botão sempre ativo.** Ao tocar com algo faltando, mostre os erros e leve o foco ao primeiro. Botão apagado não explica o que falta.
- **Enter salva**, exceto em texto longo. Use `<form onSubmit>`.
- **Salvando:** troque o texto por "Salvando…" e bloqueie um segundo toque.
- **Falhou:** mantenha tudo o que foi digitado e explique acima dos botões.
- **Fechar com algo digitado:** pergunte antes de descartar.
- **Foco automático** só no computador. No celular, o teclado cobre o formulário antes de a pessoa ver o que tem nele.

## Mensagens de erro

Diga o que fazer, em uma frase, sem culpar a pessoa.

| Evite | Prefira |
|---|---|
| Campo obrigatório | Escreva uma descrição. |
| Valor inválido | Digite um valor maior que zero. |
| Dia incorreto | Use um dia de 1 a 31. |
| Erro ao salvar | Não deu para salvar. Confira a internet e tente de novo. |

## Código

O componente está em `../arquivos/ui.tsx`. O erro só aparece depois de tentar salvar:

```tsx
const erro = nome.trim() ? '' : 'Escreva uma descrição.'

<form noValidate onSubmit={(e) => {
  e.preventDefault()
  setTentou(true)
  if (erro) return campo.current?.focus()
  salvar()
}}>
  <Field label="Descrição" error={tentou ? erro : ''}>
    {(p) => <input {...p} ref={campo} value={nome} onChange={...} placeholder="Ex.: Aluguel" />}
  </Field>
</form>
```

## Conferir

- [ ] Tocar no rótulo leva ao campo.
- [ ] O teclado certo abre no celular.
- [ ] Texto de 16 px nos campos.
- [ ] Dá para preencher e salvar só com o teclado.
- [ ] O erro diz o que fazer e o foco vai até ele.
- [ ] O botão principal continua visível com o teclado do celular aberto.
