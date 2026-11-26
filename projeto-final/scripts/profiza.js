const CHAVE_CADASTROS = "profizaCadastros";

const categoriasServico = [
  {
    id: "Elétrica",
    titulo: "Elétrica",
    descricao: "Chuveiros, tomadas, disjuntores e instalações residenciais."
  },
  {
    id: "Hidráulica",
    titulo: "Hidráulica",
    descricao: "Vazamentos, torneiras, registros e manutenção de encanamentos."
  },
  {
    id: "Reformas",
    titulo: "Reformas e Pintura",
    descricao: "Pintura, pisos, gesso e pequenos reparos para sua casa."
  },
  {
    id: "Tecnologia",
    titulo: "Tecnologia e Suporte",
    descricao: "Computadores, Wi-Fi, backup e câmeras de segurança."
  }
];

function atualizarRodape() {
  const anoAtual = document.querySelector("#anoatual");
  const ultimaModificacao = document.querySelector("#ultimaModificacao");

  if (anoAtual) {
    anoAtual.textContent = `${new Date().getFullYear()}`;
  }

  if (ultimaModificacao) {
    ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
  }
}

function configurarMenu() {
  const botaoMenu = document.querySelector("#botaoMenu");
  const navegacao = document.querySelector("#navegacaoPrincipal");

  if (!botaoMenu || !navegacao) {
    return;
  }

  botaoMenu.addEventListener("click", () => {
    const aberto = navegacao.classList.toggle("aberta");
    botaoMenu.textContent = aberto ? `×` : `☰`;
    botaoMenu.setAttribute("aria-expanded", `${aberto}`);
    botaoMenu.setAttribute("aria-label", aberto ? `Fechar menu` : `Abrir menu`);
  });
}

