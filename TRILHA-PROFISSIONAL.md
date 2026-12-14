# Trilha profissional: JavaScript e TypeScript

## Como usar

Reserve 8 a 12 horas por semana. Para cada exercício: escreva primeiro os casos
de teste, implemente, faça uma revisão do próprio código e registre no README do
projeto o que decidiu e por quê. Não copie a solução antes de ter uma versão sua.

Use Git desde o começo: uma branch por exercício maior, commits pequenos em
português ou inglês e um PR para você mesmo revisar. A meta não é completar uma
lista; é conseguir explicar as escolhas, limites e testes.

## Plano de 32 semanas

| Fase | Semanas | Resultado observável |
| --- | ---: | --- |
| Fundamentos de JS | 1–4 | funções puras, arrays, objetos, erros e async sem depender de tutorial |
| Web e qualidade | 5–8 | DOM, acessibilidade, módulos, testes unitários, Git e HTTP |
| TypeScript | 9–12 | projeto tipado com `strict`, generics, validação de dados externos e testes |
| Node e dados | 13–17 | API REST em Node puro com persistência SQL, autenticação e documentação |
| Backend de mercado | 18–21 | API NestJS com módulos, ORM, migrações, cache e testes de integração |
| Frontend | 22–26 | aplicação React/Next ou Vue com rotas, formulários, estado e acessibilidade |
| Full stack e deploy | 27–30 | produto integrado, CI, observabilidade básica e deploy documentado |
| Preparação para vagas | 31–32 | portfólio, currículo técnico, simulações e revisão dos fundamentos |

## Ordem técnica recomendada

1. Termine os tópicos `01` a `24`, mas refaça os que errou sem consultar resposta.
2. Faça `25-typescript` e comece a testar com Vitest ou Jest.
3. Faça `26-node-puro` com SQLite/PostgreSQL; HTTP, SQL e autenticação precisam
   estar claros antes de NestJS.
4. Escolha uma trilha principal de frontend: React + Next é uma combinação comum
   para vagas; Vue é uma ótima segunda opção. Faça ao menos um exercício Vanilla.
5. Faça o Projeto 1 e o Projeto 2. Só então use NestJS no Projeto 3.

## O que uma vaga júnior/pleno espera que você demonstre

- JavaScript: escopo, closures, `this`, protótipos, event loop, promises e erros.
- TypeScript: `strict`, unions, narrowing, interfaces versus types, generics e
  tipos de dados vindos de API.
- Web: HTML semântico, CSS responsivo, acessibilidade de teclado, HTTP, CORS,
  cookies, segurança básica e performance.
- Backend: rotas, status HTTP, validação, autenticação, autorização, paginação,
  SQL, índices, migrações, logs e testes.
- Frontend: componentes, estado local/remoto, formulários, loading/erro/vazio,
  roteamento e consumo de API.
- Engenharia: Git, README útil, variáveis de ambiente, lint/format, CI e deploy.

## Checklist de entrega para cada projeto

- README com setup, decisões técnicas, endpoints/telas e limitações.
- `.env.example`, sem segredos no Git.
- Tratamento explícito de carregamento, vazio, erro e sucesso.
- Testes para regra de negócio e ao menos um fluxo crítico.
- Validação no cliente **e** no servidor; nunca confie no cliente.
- Acessível por teclado e responsivo em tela pequena.
- Histórico Git legível e uma demonstração publicada quando o projeto estiver maduro.

## Preparação para entrevista

Toda semana, escolha uma implementação sua e explique por 5 minutos: problema,
contrato da função/API, complexidade, trade-offs, testes e o que melhoraria.
Treine também: montar uma API de lista paginada, modelar relações SQL, depurar
uma promise rejeitada e construir um formulário acessível sem bibliotecas.
