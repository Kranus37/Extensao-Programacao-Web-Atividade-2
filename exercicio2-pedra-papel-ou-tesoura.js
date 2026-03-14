let escolhaUsuario = prompt("Escolha pedra, papel ou tesoura").toLowerCase();

let opcoes = ["pedra", "papel", "tesoura"];
let escolhaComputador = opcoes[Math.floor(Math.random() * 3)];

console.log("Você escolheu:", escolhaUsuario);
console.log("O computador escolheu:", escolhaComputador);

if (escolhaUsuario === escolhaComputador) {
  console.log("Deu empate");
} else if (
  (escolhaUsuario === "pedra" && escolhaComputador === "tesoura") ||
  (escolhaUsuario === "papel" && escolhaComputador === "pedra") ||
  (escolhaUsuario === "tesoura" && escolhaComputador === "papel")
) {
  console.log("Você ganhou");
} else {
  console.log("O computador ganhou");
}
