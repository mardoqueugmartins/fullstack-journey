const valorCompra = 350;
let percentual;

if (valorCompra >= 500) {
  percentual = 0.15;
} else if (valorCompra >= 300) {
  percentual = 0.1;
} else if (valorCompra >= 100) {
  percentual = 0.05;
} else {
  percentual = 0;
}

const valorDesconto = valorCompra * percentual;
const valorFinal = valorCompra - valorDesconto;

console.log(
  `Compra de R$ ${valorCompra.toFixed(2)}: desconto de ${percentual * 100}% (R$ ${valorDesconto.toFixed(2)}). Valor final R$ ${valorFinal.toFixed(2)}`,
);
