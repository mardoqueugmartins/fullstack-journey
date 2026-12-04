// Objetivo: somar os números de 1 a 10 e dizer se a soma é par ou ímpar.
// Resultado esperado: A soma de 1 a 10 é 55 e ela é ímpar.

let soma = 0;

for (let i = 1; i <= 10; i++) {
  // Bug 1: "< 10" vai até 9 e para, então eu adicionei "=", assim ele vai até 10.
  soma += i; // Bug 2: "soma = i" substituía a soma pelo i a cada volta; com "+=" ele acumula.
}

let tipo;
if (soma % 2 === 0) {
  // Bug 3: "% 2 === 1" vai dar impar, preciso que der par, então troquei por "% 2 === 0"
  tipo = "par";
} else {
  tipo = "ímpar";
}

console.log(`A soma de 1 a 10 é ${soma} e ela é ${tipo}.`);
