let soma = 0;
for (let i = 0; i <= 1000; i++) {
  if (i % 2 === 0) {
    soma += i;
  }
}

let soma2 = 0;
for (let i = 0; i <= 1000; i += 2) {
  soma2 += i;
}

console.log(soma);
console.log(soma2);
