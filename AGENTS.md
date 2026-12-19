# Sacolé Dany — Project Rules

## Contexto do projeto
PWA mobile-first e responsivo para controle de vendas de sacolé, feito em React + Vite + TypeScript + Tailwind CSS v4, usando `localStorage` para persistência offline. A usuária cadastra os sabores de sacolé e acompanha as vendas diárias.

## Idioma
- 100% do código, tipos, variáveis, funções e nomes de arquivos em **inglês**.
- Apenas os textos visíveis na tela para a usuária em **português**.

## Tema e UI
- Apenas **modo claro** (`#ffffff`, borda `#e5e4e7`, texto `#6b6375`, título `#08060d`, accent `#aa3bff`) usando as variáveis do `@theme` em `src/index.css`.
- Modais no celular devem abrir na parte superior (`items-start pt-10`) para o teclado virtual não tampar os campos.

## Regras de código
- Prefira CSS/Tailwind puro para animações, transições e estados visuais (ex.: `active:`, `hover:`, `focus:`, `transition-*`). Não crie `useState`, `useRef`, `useEffect` ou `setTimeout` para efeitos visuais quando o Tailwind resolver sozinho.
- Sempre que for usar qualquer icone como "x" ou "-" sempre use o icone da dependencia `lucide-react`
- TypeScript estrito (sem `any`), seguindo sempre as regras do `eslint.config.js` (aspas simples e ponto e vírgula obrigatório).
- Sem dados fictícios: sempre tratar o estado vazio (*empty state*).
- Não usar `crypto.randomUUID()` (quebra em testes HTTP no celular via rede local); gerar IDs com `Date.now()` + `Math.random()`.
- Commits seguindo o padrão **Conventional Commits**.