/*
  Exercício: Simulador de Saque Bancário
  Nível: Difícil
  Tópico: if

  Peça ao usuário o valor do saque e o saldo disponível. Verifique se é possível
  realizar o saque e informe: - Saque realizado com sucesso - Saldo insuficiente -
  Valor de saque inválido (negativo ou zero)
*/

// Escreva sua solução aqui
const bank = (saque, saldo) => {
  if(saque > saldo){
    console.log("Saldo insuficiente")
  } else if (saque = saldo) {
    console.log("Saque invalido")
  } else {
    console.log("saque aprovado")
  }
}


bank(100, 50)