let n = Number(prompt("Digite a quantidade de termos"));
let termo = "";
let soma = 0;
let sequencia = "";

for (let i = 1; i <= n; i++) {
  termo += "1";
  soma += Number(termo);

  if (i < n) {
    sequencia += termo + " + ";
  } else {
    sequencia += termo;
  }
}

console.log(sequencia);
console.log("Resultado da soma:", soma);
