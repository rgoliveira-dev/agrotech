/* ==========================================================================
   AgroTech · painel.js
   Protótipo da tela do produtor com dados SIMULADOS.
   Usa AREA_EXEMPLO, LEITURAS_SIMULADAS, IRRIGACOES_SIMULADAS,
   STATUS_HIDRICO e LIMIAR_ATENCAO definidos em dados.js.
   ========================================================================== */

const estado = {
  fase: AREA_EXEMPLO.faseInicial,
  leituras: LEITURAS_SIMULADAS.map((leitura) => ({ ...leitura })),
  irrigacoes: [],
  horaUltimaLeitura: new Date(),
};

/* ---------- Utilidades de data (objeto Date) ---------- */
function diasAtras(quantidade) {
  const data = new Date();
  data.setDate(data.getDate() - quantidade);
  return data;
}

function formatarDia(data) {
  return data.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit" }).replace(".", "");
}

function formatarHora(data) {
  return data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function formatarKpa(valor) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/* ---------- Regra de negócio: classificação da condição hídrica ---------- */
function limiteAtual() {
  return AREA_EXEMPLO.fases[estado.fase].limite;
}

function classificarTensao(tensao, limite) {
  const proporcao = tensao / limite;
  if (proporcao >= 1) {
    return "irrigar";
  } else if (proporcao >= LIMIAR_ATENCAO) {
    return "atencao";
  }
  return "adequada";
}

function estilosDoStatus(status) {
  switch (status) {
    case "irrigar":
      return { fundo: "bg-irrigar", texto: "text-irrigar", barra: "bg-irrigar", borda: "border-l-irrigar", icone: "!" };
    case "atencao":
      return { fundo: "bg-atencao", texto: "text-atencao", barra: "bg-atencao", borda: "border-l-atencao", icone: "!" };
    default:
      return {
        fundo: "bg-adequada",
        texto: "text-adequada",
        barra: "bg-adequada",
        borda: "border-l-adequada",
        icone: "✓",
      };
  }
}

/* ---------- Elementos da página ---------- */
const el = {
  saudacao: document.getElementById("saudacao"),
  dataHoje: document.getElementById("data-hoje"),
  selectFase: document.getElementById("select-fase"),
  limite: document.getElementById("valor-limite"),
  limiteAtencao: document.getElementById("valor-limite-atencao"),
  cartaoStatus: document.getElementById("cartao-status"),
  seloStatus: document.getElementById("selo-status"),
  tensaoPrincipal: document.getElementById("tensao-principal"),
  descricaoStatus: document.getElementById("descricao-status"),
  acaoStatus: document.getElementById("acao-status"),
  barra: document.getElementById("barra-tensao"),
  marcaAtencao: document.getElementById("marca-atencao"),
  horaLeitura: document.getElementById("hora-leitura"),
  sensor1: document.getElementById("sensor1"),
  sensor2: document.getElementById("sensor2"),
  temperatura: document.getElementById("temperatura"),
  simulador: document.getElementById("simulador"),
  saidaSimulador: document.getElementById("saida-simulador"),
  grafico: document.getElementById("grafico-historico"),
  formIrrigacao: document.getElementById("form-irrigacao"),
  duracao: document.getElementById("duracao"),
  listaIrrigacoes: document.getElementById("lista-irrigacoes"),
  aviso: document.getElementById("aviso-painel"),
};

/* ---------- Cabeçalho do painel ---------- */
function saudacaoPorHorario() {
  const hora = new Date().getHours();
  if (hora < 12) return "Bom dia";
  if (hora < 18) return "Boa tarde";
  return "Boa noite";
}

el.saudacao.textContent = `${saudacaoPorHorario()}, ${AREA_EXEMPLO.produtor}`;
el.dataHoje.textContent = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

/* ---------- Cartão principal e sensores ---------- */
function atualizarStatus() {
  const ultima = estado.leituras[estado.leituras.length - 1];
  const limite = limiteAtual();
  const status = classificarTensao(ultima.sensor1, limite);
  const info = STATUS_HIDRICO[status];
  const estilo = estilosDoStatus(status);

  el.limite.textContent = `${limite} kPa`;
  el.limiteAtencao.textContent = `${formatarKpa(limite * LIMIAR_ATENCAO)} kPa`;

  el.seloStatus.className = `inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold text-white ${estilo.fundo}`;
  el.seloStatus.innerHTML = `<span aria-hidden="true">${estilo.icone}</span> ${info.rotulo}`;
  el.cartaoStatus.className = `card relative overflow-hidden border-l-8 ${estilo.borda}`;
  el.tensaoPrincipal.textContent = formatarKpa(ultima.sensor1);
  el.descricaoStatus.textContent = info.descricao;
  el.acaoStatus.textContent = info.acao;

  /* Barra: 100% da largura representa 1,25 vez o limite */
  const escala = limite * 1.25;
  const largura = Math.min((ultima.sensor1 / escala) * 100, 100);
  el.barra.className = `h-full rounded-full transition-all duration-500 ${estilo.barra}`;
  el.barra.style.width = `${largura}%`;
  el.marcaAtencao.style.left = `${((limite * LIMIAR_ATENCAO) / escala) * 100}%`;
  document.getElementById("marca-limite").style.left = `${(limite / escala) * 100}%`;

  el.horaLeitura.textContent = `hoje, ${formatarHora(estado.horaUltimaLeitura)}`;
  el.sensor1.textContent = formatarKpa(ultima.sensor1);
  el.sensor2.textContent = formatarKpa(ultima.sensor2);
  el.temperatura.textContent = formatarKpa(ultima.temperatura);

  el.simulador.value = ultima.sensor1;
  el.saidaSimulador.textContent = `${formatarKpa(ultima.sensor1)} kPa`;
  el.simulador.setAttribute("aria-valuetext", `${formatarKpa(ultima.sensor1)} quilopascal, ${info.rotulo}`);

  desenharGrafico();
}

/* ---------- Gráfico do histórico em SVG (laços de repetição) ---------- */
function desenharGrafico() {
  const largura = 640;
  const altura = 260;
  const margem = { topo: 16, direita: 16, base: 34, esquerda: 40 };
  const areaL = largura - margem.esquerda - margem.direita;
  const areaA = altura - margem.topo - margem.base;
  const limite = limiteAtual();

  let maior = limite * 1.3;
  estado.leituras.forEach((leitura) => {
    if (leitura.sensor1 * 1.1 > maior) maior = leitura.sensor1 * 1.1;
  });
  maior = Math.ceil(maior / 5) * 5;

  const x = (i) => margem.esquerda + (areaL / (estado.leituras.length - 1)) * i;
  const y = (valor) => margem.topo + areaA - (valor / maior) * areaA;

  let svg = "";

  /* Faixa de atenção e linha do limite */
  svg += `<rect x="${margem.esquerda}" y="${y(limite)}" width="${areaL}" height="${y(limite * LIMIAR_ATENCAO) - y(limite)}" fill="#B98500" opacity="0.14"/>`;
  svg += `<rect x="${margem.esquerda}" y="${margem.topo}" width="${areaL}" height="${y(limite) - margem.topo}" fill="#C0392B" opacity="0.07"/>`;

  /* Grade do eixo Y */
  const passos = 5;
  for (let i = 0; i <= passos; i++) {
    const valor = (maior / passos) * i;
    svg += `<line x1="${margem.esquerda}" x2="${largura - margem.direita}" y1="${y(valor)}" y2="${y(valor)}" class="stroke-salvia-200 dark:stroke-floresta-700" stroke-width="1"/>`;
    svg += `<text x="${margem.esquerda - 8}" y="${y(valor) + 4}" text-anchor="end" class="fill-floresta-600 dark:fill-salvia-300" font-size="11">${Math.round(valor)}</text>`;
  }

  svg += `<line x1="${margem.esquerda}" x2="${largura - margem.direita}" y1="${y(limite)}" y2="${y(limite)}" stroke="#C0392B" stroke-width="2" stroke-dasharray="6 5"/>`;
  svg += `<text x="${largura - margem.direita}" y="${y(limite) - 6}" text-anchor="end" fill="#C0392B" font-size="11" font-weight="700">limite ${limite} kPa</text>`;

  /* Linhas dos sensores */
  let caminho1 = "";
  let caminho2 = "";
  for (let i = 0; i < estado.leituras.length; i++) {
    const comando = i === 0 ? "M" : "L";
    caminho1 += `${comando}${x(i).toFixed(1)},${y(estado.leituras[i].sensor1).toFixed(1)} `;
    caminho2 += `${comando}${x(i).toFixed(1)},${y(estado.leituras[i].sensor2).toFixed(1)} `;
  }
  svg += `<path d="${caminho2}" fill="none" stroke="#5E8F66" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>`;
  svg += `<path d="${caminho1}" fill="none" stroke="#2F7D93" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;

  /* Pontos e rótulos dos dias */
  for (let i = 0; i < estado.leituras.length; i++) {
    const leitura = estado.leituras[i];
    const status = classificarTensao(leitura.sensor1, limite);
    const cor = status === "irrigar" ? "#C0392B" : status === "atencao" ? "#B98500" : "#2F8A4C";
    const dia = i === estado.leituras.length - 1 ? "hoje" : formatarDia(diasAtras(estado.leituras.length - 1 - i));
    svg += `<circle cx="${x(i)}" cy="${y(leitura.sensor1)}" r="5.5" fill="${cor}" stroke="white" stroke-width="2"><title>${dia}: ${formatarKpa(leitura.sensor1)} kPa (${STATUS_HIDRICO[status].rotulo})</title></circle>`;
    svg += `<text x="${x(i)}" y="${altura - 10}" text-anchor="middle" class="fill-floresta-600 dark:fill-salvia-300" font-size="11">${dia}</text>`;
  }

  el.grafico.innerHTML = svg;
}

/* ---------- Simulador de leitura ---------- */
el.simulador.addEventListener("input", () => {
  const valor = parseFloat(el.simulador.value);
  const ultima = estado.leituras[estado.leituras.length - 1];
  ultima.sensor1 = valor;
  ultima.sensor2 = Math.max(0, Math.round(valor * 0.82 * 10) / 10);
  estado.horaUltimaLeitura = new Date();
  atualizarStatus();
});

/* ---------- Troca da fase de desenvolvimento ---------- */
el.selectFase.addEventListener("change", () => {
  estado.fase = el.selectFase.value;
  atualizarStatus();
  anunciar(`Fase alterada para ${AREA_EXEMPLO.fases[estado.fase].rotulo}. Novo limite: ${limiteAtual()} kPa.`);
});

/* ---------- Registro de irrigação ---------- */
function desenharIrrigacoes() {
  if (estado.irrigacoes.length === 0) {
    el.listaIrrigacoes.innerHTML = `<li class="text-sm text-floresta-600 dark:text-salvia-300">Nenhuma irrigação registrada.</li>`;
    return;
  }
  el.listaIrrigacoes.innerHTML = estado.irrigacoes
    .map(
      (registro) => `
      <li class="flex items-center justify-between gap-3 rounded-2xl bg-campo-50 px-4 py-3 dark:bg-floresta-800">
        <span class="flex items-center gap-3">
          <span class="grid size-9 place-items-center rounded-xl bg-agua-100 text-agua-800 dark:bg-agua-800 dark:text-agua-100" aria-hidden="true">
            <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7s-6 6.4-6 11.3a6 6 0 0 0 12 0c0-4.9-6-11.3-6-11.3Z"/></svg>
          </span>
          <span><strong class="block text-sm">${registro.rotulo}</strong><span class="text-xs text-floresta-600 dark:text-salvia-300">${registro.duracao} min de irrigação</span></span>
        </span>
        ${registro.novo ? `<span class="rounded-full bg-trigo-100 px-2.5 py-1 text-xs font-bold text-trigo-600 dark:bg-trigo-600 dark:text-trigo-100">novo</span>` : ""}
      </li>`,
    )
    .join("");
}

IRRIGACOES_SIMULADAS.forEach((item) => {
  const data = diasAtras(item.diasAtras);
  estado.irrigacoes.push({ rotulo: `${formatarDia(data)} às ${item.hora}`, duracao: item.duracao, novo: false });
});

el.formIrrigacao.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!el.formIrrigacao.checkValidity()) {
    el.formIrrigacao.reportValidity();
    return;
  }
  const agora = new Date();
  const duracao = parseInt(el.duracao.value, 10);
  estado.irrigacoes.unshift({ rotulo: `Hoje às ${formatarHora(agora)}`, duracao: duracao, novo: true });

  /* Simula a nova leitura após a irrigação: o solo fica mais úmido */
  const ultima = estado.leituras[estado.leituras.length - 1];
  ultima.sensor1 = Math.max(4, Math.round(limiteAtual() * 0.45 * 10) / 10);
  ultima.sensor2 = Math.round(ultima.sensor1 * 0.85 * 10) / 10;
  estado.horaUltimaLeitura = agora;

  desenharIrrigacoes();
  atualizarStatus();
  anunciar(`Irrigação de ${duracao} minutos registrada. Nova leitura: ${formatarKpa(ultima.sensor1)} kPa.`);
});

/* ---------- Mensagens para leitores de tela e aviso visual ---------- */
let temporizadorAviso;
function anunciar(mensagem) {
  el.aviso.textContent = mensagem;
  el.aviso.classList.remove("opacity-0", "translate-y-2");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => el.aviso.classList.add("opacity-0", "translate-y-2"), 3500);
}

/* ---------- Início ---------- */
el.selectFase.value = estado.fase;
desenharIrrigacoes();
atualizarStatus();
