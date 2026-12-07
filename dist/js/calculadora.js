/* ==========================================================================
   AgroTech · calculadora.js
   Nova funcionalidade da Sprint 4, na página do Painel.
   Calcula quantos litros aplicar por dia e por quanto tempo ligar o
   gotejamento, a partir da cultura, da fase, da área e da ETo do dia.
   Usa CULTURAS_CALCULADORA, FASES_CALCULADORA, EFICIENCIA_GOTEJAMENTO e
   PADRAO_CALCULADORA (dados.js) e conversa com o painel (painel.js).
   ========================================================================== */

const calc = {
  form: document.getElementById("form-calculadora"),
  cultura: document.getElementById("calc-cultura"),
  fase: document.getElementById("calc-fase"),
  ajudaKc: document.getElementById("ajuda-calc-fase"),
  area: document.getElementById("calc-area"),
  eto: document.getElementById("calc-eto"),
  vazao: document.getElementById("calc-vazao"),
  gotejadores: document.getElementById("calc-gotejadores"),
  linhas: document.getElementById("calc-linhas"),
  detalhesGotejo: document.querySelector("#form-calculadora details"),
  resultado: document.getElementById("resultado-calculadora"),
  btnExemplo: document.getElementById("btn-exemplo"),
  btnLevar: document.getElementById("btn-levar-registro"),
};

let ultimoTempo = 0;

/* ---------- Números no formato brasileiro ---------- */

/* Aceita "2,5", "2.5" e "1.000,5" */
function lerNumero(texto) {
  let limpo = texto.trim();
  if (limpo.includes(",")) limpo = limpo.replace(/\./g, "").replace(",", ".");
  if (limpo === "") return NaN;
  return Number(limpo);
}

function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function formatarTempo(minutosTotais) {
  const total = Math.round(minutosTotais);
  const horas = Math.floor(total / 60);
  const minutos = total % 60;
  if (horas === 0) return `${minutos} min`;
  if (minutos === 0) return `${horas} h`;
  return `${horas} h ${minutos} min`;
}

/* ---------- Opções das listas ---------- */
function preencherCulturas() {
  calc.cultura.innerHTML = "";
  for (const chave in CULTURAS_CALCULADORA) {
    calc.cultura.add(new Option(CULTURAS_CALCULADORA[chave].rotulo, chave));
  }
}

function preencherFases() {
  const faseEscolhida = calc.fase.value || estado.fase;
  calc.fase.innerHTML = "";
  for (const chave in FASES_CALCULADORA) {
    calc.fase.add(new Option(FASES_CALCULADORA[chave], chave));
  }
  calc.fase.value = faseEscolhida;
  mostrarKc();
}

/* Mostra embaixo da fase o Kc usado, que muda com a cultura e a fase */
function mostrarKc() {
  const kc = CULTURAS_CALCULADORA[calc.cultura.value].kc[calc.fase.value];
  calc.ajudaKc.textContent = `Coeficiente da cultura (Kc) nesta fase: ${formatar(kc, 2)}`;
}

/* ---------- Validação de cada campo ---------- */
function regraNumero(nomeCampo, minimo, maximo) {
  return (texto) => {
    if (texto.trim() === "") return `Preencha ${nomeCampo}.`;
    const numero = lerNumero(texto);
    if (Number.isNaN(numero)) return "Digite apenas números, como 2 ou 2,5.";
    if (numero < minimo || numero > maximo) {
      return `Digite um valor entre ${formatar(minimo, minimo % 1 === 0 ? 0 : 1)} e ${formatar(maximo, 0)}.`;
    }
    return "";
  };
}

const regrasCalc = [
  { campo: calc.area, validar: regraNumero("a área irrigada", 0.1, 1000) },
  { campo: calc.eto, validar: regraNumero("a evapotranspiração do dia", 1, 12) },
  { campo: calc.vazao, validar: regraNumero("a vazão do gotejador", 0.5, 8) },
  { campo: calc.gotejadores, validar: regraNumero("o espaçamento entre gotejadores", 0.1, 2) },
  { campo: calc.linhas, validar: regraNumero("o espaçamento entre linhas", 0.3, 3) },
];

function conferirCampoCalc(regra) {
  const mensagem = regra.validar(regra.campo.value);
  document.getElementById(`erro-${regra.campo.id}`).textContent = mensagem;
  regra.campo.setAttribute("aria-invalid", mensagem === "" ? "false" : "true");
  return mensagem === "";
}

