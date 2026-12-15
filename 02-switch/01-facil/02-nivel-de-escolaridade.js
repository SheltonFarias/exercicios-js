/*
  Exercício: Nível de Escolaridade
  Nível: Fácil
  Tópico: Switch

  Peça ao usuário para digitar uma letra correspondente ao seu nível de
  escolaridade: - `F`: Fundamental - `M`: Médio - `S`: Superior Mostre a descrição
  conforme a letra escolhida.
*/

// Escreva sua solução aqui
const level = "S"

switch (level) {
  case "F":
    console.log("Nivel Fundamental")
    break;
  case "M":
    console.log("Nivel Médio")
    break;
  case "S":
    console.log("Nível Superior")
    break
  default:
    console.log("Desculpa, nivel não encontrado")
}