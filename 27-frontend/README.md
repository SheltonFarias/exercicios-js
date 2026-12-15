# 27 — Frontend de produto

O foco é comportamento e qualidade de interface, não apenas componentes bonitos.

## Vanilla JavaScript

1. **Lista de tarefas acessível** — formulário com labels, foco previsível,
   atalhos de teclado, persistência em `localStorage` e filtro que atualiza a URL.
2. **Busca com concorrência** — simule API lenta. Cancele requisições antigas
   com `AbortController`, aplique debounce e diferencie vazio, loading e erro.

## React e Next.js

3. **Catálogo** — lista paginada, busca, filtros sincronizados na URL, detalhes,
   skeleton, estado de erro e teste de componente. Não duplique estado derivado.
4. **Painel autenticado** — formulário com erros acessíveis, rotas protegidas,
   dados do servidor versus estado do cliente e otimistic update com rollback.
5. **Next.js** — implemente página pública renderizada no servidor, dashboard
   protegido, metadata, `not-found`, `error` e estratégia explícita de cache.

## Vue

6. **Reimplemente o catálogo** com Composition API, Vue Router e um store apenas
   para estado realmente compartilhado. Compare a solução com a de React no README.

## Critérios de aceite

- Navegação só por teclado funciona e foco é visível.
- Inputs têm label e mensagens de erro associadas.
- A interface trata loading, erro, vazio e sucesso.
- Layout funciona em 360px e desktop; use DevTools para conferir.
