/*
  Exercício: lista acessível

  Implemente adicionar, concluir, excluir, filtro por status e persistência em
  localStorage. Ao excluir, devolva o foco a um elemento previsível. Não use
  innerHTML com texto informado pela pessoa usuária.
*/

const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const list = document.querySelector('#task-list');
const feedback = document.querySelector('#feedback');

const tasks = [];

function render() {
  // TODO: construa elementos com document.createElement e limpe a lista antes.
  list.replaceChildren();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // TODO: valide, crie uma tarefa, persista e atualize `feedback`.
  feedback.textContent = 'Implemente o cadastro de tarefas.';
  titleInput.focus();
});

render();
