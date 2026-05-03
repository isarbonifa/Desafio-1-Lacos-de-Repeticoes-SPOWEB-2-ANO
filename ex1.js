// Criando um array com alguns números para testar
const numeros = [2, 7, 12, 15, 20, 33];

// Utilizando o laço for...of para percorrer o array
for (const num of numeros) {
  // Verificamos se o resto da divisão por 2 é zero (par)
  if (num % 2 === 0) {
    console.log("O número " + num + " é par");
  } else {
    console.log("O número " + num + " é ímpar");
  }
}