/*
  Exercício: Sinal de Trânsito
  Nível: Fácil
  Tópico: Switch

  Solicite ao usuário uma cor (vermelho, amarelo ou verde). Com base na cor,
  informe a ação: - Vermelho → "Pare" - Amarelo → "Atenção" - Verde → "Siga"
*/

// Escreva sua solução aqui
const color = "amarelo"

switch (color) {
  case "vermelho":
    console.log("Pare")
    break;
  case "amarelo":
    console.log("Atenção")
    break;
  case "Verde":
    console.log("Siga")
    break;
}


