let a = 10;
let b = 20;
console.log(`Antes: a = ${a}, b = ${b}.`);

const troca = a;
const troca2 = b;

a = troca2;
b = troca;

console.log(`Depois: a = ${a}, b = ${b}.`);
