const preco = 99.9;
const desconto = 0.15;
const valorDesconto = preco * desconto;
const precoFinal = preco - valorDesconto;
console.log(
  `De R$ ${preco} por R$ ${precoFinal.toFixed(2)} (economia de R$ ${valorDesconto.toFixed(2)})`,
);
