/* ==========================================================================
   AgroTech · main.js
   Comportamentos comuns às 5 páginas: tema claro/escuro, menu do celular,
   vídeo da Home, contadores, animação de entrada, ano do rodapé e o botão
   de voltar ao topo (usabilidade, Sprint 4).
   ========================================================================== */

const htmlElement = document.querySelector("html");
htmlElement.classList.add("js");

/* ---------- Tema claro / escuro (apostila Tailwind: variante dark) ---------- */
function salvarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {
    /* Navegação privada ou armazenamento bloqueado: segue sem salvar */
  }
}

function atualizarBotoesTema() {
  const escuro = htmlElement.classList.contains("dark");
  const botoes = document.querySelectorAll("[data-btn-tema]");
  botoes.forEach((botao) => {
    botao.setAttribute("aria-pressed", String(escuro));
    botao.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
    botao.setAttribute("title", escuro ? "Modo claro" : "Modo escuro");
  });
}

document.querySelectorAll("[data-btn-tema]").forEach((botao) => {
  botao.addEventListener("click", () => {
    htmlElement.classList.toggle("dark");
    salvarPreferencia("agrotech-tema", htmlElement.classList.contains("dark") ? "escuro" : "claro");
    atualizarBotoesTema();
  });
});
atualizarBotoesTema();

/* ---------- Menu do celular ---------- */
const btnMenu = document.getElementById("btn-menu");
const menuMobile = document.getElementById("menu-mobile");

function fecharMenu() {
  if (!btnMenu || !menuMobile) return;
  menuMobile.classList.add("hidden");
  btnMenu.setAttribute("aria-expanded", "false");
  btnMenu.setAttribute("aria-label", "Abrir menu");
}

if (btnMenu && menuMobile) {
  btnMenu.addEventListener("click", () => {
    const aberto = btnMenu.getAttribute("aria-expanded") === "true";
    if (aberto) {
      fecharMenu();
    } else {
      menuMobile.classList.remove("hidden");
      btnMenu.setAttribute("aria-expanded", "true");
      btnMenu.setAttribute("aria-label", "Fechar menu");
    }
  });
  menuMobile.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) fecharMenu();
  });
}

/* ---------- Sombra no cabeçalho ao rolar ---------- */
const cabecalho = document.getElementById("cabecalho");
function sombraCabecalho() {
  if (cabecalho) cabecalho.classList.toggle("shadow-suave", window.scrollY > 8);
}
window.addEventListener("scroll", sombraCabecalho, { passive: true });
sombraCabecalho();

/* ---------- Botão "voltar ao topo" ----------
   Aparece depois que a pessoa rola um bom pedaço da página */
const btnTopo = document.getElementById("btn-topo");
function mostrarBotaoTopo() {
  if (!btnTopo) return;
  const longe = window.scrollY > 700;
  btnTopo.classList.toggle("opacity-0", !longe);
  btnTopo.classList.toggle("translate-y-3", !longe);
  btnTopo.classList.toggle("pointer-events-none", !longe);
  btnTopo.tabIndex = longe ? 0 : -1;
}
if (btnTopo) {
  btnTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0 });
    /* Leva o foco do teclado para o início, junto com a rolagem */
    document.querySelector("#cabecalho a").focus({ preventScroll: true });
  });
  window.addEventListener("scroll", mostrarBotaoTopo, { passive: true });
  mostrarBotaoTopo();
}

/* ---------- Ano atual no rodapé (objeto Date) ---------- */
const spanAno = document.getElementById("ano");
if (spanAno) spanAno.textContent = new Date().getFullYear();

/* ---------- Pitch Vídeo (Home) ----------
   O vídeo é incorporado a partir do link do botão #link-video. */
function extrairIdYoutube(url) {
  const padroes = [
    /[?&]v=([\w-]{11})(?![\w-])/,
    /youtu\.be\/([\w-]{11})(?![\w-])/,
    /\/embed\/([\w-]{11})(?![\w-])/,
    /\/shorts\/([\w-]{11})(?![\w-])/,
  ];
  for (let i = 0; i < padroes.length; i++) {
    const resultado = url.match(padroes[i]);
    if (resultado) return resultado[1];
  }
  return null;
}

const linkVideo = document.getElementById("link-video");
const moldura = document.getElementById("moldura-video");
if (linkVideo && moldura) {
  const id = extrairIdYoutube(linkVideo.getAttribute("href") || "");
  if (id && window.location.protocol === "file:") {
    /* Página aberta direto do disco (file://): o YouTube não carrega o player
       incorporado sem "referrer" (erro 153), então a capa vira um link. */
    const capa = document.createElement("a");
    capa.href = linkVideo.href;
    capa.target = "_blank";
    capa.rel = "noopener";
    capa.className = "group absolute inset-0 grid place-items-center";
    capa.setAttribute("aria-label", "Assistir ao Pitch Vídeo da Sprint 4 no YouTube (abre em nova aba)");
    capa.innerHTML = `
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" class="absolute inset-0 size-full object-cover opacity-80 transition group-hover:opacity-100" onerror="this.remove()">
      <span class="relative grid size-20 place-items-center rounded-full bg-trigo-400 text-floresta-900 shadow-suave transition group-hover:scale-110">
        <svg class="size-9 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>
      </span>
      <span class="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-floresta-900/85 px-4 py-1.5 text-sm font-bold whitespace-nowrap text-campo-50">Clique para assistir no YouTube</span>`;
    moldura.replaceChildren(capa);
  } else if (id) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    iframe.title = "Pitch Vídeo AgroTech da Sprint 4: testes do Fale Conosco e calculadora de irrigação";
    iframe.className = "absolute inset-0 size-full";
    iframe.setAttribute("allow", "accelerometer; encrypted-media; gyroscope; picture-in-picture");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.setAttribute("allowfullscreen", "");
    iframe.loading = "lazy";
    moldura.replaceChildren(iframe);
  }
}

/* ---------- Contadores dos números (Home e Sobre) ---------- */
function formatarNumero(valor, casas) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function animarContador(elemento) {
  const alvo = parseFloat(elemento.dataset.contar);
  const casas = parseInt(elemento.dataset.casas || "0", 10);
  const duracao = 1200;
  const inicio = performance.now();
  const passo = (agora) => {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const suavizado = 1 - Math.pow(1 - progresso, 3);
    elemento.textContent = formatarNumero(alvo * suavizado, casas);
    if (progresso < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

/* ---------- Animação de entrada ao rolar ---------- */
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const elementosRevelar = document.querySelectorAll(".revelar");
const contadores = document.querySelectorAll("[data-contar]");

if ("IntersectionObserver" in window && !reduzirMovimento) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visivel");
        if (entrada.target.dataset.contar) animarContador(entrada.target);
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );
  elementosRevelar.forEach((el) => observador.observe(el));
  contadores.forEach((el) => observador.observe(el));
} else {
  elementosRevelar.forEach((el) => el.classList.add("visivel"));
}
