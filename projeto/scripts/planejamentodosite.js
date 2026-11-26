const anoAtualElemento = document.querySelector("#anoatual");
const ultimaModificacaoElemento = document.querySelector("#ultimaModificacao");

if (anoAtualElemento) {
  anoAtualElemento.textContent = new Date().getFullYear();
}

if (ultimaModificacaoElemento) {
  ultimaModificacaoElemento.textContent = `Última modificação: ${document.lastModified}`;
}
