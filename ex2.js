// Criando o objeto com sabores e preços
const cardapio = {
  chocolate: 10.50,
  morango: 9.00,
  baunilha: 8.50,
  pistache: 15.00,
  brownie: 12.00
};

// Utilizando o for...in para percorrer as chaves do objeto
for (const sabor in cardapio) {
  
  // Exibindo a mensagem formatada
  console.log("O sabor " + sabor + " custa R$ " + cardapio[sabor]);
  // Pegamos o valor correspondente à chave usando a notação de colchetes
}