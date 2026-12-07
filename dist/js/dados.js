/* ==========================================================================
   AgroTech · dados.js
   Dados do protótipo. Este arquivo é carregado antes dos outros scripts,
   por isso as constantes abaixo ficam disponíveis para todas as páginas.
   As leituras do painel são SIMULADAS para fins de demonstração.
   ========================================================================== */

/* Etapas do fluxograma da solução (documento da Fase 1) */
const ETAPAS_FLUXO = [
  {
    id: "regiao",
    titulo: "Região Centro-Oeste",
    resumo: "MT, MS, GO e Distrito Federal",
    detalhe:
      "O projeto começa pelo Centro-Oeste, que reúne culturas e solos muito diferentes entre si. Cada tipo de solo retém a água de um jeito, e isso muda o momento certo de irrigar.",
    itens: [
      "Mato Grosso, Mato Grosso do Sul, Goiás e Distrito Federal",
      "Latossolos, Argissolos, Neossolos Quartzarênicos e Cambissolos",
      "Foco inicial em produtores de pequeno e médio porte",
    ],
  },
  {
    id: "area",
    titulo: "Área ou talhão monitorado",
    resumo: "Local de instalação do sistema",
    detalhe:
      "Cada área recebe seu próprio conjunto de sensores e seu próprio perfil. Assim, talhões com culturas ou solos diferentes são acompanhados separadamente.",
    itens: ["Um perfil agronômico por área", "Sensores instalados no ponto representativo da área"],
  },
  {
    id: "perfil",
    titulo: "Perfil agronômico",
    resumo: "Informações cadastradas no sistema",
    detalhe:
      "O perfil diz ao sistema o que é normal para aquela área. É ele que define o limite de referência usado na decisão de irrigar.",
    itens: [
      "Cultura: soja, milho, feijão, tomate e outras",
      "Solo: Latossolo, Argissolo, Neossolo e outros",
      "Irrigação: gotejamento, aspersão, pivô e outros",
      "Fase da planta, profundidade do sensor e limite de referência",
    ],
  },
  {
    id: "sensores",
    titulo: "Rede de sensores no solo",
    resumo: "Mede a tensão da água em diferentes pontos",
    detalhe:
      "A variável principal é a tensão da água no solo, medida em quilopascal (kPa). Ela indica o esforço que a planta faz para retirar água do solo: quanto maior o valor, mais seco está o solo.",
    itens: [
      "Sensor 1: zona principal de absorção (zona radicular)",
      "Sensor 2: camada inferior da zona radicular",
      "Sensor 3 (opcional): conforme cultura, solo ou validação",
    ],
  },
  {
    id: "dispositivo",
    titulo: "Dispositivo de campo",
    resumo: "Coleta e envia os dados dos sensores",
    detalhe:
      "Um equipamento instalado na área lê os sensores em intervalos regulares e envia as leituras. Na arquitetura proposta, um microcontrolador de baixo consumo fica em repouso entre as leituras para poupar bateria.",
    itens: ["Leitura periódica dos sensores", "Envio das leituras para o sistema", "Baixo consumo de energia"],
  },
  {
    id: "registro",
    titulo: "Registro dos dados",
    resumo: "Tensão (kPa), temperatura do solo, horário e local",
    detalhe:
      "Cada leitura é gravada com data, hora e ponto de medição. Esse histórico permite comparar dias e entender como o solo responde a cada irrigação.",
    itens: ["Tensão da água no solo em kPa", "Temperatura do solo (opcional)", "Data, hora e sensor de origem"],
  },
  {
    id: "algoritmo",
    titulo: "Algoritmo AgroTech",
    resumo: "Interpreta os dados com base no perfil agronômico",
    detalhe:
      "O processamento, planejado em Python, compara cada leitura com o limite de referência do perfil, levando em conta cultura, solo, fase da planta e sistema de irrigação.",
    itens: [
      "Processamento em Python",
      "Comparação com o limite de referência",
      "Mesma regra para todas as áreas, com limites diferentes",
    ],
  },
  {
    id: "analise",
    titulo: "Análise da condição hídrica do solo",
    resumo: "Classificação em três situações",
    detalhe:
      "O resultado da análise é sempre apresentado em linguagem simples, em uma de três situações: Adequada, Atenção ou Irrigação recomendada.",
    itens: [
      "Adequada: abaixo de 80% do limite",
      "Atenção: de 80% a 99% do limite",
      "Irrigação recomendada: a partir do limite",
    ],
  },
  {
    id: "adequada",
    titulo: "Adequada",
    resumo: "Solo com umidade no nível ideal",
    detalhe:
      "A tensão está abaixo de 80% do limite de referência. A planta encontra água com facilidade e não é preciso irrigar agora.",
    itens: ["Ação sugerida: aguardar a próxima leitura"],
  },
  {
    id: "atencao",
    titulo: "Atenção",
    resumo: "Solo se aproximando do limite",
    detalhe:
      "A tensão está entre 80% e 99% do limite de referência. Ainda não é hora de irrigar, mas o produtor já pode se programar.",
    itens: ["Ação sugerida: monitorar e se preparar para irrigar"],
  },
  {
    id: "irrigar",
    titulo: "Irrigação recomendada",
    resumo: "Solo abaixo do nível recomendado de umidade",
    detalhe: "A tensão atingiu ou passou do limite de referência do perfil. É o momento de considerar a irrigação.",
    itens: ["Ação sugerida: considerar a irrigação"],
  },
  {
    id: "recomendacao",
    titulo: "Recomendação ao produtor",
    resumo: "Condição do solo e momento recomendado para irrigar",
    detalhe:
      "A recomendação aparece na interface, no computador ou no celular, junto com a leitura atual, o status e a ação sugerida.",
    itens: ["Leitura atual e status", "Ação sugerida em linguagem simples", "Acesso ao histórico"],
  },
  {
    id: "avaliacao",
    titulo: "O produtor avalia a recomendação",
    resumo: "E decide irrigar ou aguardar a próxima leitura",
    detalhe:
      "A decisão final é sempre do produtor. O sistema apoia a decisão com informação do próprio solo, sem substituir a experiência de quem está no campo.",
    itens: ["Decisão humana", "Informação do próprio solo como apoio"],
  },
  {
    id: "acao",
    titulo: "Registro da ação e nova leitura",
    resumo: "Ciclo contínuo de monitoramento e melhoria",
    detalhe:
      "A irrigação realizada é registrada e uma nova leitura reinicia o ciclo a partir da análise. Com o tempo, o histórico ajuda a ajustar os perfis de cada área.",
    itens: ["Registro da irrigação realizada", "Nova leitura e nova análise", "Histórico para melhorar os perfis"],
  },
];

