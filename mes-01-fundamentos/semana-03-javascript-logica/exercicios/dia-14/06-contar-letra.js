const frase = "A arara amarela adora abacaxi";
const letra = "a";
let contador = 0;

// Percorre cada caractere da frase, já em minúsculas, para contar o "A" também
for (const caractere of frase.toLowerCase()) {
  // Se o caractere for igual à letra procurada, soma 1
  if (caractere === letra) {
    contador++;
  }
}

console.log(`A letra "${letra}" aparece ${contador} vezes.`);
