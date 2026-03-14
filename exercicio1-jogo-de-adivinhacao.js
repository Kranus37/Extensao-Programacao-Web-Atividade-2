let numeroSecreto = Math.floor(Math.random() * 20) + 1;
let chute;

while (true) {
  chute = Number(prompt("Tenta adivinhar o número de 1 a 20"));

  if (chute === numeroSecreto) {
    console.log("Você acertou. O número era", numeroSecreto);
    break;
  } else if (chute < numeroSecreto) {
    console.log("O número é maior");
  } else {
    console.log("O número é menor");
  }
}
