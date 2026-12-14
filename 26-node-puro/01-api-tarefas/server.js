/*
  Exercício: API de tarefas com node:http

  Implemente sem Express/Fastify.

  Rotas:
  GET    /health
  GET    /tasks?status=todo|doing|done&page=1&limit=20
  POST   /tasks
  PATCH  /tasks/:id
  DELETE /tasks/:id

  Contrato de Task:
  { id, title, status, createdAt, updatedAt }

  Critérios: JSON em toda resposta, status HTTP correto, limite máximo de
  payload, validação de query/body, erro padronizado e nenhuma exceção não tratada.
*/

const http = require('node:http');
const { randomUUID } = require('node:crypto');

const tasks = [];

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function notImplemented(response) {
  sendJson(response, 501, {
    error: { code: 'not_implemented', message: 'Implemente este endpoint.' },
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === 'GET' && url.pathname === '/health') {
    return sendJson(response, 200, { status: 'ok', uptime: process.uptime() });
  }

  // TODO: extraia cada rota em funções pequenas e testáveis.
  // Use `randomUUID()` ao criar tarefas; `tasks` só deve ser usado nesta primeira etapa.
  return notImplemented(response);
});

server.listen(3000, () => {
  console.log('API de exercícios em http://localhost:3000');
});
