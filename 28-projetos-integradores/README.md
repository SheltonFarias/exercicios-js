# 28 — Projetos integradores para portfólio

Não faça os três ao mesmo tempo. Termine, publique e documente um antes de
começar o seguinte.

## Projeto 1 — Gestor de estudos

**Escopo:** usuários criam matérias, sessões de estudo e metas semanais; o painel
mostra progresso e sequência de dias. **Stack sugerida:** TypeScript, Node puro,
SQLite/PostgreSQL e Vanilla/React.

**Regras importantes:** uma sessão não pode terminar antes de começar; metas são
por semana ISO; usuário só acessa os próprios dados. Inclua relatório por período,
paginação e exportação CSV. Teste ao menos uma regra de domínio e o fluxo de login.

## Projeto 2 — Mini e-commerce

**Escopo:** catálogo, carrinho, cupom, checkout simulado e pedidos. **Stack
sugerida:** React + Next, API Node/Nest e PostgreSQL.

**Regras importantes:** estoque não pode ficar negativo; preço do pedido é um
snapshot no checkout; cupom tem validade/uso máximo; cliente não altera status
de pedido. Mostre idempotência no checkout e registre auditoria de mudança de status.

## Projeto 3 — Plataforma de chamados

**Escopo:** organizações, membros, tickets, comentários, anexos e painel de
administrador. **Stack sugerida:** Next.js, NestJS, PostgreSQL, Redis opcional e
armazenamento de objetos.

**Regras importantes:** isolamento por organização, RBAC, paginação cursor-based,
filtros, busca, notificação e trilha de auditoria. Inclua rate limiting, logs com
correlation id, testes e2e e pipeline CI.

## Projeto 4 — Escolha autoral

Escolha um problema que você conhece (finanças pessoais, academia, agenda de
serviços, inventário). Escreva uma RFC curta antes de codar: público, problema,
MVP, não-objetivos, entidades, fluxos, riscos e métricas. Esse projeto costuma
gerar a melhor conversa em entrevista quando as decisões são realmente suas.

## Definition of done

- Deploy de frontend e API, com variáveis de ambiente configuradas.
- README com arquitetura, diagrama simples, setup e capturas de tela.
- CI executando lint, tipos e testes.
- Issue list ou quadro de tarefas que revele planejamento incremental.
- Vídeo curto de demonstração e respostas preparadas para os trade-offs.
