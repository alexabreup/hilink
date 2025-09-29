---
id: prd-styles
title: PRD — Guidelines de Estilo de Desenvolvimento
---

Objetivo

Este documento descreve as regras de estilo visual e tokens para desenvolvimento da documentação e interfaces associadas ao projeto Hi-Link.

Regras principais

- Não usar emojis em textos, títulos, menus ou chaves de configuração.
- Seguir paleta de cores e contrastes inspirados no site de referência: [diagnóstico RMC / Eletromidia](https://diagnostico-rmc-boe-porto-alegre.netlify.app/).

Paleta de cores (tokens)

As cores abaixo foram extraídas e aproximadas a partir do site de referência. Use estes tokens CSS / variáveis para garantir consistência.

- --color-primary: #0B3B66 (Navy profundo)
- --color-secondary: #F28C28 (Laranja quente)
- --color-accent: #0B74DE (Azul claro/ênfase)
- --color-bg: #FFFFFF (Fundo branco)
- --color-surface: #F6F8FA (Superfícies claras / cards)
- --color-text: #0F1724 (Texto principal)
- --color-muted: #6B7280 (Texto secundário / legendas)

Exemplo CSS (tokens)

```css
:root {
  --color-primary: #0B3B66;
  --color-secondary: #F28C28;
  --color-accent: #0B74DE;
  --color-bg: #FFFFFF;
  --color-surface: #F6F8FA;
  --color-text: #0F1724;
  --color-muted: #6B7280;
}
```

Diretrizes de uso

- Navbar / Header: usar `--color-primary` para o fundo, texto branco (#FFFFFF) para os itens do menu.
- Botões principais (primary): fundo `--color-secondary`, texto #fff; hover deve escurecer 8–12%.
- Links e elementos de ênfase: usar `--color-accent`.
- Cartões / superfícies: fundo `--color-surface`, borda suave e sombra leve.
- Texto: `--color-text` para corpo, `--color-muted` para legendas e metadados.

Acessibilidade e contraste

- Assegure contraste mínimo de 4.5:1 para texto normal sobre fundo.
- Se um elemento de texto usar `--color-secondary` em fundo claro, valide contraste (use `--color-text` ou branco conforme necessário).

Componentes e exemplos

- Badge / Tag informativa: fundo `--color-surface`, texto `--color-primary`.
- Banner de aviso: fundo `--color-secondary`, texto branco; iconografia simples (sem emojis).
- Tabela (cabeçalho): fundo `--color-primary` com texto branco; linhas alternadas em `--color-surface`.

Regras de conteúdo e estilo editorial

- Não usar emojis em títulos, subtítulos, botões ou descrições técnicas.
- Frases curtas; cabeçalhos claros e sem pontuação desnecessária; linguagem técnica objetiva.
- Sempre fornecer links de referência completos (URL ou caminhos relativos) — não usar textos com emojis nem abreviaturas ambíguas.

Tokens adicionais recomendados

- --radius-sm: 6px
- --radius-md: 8px
- --shadow-sm: 0 1px 3px rgba(12,18,26,0.06)
- --shadow-md: 0 6px 18px rgba(12,18,26,0.12)

Processo de atualização

- Alterações nessa paleta devem passar por revisão e aprovação antes de serem mescladas.
- Quando atualizar tokens, atualize `website/src/css/custom.css` e os componentes que consumirem estes tokens.

Observações

- As cores acima são aproximações extraídas do site de referência. Se você preferir, posso baixar o CSS original e extrair variáveis mais precisas ou criar um arquivo `design-tokens.json` com valores mais detalhados.

Arquivo de tokens já gerado:

- `website/src/css/design-tokens.css` contém as variáveis CSS (tokens) inferidas do site referência. Importe-o em `website/src/css/custom.css` para aplicar as cores.
