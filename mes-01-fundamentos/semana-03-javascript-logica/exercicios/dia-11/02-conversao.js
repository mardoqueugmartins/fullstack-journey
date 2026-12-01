const texto = "42";
console.log(texto + 8); // "42" + 8 dá 428 porque quando um dos lados é texto o JS não soma, ele junta tudo.

const numero = Number(texto);
console.log(numero + 8);
