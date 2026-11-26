const currentYear = new Date().getFullYear();
document.querySelector("#anoatual").textContent = currentYear;
document.querySelector("#ultimaModificacao").textContent =
  `Última modificação: ${document.lastModified}`;

const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#primaryNavigation");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.textContent = isOpen ? "×" : "☰";
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

const templos = [
  {
    nomeDoTemplo: "Aba Nigeria",
    localizacao: "Aba, Nigéria",
    consagracao: "2005, 7 de agosto",
    area: 11500,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Manti Utah",
    localizacao: "Manti, Utah, Estados Unidos",
    consagracao: "1888, 21 de maio",
    area: 74792,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Payson Utah",
    localizacao: "Payson, Utah, Estados Unidos",
    consagracao: "2015, 7 de junho",
    area: 96630,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Yigo Guam",
    localizacao: "Yigo, Guam",
    consagracao: "2020, 2 de maio",
    area: 6861,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    nomeDoTemplo: "Washington D.C.",
    localizacao: "Kensington, Maryland, Estados Unidos",
    consagracao: "1974, 19 de novembro",
    area: 156558,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    nomeDoTemplo: "Lima Peru",
    localizacao: "Lima, Peru",
    consagracao: "1986, 10 de janeiro",
    area: 9600,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Cidade do México, México",
    localizacao: "Cidade do México, México",
    consagracao: "1983, 2 de dezembro",
    area: 116642,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Salt Lake Utah",
    localizacao: "Salt Lake City, Utah, Estados Unidos",
    consagracao: "1893, 6 de abril",
    area: 382207,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/salt-lake-temple/salt-lake-temple-75244-main.jpg"
  },
  {
    nomeDoTemplo: "São Paulo Brasil",
    localizacao: "São Paulo, Brasil",
    consagracao: "1978, 30 de outubro",
    area: 59246,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/sao-paulo-brazil-temple/sao-paulo-brazil-temple-9042.jpg"
  },
  {
    nomeDoTemplo: "Campinas Brasil",
    localizacao: "Campinas, São Paulo, Brasil",
    consagracao: "2002, 17 de maio",
    area: 48100,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/campinas-brazil-temple/campinas-brazil-temple-6012-main.jpg"
  }
];

const templeGrid = document.querySelector("#templeGrid");
const galleryHeading = document.querySelector("#galeria");
const navLinks = document.querySelectorAll("#primaryNavigation a");

function obterAnoConsagracao(consagracao) {
  return parseInt(consagracao.split(",")[0], 10);
}

function criarCartoesDeTemplos(listaTemplos) {
  templeGrid.innerHTML = "";

  listaTemplos.forEach((templo) => {
    const card = document.createElement("section");
    card.classList.add("temple-card");

    const title = document.createElement("h2");
    title.textContent = templo.nomeDoTemplo;

    const location = document.createElement("p");
    location.innerHTML = `<span class="label">Localização:</span> ${templo.localizacao}`;

    const dedicated = document.createElement("p");
    dedicated.innerHTML = `<span class="label">Consagração:</span> ${templo.consagracao}`;

    const area = document.createElement("p");
    area.innerHTML = `<span class="label">Tamanho:</span> ${templo.area.toLocaleString("pt-BR")} pés quadrados`;

    const image = document.createElement("img");
    image.src = templo.urlDaImagem;
    image.alt = `Templo ${templo.nomeDoTemplo}`;
    image.loading = "lazy";
    image.width = 400;
    image.height = 250;

    card.append(title, location, dedicated, area, image);
    templeGrid.appendChild(card);
  });
}

function atualizarNavegacaoAtiva(linkAtivo, titulo) {
  navLinks.forEach((link) => link.classList.remove("active"));
  linkAtivo.classList.add("active");
  galleryHeading.textContent = titulo;

  if (navigation.classList.contains("open")) {
    navigation.classList.remove("open");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  }
}

document.querySelector("#nav-home").addEventListener("click", (event) => {
  event.preventDefault();
  atualizarNavegacaoAtiva(event.currentTarget, "Página Inicial");
  criarCartoesDeTemplos(templos);
});

document.querySelector("#nav-old").addEventListener("click", (event) => {
  event.preventDefault();
  atualizarNavegacaoAtiva(event.currentTarget, "Antigos");
  criarCartoesDeTemplos(
    templos.filter((templo) => obterAnoConsagracao(templo.consagracao) < 1900)
  );
});

document.querySelector("#nav-new").addEventListener("click", (event) => {
  event.preventDefault();
  atualizarNavegacaoAtiva(event.currentTarget, "Novos");
  criarCartoesDeTemplos(
    templos.filter((templo) => obterAnoConsagracao(templo.consagracao) > 2000)
  );
});

document.querySelector("#nav-large").addEventListener("click", (event) => {
  event.preventDefault();
  atualizarNavegacaoAtiva(event.currentTarget, "Grandes");
  criarCartoesDeTemplos(templos.filter((templo) => templo.area > 90000));
});

document.querySelector("#nav-small").addEventListener("click", (event) => {
  event.preventDefault();
  atualizarNavegacaoAtiva(event.currentTarget, "Pequenos");
  criarCartoesDeTemplos(templos.filter((templo) => templo.area < 10000));
});

criarCartoesDeTemplos(templos);
