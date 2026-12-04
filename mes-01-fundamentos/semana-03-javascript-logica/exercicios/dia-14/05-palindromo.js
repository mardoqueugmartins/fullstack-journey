const palavra = "Arara";
const minuscula = palavra.toLowerCase();
let resultado = "";

for (let i = minuscula.length - 1; i >= 0; i--) {
  resultado += minuscula[i];
}

let tipo;
if (resultado === minuscula) {
  tipo = `${palavra} é palíndromo.`;
} else {
  tipo = `${palavra} não é palíndromo.`;
}

console.log(tipo);
