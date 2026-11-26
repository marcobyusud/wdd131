const produtos = [
  { id: "fc-1888", nome: "capacitor de fluxo" },
  { id: "fc-2050", nome: "fios elétricos" },
  { id: "fs-1987", nome: "circuitos de tempo" },
  { id: "ac-2000", nome: "reator de baixa tensão" },
  { id: "jj-1969", nome: "equalizador de distorção" }
];

function atualizarContadorAvaliacoes() {
  const chaveStorage = "contadorAvaliacoes";
  const contagemAtual = Number(localStorage.getItem(chaveStorage)) || 0;
  const novaContagem = contagemAtual + 1;
  localStorage.setItem(chaveStorage, String(novaContagem));

  const elementoContador = document.querySelector("#contadorAvaliacoes");
  if (elementoContador) {
    elementoContador.textContent = `${novaContagem}`;
  }
}

function formatarData(dataIso) {
  if (!dataIso) {
    return "Não informada";
  }

  const partes = dataIso.split("-");
  if (partes.length === 3) {
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  return dataIso;
}

function exibirResumoAvaliacao() {
  const container = document.querySelector("#resumoAvaliacao");
  if (!container) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const produtoId = params.get("produto");

  if (!produtoId) {
    container.hidden = true;
    return;
  }

  const produtoEncontrado = produtos.find((item) => item.id === produtoId);
  const nomeProduto = produtoEncontrado ? produtoEncontrado.nome : produtoId;
  const classificacao = Number(params.get("classificacao")) || 0;
  const estrelas = classificacao > 0 ? `${"★".repeat(classificacao)} (${classificacao}/5)` : "Não informada";
  const dataInstalacao = formatarData(params.get("dataInstalacao"));
  const recursos = params.getAll("recursos");
  const avaliacaoEscrita = (params.get("avaliacaoEscrita") || "").trim();
  const nomeUsuario = (params.get("nomeUsuario") || "").trim();

  const titulo = document.createElement("h3");
  titulo.textContent = "Resumo da sua avaliação";

  const lista = document.createElement("ul");
  lista.classList.add("summary-list");

  const itens = [
    { rotulo: "Produto", valor: nomeProduto },
    { rotulo: "Classificação", valor: estrelas },
    { rotulo: "Data de Instalação", valor: dataInstalacao },
    { rotulo: "Recursos Úteis", valor: recursos.length > 0 ? recursos.join(", ") : "Nenhum selecionado" },
    { rotulo: "Avaliação Escrita", valor: avaliacaoEscrita || "Não informada" },
    { rotulo: "Nome", valor: nomeUsuario || "Anônimo" }
  ];

  itens.forEach((item) => {
    const li = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = `${item.rotulo}: `;
    li.append(strong, document.createTextNode(item.valor));
    lista.appendChild(li);
  });

  container.append(titulo, lista);
}

function atualizarRodape() {
  const anoAtual = document.querySelector("#anoatual");
  const ultimaModificacao = document.querySelector("#ultimaModificacao");

  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  if (ultimaModificacao) {
    ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
  }
}

atualizarContadorAvaliacoes();
exibirResumoAvaliacao();
atualizarRodape();
