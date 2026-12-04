const input = require("fs").readFileSync("/dev/stdin", "utf8");
const lines = input.split("\n");

const raio = Number(lines[0]);
const area = 3.14159 * raio * raio;

console.log(`A=${area.toFixed(4)}`);