function obterCadastros() {
  const salvo = localStorage.getItem(CHAVE_CADASTROS);
  if (!salvo) {
    return [];
  }

  try {
    const dados = JSON.parse(salvo);
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvarCadastros(lista) {
  localStorage.setItem(CHAVE_CADASTROS, JSON.stringify(lista));
}

function renderizarCategoriasInicio() {
  const grade = document.querySelector("#gradeCategorias");
  if (!grade) {
    return;
  }

  const cardsHtml = categoriasServico.map((categoria) => {
    const parametro = encodeURIComponent(categoria.id);
    return `
      <a class="card-categoria" href="cadastro.html?categoria=${parametro}">
        <h3>${categoria.titulo}</h3>
        <p>${categoria.descricao}</p>
      </a>
    `;
  });

  grade.innerHTML = cardsHtml.join(``);
}

function mostrarResumoInicio() {
  const resumoElemento = document.querySelector("#resumoInicio");
  if (!resumoElemento) {
    return;
  }

  const cadastros = obterCadastros();
  const totalCategorias = categoriasServico.length;

  if (cadastros.length > 0) {
    resumoElemento.textContent = `Atendimento em ${totalCategorias} áreas principais em Bauru-SP · Você já enviou ${cadastros.length} registro(s) neste navegador.`;
  } else {
    resumoElemento.textContent = `Atendimento em ${totalCategorias} áreas principais em Bauru-SP diretamente pelo WhatsApp.`;
  }
}

function preencherSelectCategorias() {
  const selectCategoria = document.querySelector("#categoriaServico");
  if (!selectCategoria) {
    return;
  }

  categoriasServico.forEach((categoria) => {
    const option = document.createElement("option");
    option.value = categoria.id;
    option.textContent = `${categoria.titulo}`;
    selectCategoria.appendChild(option);
  });
}

function atualizarTextoBotao(tipo) {
  const botaoEnviar = document.querySelector("#botaoEnviar");
  if (!botaoEnviar) {
    return;
  }

  botaoEnviar.value =
    tipo === "orcamento"
      ? `Solicitar Orçamento`
      : `Cadastrar como Profissional`;
}

function renderizarHistoricoCadastros() {
  const listaElemento = document.querySelector("#listaHistorico");
  const contadorElemento = document.querySelector("#contadorCadastros");

  if (!listaElemento || !contadorElemento) {
    return;
  }

  const registros = obterCadastros();
  const totalProfissionais = registros.filter((item) => item.tipo === "profissional").length;
  const totalOrcamentos = registros.filter((item) => item.tipo === "orcamento").length;

  contadorElemento.textContent = `Total de envios salvos: ${registros.length} (${totalProfissionais} cadastro(s) e ${totalOrcamentos} orçamento(s))`;

  if (registros.length === 0) {
    listaElemento.innerHTML = `<li class="item-historico">Nenhum cadastro ou solicitação enviado ainda.</li>`;
    return;
  }

  const itensHtml = registros.map((item) => {
    const rotuloTipo =
      item.tipo === "profissional"
        ? `Cadastro de Profissional`
        : `Solicitação de Orçamento`;

    return `
      <li class="item-historico">
        <p><strong>${rotuloTipo}</strong> — ${item.data}</p>
        <p><strong>Nome:</strong> ${item.nome} · <strong>Categoria:</strong> ${item.categoria}</p>
        <p><strong>Bairro:</strong> ${item.bairro}</p>
      </li>
    `;
  });

  listaElemento.innerHTML = itensHtml.join(``);
}

function iniciarFormulario() {
  const formulario = document.querySelector("#formularioProfiza");
  if (!formulario) {
    return;
  }

  preencherSelectCategorias();

  const radiosTipo = document.querySelectorAll('input[name="tipoSolicitacao"]');
  const selectCategoria = document.querySelector("#categoriaServico");
  const caixaMensagem = document.querySelector("#mensagemConfirmacao");
  const botaoLimpar = document.querySelector("#limparHistorico");

  const params = new URLSearchParams(window.location.search);
  const tipoUrl = params.get("tipo");
  const categoriaUrl = params.get("categoria");

  if (tipoUrl === "orcamento") {
    const radioOrcamento = document.querySelector("#tipoOrcamento");
    if (radioOrcamento) {
      radioOrcamento.checked = true;
      atualizarTextoBotao("orcamento");
    }
  }

  if (categoriaUrl && selectCategoria) {
    const existeCategoria = categoriasServico.some((item) => item.id === categoriaUrl);
    if (existeCategoria) {
      selectCategoria.value = categoriaUrl;
    }
  }

  radiosTipo.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        atualizarTextoBotao(radio.value);
      }
    });
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const tipoSelecionado = formulario.querySelector('input[name="tipoSolicitacao"]:checked');
    const nome = document.querySelector("#nomeCompleto").value.trim();
    const whatsapp = document.querySelector("#telefoneWhatsapp").value.trim();
    const bairro = document.querySelector("#bairroBauru").value;
    const categoria = selectCategoria.value;
    const descricao = document.querySelector("#descricaoServico").value.trim();

    if (!tipoSelecionado || !nome || !whatsapp || !bairro || !categoria || !descricao) {
      return;
    }

    const novoRegistro = {
      id: `cad-${Date.now()}`,
      tipo: tipoSelecionado.value,
      nome,
      whatsapp,
      bairro,
      categoria,
      descricao,
      data: new Date().toLocaleDateString("pt-BR")
    };

    const registrosAtuais = obterCadastros();
    salvarCadastros([novoRegistro, ...registrosAtuais]);

    if (caixaMensagem) {
      caixaMensagem.hidden = false;
      if (novoRegistro.tipo === "profissional") {
        caixaMensagem.innerHTML = `<p><strong>Cadastro recebido, ${novoRegistro.nome}!</strong> Seus dados de <strong>${novoRegistro.categoria}</strong> em Bauru foram registrados com sucesso.</p>`;
      } else {
        caixaMensagem.innerHTML = `<p><strong>Solicitação enviada, ${novoRegistro.nome}!</strong> Registramos seu pedido de <strong>${novoRegistro.categoria}</strong> para o bairro <strong>${novoRegistro.bairro}</strong>.</p>`;
      }
    }

    formulario.reset();
    atualizarTextoBotao("profissional");
    renderizarHistoricoCadastros();
  });

  if (botaoLimpar) {
    botaoLimpar.addEventListener("click", () => {
      localStorage.removeItem(CHAVE_CADASTROS);
      if (caixaMensagem) {
        caixaMensagem.hidden = true;
      }
      renderizarHistoricoCadastros();
    });
  }

  renderizarHistoricoCadastros();
}

atualizarRodape();
configurarMenu();
renderizarCategoriasInicio();
mostrarResumoInicio();
iniciarFormulario();
