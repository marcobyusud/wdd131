const currentYear = new Date().getFullYear();
document.querySelector("#anoatual").textContent = currentYear;
document.querySelector("#ultimaModificacao").textContent =
  `Última modificação: ${document.lastModified}`;

const temperatura = 26;
const velocidadeVento = 11;

function calcularSensacaoTermica(temp, vento) {
  return 13.12 + 0.6215 * temp - 11.37 * Math.pow(vento, 0.16) + 0.3965 * temp * Math.pow(vento, 0.16);
}

const sensacaoElemento = document.querySelector("#sensacao-termica");

if (temperatura <= 10 && velocidadeVento > 4.8) {
  const sensacao = calcularSensacaoTermica(temperatura, velocidadeVento);
  sensacaoElemento.textContent = `${sensacao.toFixed(1)} °C`;
} else {
  sensacaoElemento.textContent = "N/A";
}
