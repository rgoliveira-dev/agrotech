/* ==========================================================================
   AgroTech · contato.js
   Sprint 4: toda a validação do Fale Conosco é feita aqui, em JavaScript
   (o formulário tem "novalidate" para o navegador não validar sozinho).
   Cada regra é uma função que recebe o valor do campo e devolve a mensagem
   de erro, ou "" quando está tudo certo. Não há envio real dos dados.
   ========================================================================== */

const LIMITE_MENSAGEM = 500;

const formulario = document.getElementById("form-contato");
const campoTelefone = document.getElementById("telefone");
const campoMensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador-mensagem");
const resumoErros = document.getElementById("resumo-erros");
const dialogoSucesso = document.getElementById("dialogo-sucesso");
const resumoEnvio = document.getElementById("resumo-envio");

/* Letras com acento, apóstrofo e hífen (ex.: D'Ávila, Ana-Clara) */
const SO_LETRAS = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(['-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;

function contarLetras(palavra) {
  let total = 0;
  for (let i = 0; i < palavra.length; i++) {
    if (palavra[i] !== "'" && palavra[i] !== "-") total++;
  }
  return total;
}

/* ---------- Regras de cada campo ---------- */

/* Nome completo: não pode ficar em branco, precisa de sobrenome
   e tanto o nome quanto o sobrenome precisam ter pelo menos 2 letras */
function validarNome(valor) {
  const texto = valor.trim().replace(/\s+/g, " ");
  if (texto === "") return "Preencha o seu nome completo.";

  const partes = texto.split(" ");
  if (partes.length < 2) return "Digite também o sobrenome.";

  for (const parte of partes) {
    if (!SO_LETRAS.test(parte)) return "Use apenas letras no nome, sem números ou símbolos.";
  }

  const nome = partes[0];
  const sobrenome = partes[partes.length - 1];
  if (contarLetras(nome) < 2) return "O nome precisa ter pelo menos 2 letras.";
  if (contarLetras(sobrenome) < 2) return "O sobrenome precisa ter pelo menos 2 letras.";
  return "";
}

/* E-mail: não pode ficar em branco e precisa estar no formato nome@dominio.com */
function validarEmail(valor) {
  const email = valor.trim();
  if (email === "") return "Preencha o seu e-mail.";
  const formatoEmail = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;
  if (!formatoEmail.test(email)) return "Digite um e-mail válido, como nome@exemplo.com.";
  return "";
}

/* Mensagem: não pode ficar em branco e tem no máximo 500 caracteres */
function validarMensagem(valor) {
  if (valor.trim() === "") return "Escreva a sua mensagem.";
  if (valor.length > LIMITE_MENSAGEM) {
    const excesso = valor.length - LIMITE_MENSAGEM;
    return `A mensagem passou do limite de ${LIMITE_MENSAGEM} caracteres. Apague ${excesso} ${excesso === 1 ? "caractere" : "caracteres"}.`;
  }
  return "";
}

/* Campos extras que já existiam desde a Sprint 3 */
function validarTelefone(valor) {
  if (valor === "") return "";
  if (!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(valor)) return "Use o formato (DDD) 99999-9999.";
  return "";
}

function validarSelecao(valor) {
  return valor === "" ? "Selecione uma opção." : "";
}

function validarArea(valor) {
  if (valor.trim() === "") return "";
  const numero = Number(valor.replace(",", "."));
  if (Number.isNaN(numero)) return "Digite apenas números, como 12 ou 2,5.";
  if (numero < 0.1 || numero > 100000) return "Digite um valor entre 0,1 e 100.000 hectares.";
  return "";
}

function validarConsentimento(marcado) {
  return marcado ? "" : "Marque esta opção para continuar.";
}

/* Quando a pessoa aperta o botão Enviar, o campo perde o foco antes do clique.
   Se o erro aparecesse nessa hora, o botão desceria e o clique se perderia.
   Por isso marcamos o aperto do botão e deixamos a conferência para o envio. */
let apertouEnviar = false;
formulario.querySelector("button[type=submit]").addEventListener("pointerdown", () => {
  apertouEnviar = true;
});
/* Se a pessoa desistir e soltar o dedo fora do botão, volta ao normal */
document.addEventListener("pointerup", () => {
  setTimeout(() => (apertouEnviar = false), 0);
});

/* Liga cada campo à sua regra */
const regras = [
  { campo: document.getElementById("nome"), validar: validarNome },
  { campo: document.getElementById("email"), validar: validarEmail },
  { campo: campoTelefone, validar: validarTelefone },
  { campo: document.getElementById("perfil"), validar: validarSelecao },
  { campo: document.getElementById("area"), validar: validarArea },
  { campo: document.getElementById("assunto"), validar: validarSelecao },
  { campo: campoMensagem, validar: validarMensagem },
  { campo: document.getElementById("consentimento"), validar: validarConsentimento },
];

/* ---------- Mostrar e limpar os erros ---------- */
function conferirCampo(regra) {
  const campo = regra.campo;
  const valor = campo.type === "checkbox" ? campo.checked : campo.value;
  const mensagem = regra.validar(valor);
  const erro = document.getElementById(`erro-${campo.id}`);

  erro.textContent = mensagem;
  campo.setAttribute("aria-invalid", mensagem === "" ? "false" : "true");
  return mensagem === "";
}

function limparCampo(campo) {
  campo.removeAttribute("aria-invalid");
  document.getElementById(`erro-${campo.id}`).textContent = "";
}

regras.forEach((regra) => {
  const campo = regra.campo;

  /* Confere quando o usuário sai do campo (evento blur) */
  campo.addEventListener("blur", () => {
    if (apertouEnviar) return;
    const vazio = campo.type !== "checkbox" && campo.value.trim() === "";
    /* Campo obrigatório vazio só é cobrado depois de tentar enviar,
       para não mostrar erro em quem só passou pelo campo */
    if (vazio && !formulario.dataset.tentouEnviar) {
      limparCampo(campo);
      return;
    }
    conferirCampo(regra);
  });

  /* Enquanto digita, só reconfere se o campo já foi marcado */
  const aoMudar = () => {
    if (campo.hasAttribute("aria-invalid")) conferirCampo(regra);
  };
  campo.addEventListener("input", aoMudar);
  campo.addEventListener("change", aoMudar);
});

/* ---------- Máscara do telefone: (00) 00000-0000 ---------- */
campoTelefone.addEventListener("input", () => {
  const numeros = campoTelefone.value.replace(/\D/g, "").slice(0, 11);
  let formatado = numeros;
  if (numeros.length > 2) formatado = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  if (numeros.length > 6) {
    const meio = numeros.length === 11 ? 7 : 6;
    formatado = `(${numeros.slice(0, 2)}) ${numeros.slice(2, meio)}-${numeros.slice(meio)}`;
  }
  campoTelefone.value = formatado;
});

/* ---------- Contador de caracteres da mensagem ----------
   Fica âmbar perto do limite e vermelho quando passa de 500 */
const CORES_CONTADOR = {
  normal: "text-floresta-600 dark:text-salvia-300",
  perto: "text-atencao dark:text-trigo-300",
  passou: "text-irrigar dark:text-[#ff8a7d]",
};

function atualizarContador() {
  const total = campoMensagem.value.length;
  let cor = CORES_CONTADOR.normal;
  contador.textContent = `${total}/${LIMITE_MENSAGEM}`;
  if (total > LIMITE_MENSAGEM) {
    cor = CORES_CONTADOR.passou;
    contador.textContent += ` · passou ${total - LIMITE_MENSAGEM}`;
  } else if (total >= LIMITE_MENSAGEM * 0.9) {
    cor = CORES_CONTADOR.perto;
  }
  contador.className = `mb-1.5 text-xs font-semibold ${cor}`;
}
campoMensagem.addEventListener("input", atualizarContador);
atualizarContador();

/* ---------- Envio ---------- */
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  apertouEnviar = false;
  formulario.dataset.tentouEnviar = "sim";

  let primeiroComErro = null;
  let totalErros = 0;
  regras.forEach((regra) => {
    const valido = conferirCampo(regra);
    if (!valido) {
      totalErros++;
      if (!primeiroComErro) primeiroComErro = regra.campo;
    }
  });

  if (totalErros > 0) {
    resumoErros.textContent =
      totalErros === 1
        ? "Falta corrigir 1 campo. Veja a mensagem em vermelho."
        : `Faltam corrigir ${totalErros} campos. Veja as mensagens em vermelho.`;
    resumoErros.classList.remove("hidden");
    primeiroComErro.focus();
    return;
  }

  resumoErros.classList.add("hidden");
  const dados = new FormData(formulario);
  const nomeCompleto = String(dados.get("nome")).trim().replace(/\s+/g, " ");
  const primeiroNome = nomeCompleto.split(" ")[0];
  const assunto = formulario.querySelector("#assunto option:checked").textContent;

  resumoEnvio.innerHTML = `
    <li><strong>Nome:</strong> ${escaparHtml(nomeCompleto)}</li>
    <li><strong>E-mail:</strong> ${escaparHtml(String(dados.get("email")).trim())}</li>
    <li><strong>Assunto:</strong> ${escaparHtml(assunto)}</li>
    <li><strong>Mensagem:</strong> ${String(dados.get("mensagem")).length} caracteres</li>`;
  document.getElementById("titulo-sucesso").textContent = `Obrigado, ${primeiroNome}!`;
  dialogoSucesso.showModal();
  formulario.reset();
});

/* Botão Limpar: tira as marcações de erro e zera o contador */
formulario.addEventListener("reset", () => {
  delete formulario.dataset.tentouEnviar;
  regras.forEach((regra) => limparCampo(regra.campo));
  resumoErros.classList.add("hidden");
  setTimeout(atualizarContador, 0);
});

document.getElementById("fechar-sucesso").addEventListener("click", () => dialogoSucesso.close());
dialogoSucesso.addEventListener("click", (evento) => {
  if (evento.target === dialogoSucesso) dialogoSucesso.close();
});

/* Evita que texto digitado vire HTML na confirmação */
function escaparHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}