/* Mesmo cuidado do Fale Conosco: ao apertar Calcular, a conferência fica para o envio */
let apertouCalcular = false;
calc.form.querySelector("button[type=submit]").addEventListener("pointerdown", () => {
  apertouCalcular = true;
});
document.addEventListener("pointerup", () => {
  setTimeout(() => (apertouCalcular = false), 0);
});

regrasCalc.forEach((regra) => {
  regra.campo.addEventListener("blur", () => {
    if (!apertouCalcular && regra.campo.value.trim() !== "") conferirCampoCalc(regra);
  });
  regra.campo.addEventListener("input", () => {
    if (regra.campo.hasAttribute("aria-invalid")) conferirCampoCalc(regra);
  });
});

/* ---------- O cálculo ----------
   ETc (mm/dia)     = ETo x Kc
   Lâmina (mm/dia)  = ETc / eficiência do gotejamento
   Volume (L/dia)   = lâmina x área em m² (1 mm = 1 L por m²)
   Taxa (mm/h)      = vazão do gotejador / (entre gotejadores x entre linhas)
   Tempo (h)        = lâmina / taxa */
function calcularIrrigacao(dados) {
  const kc = CULTURAS_CALCULADORA[dados.cultura].kc[dados.fase];
  const etc = dados.eto * kc;
  const lamina = etc / EFICIENCIA_GOTEJAMENTO;
  const litros = lamina * dados.area * 10000;
  const taxa = dados.vazao / (dados.entreGotejadores * dados.entreLinhas);
  const minutos = (lamina / taxa) * 60;
  return { kc, etc, lamina, litros, taxa, minutos };
}

function mostrarResultado(dados, conta) {
  const cultura = CULTURAS_CALCULADORA[dados.cultura].rotulo.toLowerCase();
  const fase = FASES_CALCULADORA[dados.fase].toLowerCase();
  const metrosCubicos = conta.litros / 1000;

  let alerta = "";
  if (conta.minutos > 24 * 60) {
    alerta = `<p class="mt-4 rounded-2xl bg-irrigar/10 px-4 py-3 text-sm font-semibold text-irrigar dark:text-[#ff8a7d]">
      O gotejamento não consegue aplicar essa lâmina em um dia. Divida a área em setores ou confira a vazão.</p>`;
  } else if (conta.minutos > 240) {
    alerta = `<p class="mt-4 rounded-2xl bg-atencao/10 px-4 py-3 text-sm font-semibold text-atencao">
      Tempo longo: vale dividir a irrigação em dois turnos no mesmo dia.</p>`;
  }

  calc.resultado.innerHTML = `
    <p class="mt-4 text-floresta-700 dark:text-salvia-200">
      Para <strong>${formatar(dados.area, dados.area % 1 === 0 ? 0 : 1)} ha</strong> de ${cultura} na fase de ${fase}:
    </p>
    <dl class="mt-5 grid gap-3 sm:grid-cols-2">
      <div class="resultado-calc sm:col-span-2 bg-agua-100 dark:bg-agua-800">
        <dt>Tempo de gotejamento por dia</dt>
        <dd class="text-4xl">${formatarTempo(conta.minutos)}</dd>
      </div>
      <div class="resultado-calc">
        <dt>Água por dia</dt>
        <dd>${formatar(metrosCubicos, 1)} m³<span class="mt-1 block font-sans text-xs font-medium text-floresta-600 dark:text-salvia-300">${formatar(conta.litros, 0)} litros</span></dd>
      </div>
      <div class="resultado-calc">
        <dt>Lâmina a aplicar</dt>
        <dd>${formatar(conta.lamina, 1)} mm<span class="mt-1 block font-sans text-xs font-medium text-floresta-600 dark:text-salvia-300">${formatar(conta.lamina, 1)} litros por m²</span></dd>
      </div>
    </dl>
    ${alerta}
    <details class="mt-3 text-sm">
      <summary class="cursor-pointer py-2.5 font-bold text-salvia-700 dark:text-salvia-300">Ver a conta passo a passo</summary>
      <ol class="mt-3 list-decimal space-y-1.5 pl-5 text-floresta-700 dark:text-salvia-200">
        <li>Necessidade da cultura: ${formatar(dados.eto, 1)} mm × Kc ${formatar(conta.kc, 2)} = <strong>${formatar(conta.etc, 2)} mm</strong></li>
        <li>Com 90% de eficiência: ${formatar(conta.etc, 2)} ÷ 0,9 = <strong>${formatar(conta.lamina, 2)} mm</strong></li>
        <li>Volume: ${formatar(conta.lamina, 2)} L/m² × ${formatar(dados.area * 10000, 0)} m² = <strong>${formatar(conta.litros, 0)} L</strong></li>
        <li>Taxa do gotejamento: ${formatar(dados.vazao, 1)} L/h ÷ (${formatar(dados.entreGotejadores, 2)} × ${formatar(dados.entreLinhas, 2)}) m² = <strong>${formatar(conta.taxa, 2)} mm/h</strong></li>
        <li>Tempo: ${formatar(conta.lamina, 2)} ÷ ${formatar(conta.taxa, 2)} = <strong>${formatarTempo(conta.minutos)}</strong></li>
      </ol>
    </details>`;

  ultimoTempo = conta.minutos;
  calc.btnLevar.classList.toggle("hidden", conta.minutos > 24 * 60);
}

