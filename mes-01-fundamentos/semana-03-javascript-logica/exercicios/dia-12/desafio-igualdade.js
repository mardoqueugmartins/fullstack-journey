console.log(5 == "5", 5 === "5"); // true/false
console.log(0 == false, 0 === false); // true/false
console.log(null == undefined, null === undefined); // true/false

// Vou usar sempre '===' porque ele compara valor e tipo; o '==' converte os tipos sozinho e pode dar true onde não devia (5 == "5").
