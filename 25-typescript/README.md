# 25 — TypeScript aplicado

Configure um projeto próprio com `typescript`, `strict: true` e um test runner.
Evite `any`; quando o dado externo for desconhecido, comece com `unknown` e
faça o narrowing/validação necessário.

## Exercícios

1. **Carrinho imutável** — modelem `Product`, `CartItem` e `Cart`. Implemente
   `addItem`, `removeItem`, `changeQuantity` e `total`. Quantidade nunca pode
   ser menor que 1; frete é grátis acima de R$ 200. Teste bordas.
2. **Resposta de API segura** — crie um tipo discriminado `ApiResult<T>` para
   `success`, `validation_error`, `not_found` e `unexpected_error`. Uma tela
   consumidora deve tratar todos os estados em um `switch` exaustivo.
3. **Parser de configuração** — receba `unknown` e devolva uma configuração
   válida de servidor ou um erro legível. Valide porta, ambiente e URL de banco.
4. **Repositório genérico** — defina `Repository<T extends { id: string }>` e
   uma implementação em memória, com paginação e filtro. Não retorne referências
   mutáveis internas.
5. **Máquina de estados** — modele o ciclo de uma compra: `draft`, `paid`,
   `cancelled`, `shipped`. Transições inválidas devem ser impossíveis ou gerar
   erro de domínio. Justifique a escolha.
6. **DTO versus entidade** — modele usuário de banco, usuário público e entrada
   de criação. Garanta que `passwordHash` nunca apareça na resposta pública.

## Critérios de aceite

- `tsc --noEmit` passa com `strict` ativado.
- Há testes para casos felizes e limites.
- Nenhum `as` serve para esconder um erro de tipo sem uma validação anterior.
- Seu README explica onde o TypeScript não protege (por exemplo, JSON da rede).
