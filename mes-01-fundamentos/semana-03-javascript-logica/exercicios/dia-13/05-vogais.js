const frase = "Programar é aprender a pensar";
const vogais = "aeiouáéíóúâêôãõà";
let contador = 0;

for (const letra of frase.toLowerCase()) {
  if (vogais.includes(letra)) {
    contador++;
  }
}

console.log(contador);
