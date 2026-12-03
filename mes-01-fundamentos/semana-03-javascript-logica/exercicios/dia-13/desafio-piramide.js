const altura = 4;

for (let i = 1; i <= altura; i++) {
  const espacos = altura - i;
  const asteriscos = 2 * i - 1;
  console.log(" ".repeat(espacos) + "*".repeat(asteriscos));
}
