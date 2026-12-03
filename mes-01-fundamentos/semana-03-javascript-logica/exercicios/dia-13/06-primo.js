const numero = 12;
let ehPrimo = true;

if (numero < 2) {
  ehPrimo = false;
}

for (let i = 2; i < numero; i++) {
  if (numero % i === 0) {
    ehPrimo = false;
    break;
  }
}

if (ehPrimo) {
  console.log(`${numero} é primo.`);
} else {
  console.log(`${numero} não é primo.`);
}
