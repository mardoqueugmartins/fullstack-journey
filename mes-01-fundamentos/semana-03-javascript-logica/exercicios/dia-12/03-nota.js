const nota = 0;

if (nota < 0 || nota > 100) {
  console.log(`Nota inválida.`);
} else if (nota >= 90) {
  console.log(`${nota} é A.`);
} else if (nota >= 70) {
  console.log(`${nota} é B.`);
} else if (nota >= 50) {
  console.log(`${nota} é C.`);
} else {
  console.log(`${nota} é D.`);
}
