const dia = "Segunda-feira";

switch (dia.toLocaleLowerCase()) {
  case "segunda-feira":
  case "terça-feira":
  case "quarta-feira":
  case "quinta-feira":
  case "sexta-feira":
    console.log(`${dia} é dia útil.`);
    break;
  case "sábado":
  case "domingo":
    console.log(`${dia} é final de semana.`);
    break;
  default:
    console.log(`Dia inválido.`);
}
