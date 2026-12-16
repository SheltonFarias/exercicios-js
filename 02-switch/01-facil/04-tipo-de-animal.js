/*
  Exercício: Tipo de Animal
  Nível: Fácil
  Tópico: Switch

  Peça o nome de um animal (gato, cachorro, peixe, etc.). Mostre se ele é um
  **mamífero**, **réptil**, **ave** ou **outro**, usando `switch`.
*/

// Escreva sua solução aqui
const animal = "aranha";

switch (animal) {
  case "gato":
    console.log("mamifero");
    break;
  case "cachorro":
    console.log("mamifero");
    break;
  case "peixe":
    console.log("Cordados ");
    break;
  case "largato":
    console.log("réptil");
    break;
  case "aranha":
    console.log("aracnídeo");
    break;
  default:
    console.log("Animal não identificado");
}