/* Os três estados da condição hídrica (iguais aos do fluxograma) */
const STATUS_HIDRICO = {
  adequada: { rotulo: "Adequada", descricao: "Solo com umidade no nível ideal.", acao: "Aguardar a próxima leitura." },
  atencao: {
    rotulo: "Atenção",
    descricao: "Solo se aproximando do limite.",
    acao: "Monitorar e se preparar para irrigar.",
  },
  irrigar: {
    rotulo: "Irrigação recomendada",
    descricao: "Solo abaixo do nível recomendado de umidade.",
    acao: "Considerar a irrigação.",
  },
};

/* Proporção do limite a partir da qual o status passa a "Atenção" (regra RN02) */
const LIMIAR_ATENCAO = 0.8;

/* Área de exemplo do painel. Limites por fase: Marouelli e Silva (2008),
   tomateiro para processamento irrigado por gotejamento (Embrapa Hortaliças). */
const AREA_EXEMPLO = {
  nome: "Talhão 1",
  produtor: "João",
  cultura: "Tomate para processamento",
  solo: "Latossolo",
  irrigacao: "Gotejamento",
  profundidades: "Sensor 1 a 20 cm · Sensor 2 a 40 cm",
  local: "Goiás (área de exemplo)",
  fases: {
    vegetativo: { rotulo: "Vegetativo", limite: 35 },
    frutificacao: { rotulo: "Frutificação", limite: 12 },
    maturacao: { rotulo: "Maturação", limite: 15 },
  },
  faseInicial: "frutificacao",
};

/* Leituras simuladas dos últimos 7 dias (kPa), da mais antiga para a mais recente */
const LEITURAS_SIMULADAS = [
  { sensor1: 8.0, sensor2: 6.2, temperatura: 24.1 },
  { sensor1: 10.4, sensor2: 7.9, temperatura: 25.3 },
  { sensor1: 12.6, sensor2: 9.8, temperatura: 26.0 },
  { sensor1: 6.1, sensor2: 5.2, temperatura: 23.4 },
  { sensor1: 8.7, sensor2: 6.9, temperatura: 24.8 },
  { sensor1: 10.9, sensor2: 8.4, temperatura: 25.6 },
  { sensor1: 9.8, sensor2: 8.1, temperatura: 25.2 },
];

/* Irrigações já registradas (dias atrás em relação a hoje) */
const IRRIGACOES_SIMULADAS = [
  { diasAtras: 3, hora: "06:40", duracao: 45 },
  { diasAtras: 6, hora: "06:30", duracao: 40 },
];

/* ==========================================================================
   Calculadora de irrigação (Sprint 4)
   A necessidade de água da cultura vem do método da FAO 56 (Allen et al., 1998):
     ETc = ETo x Kc
   ETo  = evapotranspiração de referência do dia (mm/dia), da estação meteorológica
   Kc   = coeficiente da cultura em cada fase (FAO 56, tabela 12)
   1 mm de lâmina = 1 litro por metro quadrado.
   ========================================================================== */

/* Kc por fase. Na fase vegetativa usamos o Kc do início do ciclo, que vai
   subindo aos poucos até a floração. Na maturação do tomate usamos 0,80,
   o meio da faixa de 0,70 a 0,90 da tabela. */
const CULTURAS_CALCULADORA = {
  tomate: {
    rotulo: "Tomate para processamento",
    kc: { vegetativo: 0.6, frutificacao: 1.15, maturacao: 0.8 },
  },
  milho: {
    rotulo: "Milho (grão)",
    kc: { vegetativo: 0.3, frutificacao: 1.2, maturacao: 0.35 },
  },
  soja: {
    rotulo: "Soja",
    kc: { vegetativo: 0.4, frutificacao: 1.15, maturacao: 0.5 },
  },
  feijao: {
    rotulo: "Feijão",
    kc: { vegetativo: 0.4, frutificacao: 1.15, maturacao: 0.35 },
  },
};

const FASES_CALCULADORA = {
  vegetativo: "Vegetativo",
  frutificacao: "Floração e frutificação",
  maturacao: "Maturação",
};

/* No gotejamento parte da água se perde. Consideramos 90% de eficiência,
   então a lâmina aplicada é a necessidade dividida por 0,9. */
const EFICIENCIA_GOTEJAMENTO = 0.9;

/* Valores de exemplo do formulário, pensados para o Talhão 1 do painel (tomate) */
const PADRAO_CALCULADORA = {
  cultura: "tomate",
  area: 2,
  eto: 5,
  vazao: 1.6,
  entreGotejadores: 0.3,
  entreLinhas: 1,
};
