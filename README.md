# Nata

Identidade visual creme para apps, em forma de skill do Claude Code: guias, cores, componentes React e ícone.

Veja os componentes em https://nata-ui.vercel.app.

## Em um app novo

Com React 19, TypeScript e Tailwind 4:

```bash
npx shadcn@latest init https://nata-ui.vercel.app/r/nata.json
npx shadcn@latest add https://nata-ui.vercel.app/r/gaveta.json
```

O primeiro traz fontes, cores, botões e campos. O segundo é um exemplo: há também `modal`, `gaveta-dupla` e `pizza`.

## Como skill do Claude Code

```bash
git clone https://github.com/geniilsonfernandes/nata.git "$HOME/.claude/skills/nata"
```

Depois, abra um projeto e peça "aplica a Nata neste app". As regras começam em `SKILL.md`, e `exemplo.html` mostra tudo funcionando.

## Página dos componentes

Fica em `site/` e usa os próprios arquivos de `arquivos/`. Para abrir no computador:

```bash
npm --prefix site ci
npm --prefix site run dev
```

O endereço é `http://localhost:5190`. No ar: https://nata-ui.vercel.app. Cada envio à `main` publica a página sozinho.

## Licença

[MIT](LICENSE): pode usar, mudar e distribuir, mantendo o aviso de autoria. A foto em `site/public/genilson.webp` não faz parte da licença.
