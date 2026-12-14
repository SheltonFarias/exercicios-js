# 26 — Backend com Node.js puro e banco de dados

Faça primeiro usando `node:http`, sem Express. Depois compare o que um framework
resolve e o que continua sendo sua responsabilidade.

## Sequência de exercícios

1. **Servidor de saúde** — `GET /health` retorna versão, uptime e hora ISO.
   Responda `404` JSON para rotas inexistentes e nunca derrube o processo.
2. **API de tarefas em memória** — CRUD em `/tasks`, JSON, status corretos,
   filtro por `status`, paginação e ordenação permitida por uma allowlist.
3. **Validação e erros** — corpo malformado, campos desconhecidos, datas
   inválidas e payload grande devem produzir erros consistentes, sem stack trace
   para o cliente.
4. **Persistência SQL** — substitua memória por SQLite inicialmente; modele
   `users`, `projects` e `tasks`. Crie migrações, chaves estrangeiras e índices.
   Depois repita em PostgreSQL.
5. **Autenticação** — cadastro, login e rota protegida. Use hash de senha,
   expiração, autorização por dono do recurso e proteção contra enumeração de
   usuários. Nunca registre senha/token nos logs.
6. **API de produção** — documentação OpenAPI, rate limit, logs estruturados,
   paginação cursor-based e testes de integração contra banco isolado.

## Desafio NestJS

Recrie a API de projetos em NestJS somente após concluir os itens acima. Separe
controllers, serviços, regras de domínio e infraestrutura. Inclua DTOs,
validation pipe, guard de autenticação, guard de papéis, ORM com migrações,
testes e2e e Swagger. Explique por que cada provider pertence ao módulo escolhido.

## Critérios de aceite

- Todo endpoint documenta entrada, saída, status e autorização.
- Consulta SQL usa parâmetros; não concatene valores do usuário.
- Existem migrações reproduzíveis e seed de desenvolvimento.
- Testes cobrem autenticação, autorização e uma validação inválida.