/* ---------- Eventos ---------- */
calc.cultura.addEventListener("change", preencherFases);
calc.fase.addEventListener("change", mostrarKc);

calc.form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  apertouCalcular = false;

  let primeiroComErro = null;
  regrasCalc.forEach((regra) => {
    if (!conferirCampoCalc(regra) && !primeiroComErro) primeiroComErro = regra.campo;
  });

  if (primeiroComErro) {
    /* Se houver erro nos dados do gotejamento, abre a caixa para ele aparecer */
    const erroNoGotejo = calc.detalhesGotejo.querySelector('[aria-invalid="true"]');
    if (erroNoGotejo) calc.detalhesGotejo.open = true;
    primeiroComErro.focus();
    return;
  }

  const dados = {
    cultura: calc.cultura.value,
    fase: calc.fase.value,
    area: lerNumero(calc.area.value),
    eto: lerNumero(calc.eto.value),
    vazao: lerNumero(calc.vazao.value),
    entreGotejadores: lerNumero(calc.gotejadores.value),
    entreLinhas: lerNumero(calc.linhas.value),
  };
  mostrarResultado(dados, calcularIrrigacao(dados));

  /* No celular o resultado fica embaixo do formulário: rola até ele */
  if (window.innerWidth < 1024) {
    document.getElementById("titulo-resultado").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

function preencherExemplo() {
  calc.cultura.value = PADRAO_CALCULADORA.cultura;
  preencherFases();
  calc.fase.value = estado.fase;
  mostrarKc();
  calc.area.value = formatar(PADRAO_CALCULADORA.area, 0);
  calc.eto.value = formatar(PADRAO_CALCULADORA.eto, 0);
  calc.vazao.value = formatar(PADRAO_CALCULADORA.vazao, 1);
  calc.gotejadores.value = formatar(PADRAO_CALCULADORA.entreGotejadores, 2);
  calc.linhas.value = formatar(PADRAO_CALCULADORA.entreLinhas, 2);
  regrasCalc.forEach((regra) => {
    regra.campo.removeAttribute("aria-invalid");
    document.getElementById(`erro-${regra.campo.id}`).textContent = "";
  });
}
calc.btnExemplo.addEventListener("click", preencherExemplo);

/* Leva o tempo calculado para o "Registro de irrigação" do painel.
   O campo de lá aceita de 5 a 240 minutos, de 5 em 5. */
calc.btnLevar.addEventListener("click", () => {
  let minutos = Math.round(ultimoTempo / 5) * 5;
  if (minutos < 5) minutos = 5;
  if (minutos > 240) minutos = 240;
  el.duracao.value = minutos;
  document.getElementById("titulo-irrigacao").scrollIntoView({ behavior: "smooth", block: "center" });
  el.duracao.focus({ preventScroll: true });
  anunciar(`Tempo de ${minutos} minutos levado para o registro. Confira e clique em Registrar.`);
});

/* Quando o produtor troca a fase no painel, a calculadora acompanha */
el.selectFase.addEventListener("change", () => {
  calc.fase.value = el.selectFase.value;
  mostrarKc();
});

/* ---------- Início ---------- */
preencherCulturas();
preencherExemplo();
