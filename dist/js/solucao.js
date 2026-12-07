/* ==========================================================================
   AgroTech · solucao.js
   Fluxograma interativo: cada etapa é um botão que mostra seus detalhes.
   Usa o array ETAPAS_FLUXO definido em dados.js.
   ========================================================================== */

const nosFluxo = document.getElementsByClassName("no-fluxo");
const painelNumero = document.getElementById("detalhe-numero");
const painelTitulo = document.getElementById("detalhe-titulo");
const painelResumo = document.getElementById("detalhe-resumo");
const painelTexto = document.getElementById("detalhe-texto");
const painelLista = document.getElementById("detalhe-lista");
const btnAnterior = document.getElementById("etapa-anterior");
const btnProxima = document.getElementById("etapa-proxima");

let indiceAtual = 0;

function buscarIndice(id) {
  return ETAPAS_FLUXO.findIndex((etapa) => etapa.id === id);
}

function mostrarEtapa(indice, rolarAtePainel) {
  if (indice < 0 || indice >= ETAPAS_FLUXO.length) return;
  indiceAtual = indice;
  const etapa = ETAPAS_FLUXO[indice];

  painelNumero.textContent = `Etapa ${indice + 1} de ${ETAPAS_FLUXO.length}`;
  painelTitulo.textContent = etapa.titulo;
  painelResumo.textContent = etapa.resumo;
  painelTexto.textContent = etapa.detalhe;

  let itensHtml = "";
  for (let i = 0; i < etapa.itens.length; i++) {
    itensHtml += `<li class="flex gap-2"><span class="mt-2 size-1.5 shrink-0 rounded-full bg-trigo-400" aria-hidden="true"></span><span>${etapa.itens[i]}</span></li>`;
  }
  painelLista.innerHTML = itensHtml;

  for (let i = 0; i < nosFluxo.length; i++) {
    const ativo = nosFluxo[i].dataset.etapa === etapa.id;
    nosFluxo[i].setAttribute("aria-pressed", String(ativo));
  }

  btnAnterior.disabled = indice === 0;
  btnProxima.disabled = indice === ETAPAS_FLUXO.length - 1;

  /* No celular o painel fica abaixo do fluxograma: rola até ele */
  if (rolarAtePainel && window.innerWidth < 1024) {
    document.getElementById("detalhe-etapa").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

for (let i = 0; i < nosFluxo.length; i++) {
  nosFluxo[i].addEventListener("click", () => {
    mostrarEtapa(buscarIndice(nosFluxo[i].dataset.etapa), true);
  });
}

btnAnterior.addEventListener("click", () => mostrarEtapa(indiceAtual - 1, false));
btnProxima.addEventListener("click", () => mostrarEtapa(indiceAtual + 1, false));

mostrarEtapa(0, false);

/* Diálogo com a imagem original do fluxograma (elemento <dialog> do HTML5) */
const dialogo = document.getElementById("dialogo-fluxograma");
const btnAbrirOriginal = document.getElementById("abrir-fluxograma");
if (dialogo && btnAbrirOriginal && typeof dialogo.showModal === "function") {
  btnAbrirOriginal.addEventListener("click", (evento) => {
    evento.preventDefault();
    dialogo.showModal();
  });
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });
}
