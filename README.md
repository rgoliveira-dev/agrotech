# AgroTech

**Irrigar na hora certa, com a água na medida.**

Sistema de monitoramento do solo e apoio à decisão de irrigação para o pequeno e o médio produtor. Projeto integrador do 1º ano de Engenharia de Software da FIAP (turma 1ESOR-2026), construído em grupo ao longo de quatro sprints.

- **Site publicado:** https://rgoliveira-dev.github.io/agrotech/
- **Pitch Vídeo da Sprint 4:** https://www.youtube.com/watch?v=GWJRU9CrTBA
- **Pitch Vídeo da Sprint 3:** https://youtu.be/SrypUj35emA
- **Situação:** Sprint 4 entregue em 07/12/2026, aguardando nota. Sprints 1, 2 e 3 com nota máxima.

![Página inicial do AgroTech: título "Irrigar na hora certa, com a água na medida", ilustração de plantação com sensores no solo e o cartão Talhão 1 · Tomate mostrando 9,8 kPa em Atenção](docs/img/inicio.jpg)

## Sumário

- [O problema](#o-problema)
- [A solução](#a-solução)
- [Páginas do site](#páginas-do-site)
- [Evolução por sprint](#evolução-por-sprint)
- [O que mudou na Sprint 4](#o-que-mudou-na-sprint-4)
- [Tecnologias](#tecnologias)
- [Como abrir e rodar](#como-abrir-e-rodar)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Conteúdo aplicado](#conteúdo-aplicado)
- [Decisões técnicas](#decisões-técnicas)
- [Equipe](#equipe)
- [Próximos passos](#próximos-passos)
- [Fontes](#fontes)

## O problema

A agricultura irrigada responde por **50,3% da água retirada no Brasil** (ANA, 2026) e, ao mesmo tempo, rende de 2,2 a 3,6 vezes mais em arroz, feijão e trigo do que o cultivo de sequeiro. Sem saber como está o solo naquele momento, o produtor irriga por estimativa: às vezes cedo demais, às vezes tarde demais.

Para o pequeno e o médio produtor, as soluções de monitoramento esbarram em três barreiras: **custo, complexidade e conhecimento técnico**.

**Persona:** João, 48 anos, pequeno produtor da agricultura familiar no Centro-Oeste. Precisa saber o momento certo de irrigar e busca uma solução acessível, simples e clara.

**Alinhamento:** ODS 2 (Fome Zero e Agricultura Sustentável), Meta 2.4 da ONU.

## A solução

Sensores medem a **tensão da água no solo** (em kPa), o sistema compara cada leitura com o **perfil agronômico** da área e o produtor recebe uma recomendação simples.

```
Captação  →  Processamento  →  Recomendação  →  Apresentação
sensores      comparação        três situações    painel no
no solo       com o perfil      e ação sugerida   celular
```

**Perfil agronômico:** cultura, fase de desenvolvimento, tipo de solo, profundidade do sensor, método de irrigação e limite de referência. O mesmo valor de tensão pode ser normal para uma cultura e crítico para outra.

| Situação | Quando | Ação sugerida |
|---|---|---|
| Adequada | abaixo de 80% do limite | Aguardar a próxima leitura |
| Atenção | de 80% a 99% do limite | Monitorar e se preparar para irrigar |
| Irrigação recomendada | a partir do limite | Considerar a irrigação |

A decisão final é sempre do produtor: o sistema apenas recomenda.

**Arquitetura proposta** (a validar nas próximas fases): sensores no solo, microcontrolador de baixo consumo (ESP32 em Deep Sleep), comunicação LoRaWAN e MQTT, processamento em Python e painel web responsivo.

## Páginas do site

| Página | O que tem |
|---|---|
| **Início** | Problema em números, como funciona, persona, Pitch Vídeo da Sprint 4 e novidades da sprint |
| **Solução** | Fluxograma interativo em 14 etapas, perfil agronômico, condição hídrica, arquitetura, requisitos e casos de uso (UML) |
| **Painel** | Protótipo navegável do produtor: leitura atual, sensores, histórico de 7 dias, simulador de leitura, registro de irrigação e calculadora de irrigação |
| **Sobre** | Problema, região, persona, ODS 2, jornada do projeto, equipe, usabilidade e referências |
| **Fale Conosco** | Formulário com validação completa em JavaScript |

![Painel do produtor com a condição hídrica atual (9,8 kPa, Atenção), leituras dos dois sensores, temperatura do solo, perfil agronômico e simulador de leitura](docs/img/painel.jpg)

Os dados do Painel são simulados para demonstrar a interface.

## Evolução por sprint

| Sprint | Fase | Entrega | Resultado |
|---|---|---|---|
| 1 | Fase 1 | Escopo do produto: problema, público-alvo, persona, solução e fluxograma | Nota máxima |
| 2 | Fase 2 | Pitch Vídeo da ideia | Nota máxima |
| 3 | Fase 3 | Protótipo do site em HTML, Tailwind CSS e JavaScript, com Pitch Vídeo de navegação | Nota máxima |
| 4 | Fase 4 | Fale Conosco validado, calculadora de irrigação, usabilidade nas cinco páginas e deploy | Entregue em 07/12/2026 |

## O que mudou na Sprint 4

### 1. Fale Conosco com validação em JavaScript

<p align="center"><img src="docs/img/fale-conosco.jpg" width="520" alt="Formulário Fale Conosco mostrando as mensagens de erro: nome sem sobrenome, e-mail inválido e campos obrigatórios vazios"></p>

O formulário tem `novalidate`, então o navegador não valida sozinho: cada regra está escrita em `dist/js/contato.js`, uma função por campo. O erro aparece embaixo do campo quando a pessoa sai dele e, ao tentar enviar, todos os campos são conferidos, o foco vai para o primeiro erro e um aviso mostra quantos faltam corrigir.

| Campo | Regras | Exemplo que falha | Mensagem |
|---|---|---|---|
| Nome completo | Não pode ficar em branco | (vazio) | Preencha o seu nome completo. |
| | Precisa ter sobrenome | `João` | Digite também o sobrenome. |
| | Nome com pelo menos 2 letras | `A Silva` | O nome precisa ter pelo menos 2 letras. |
| | Sobrenome com pelo menos 2 letras | `João S` | O sobrenome precisa ter pelo menos 2 letras. |
| | Só letras (aceita acento, apóstrofo e hífen) | `Jo4o Silva` | Use apenas letras no nome, sem números ou símbolos. |
| E-mail | Não pode ficar em branco | (vazio) | Preencha o seu e-mail. |
| | Formato válido | `joao@fiap` | Digite um e-mail válido, como nome@exemplo.com. |
| Mensagem | Não pode ficar em branco (só espaços também conta como vazio) | (vazio) | Escreva a sua mensagem. |
| | No máximo 500 caracteres | 501 caracteres | A mensagem passou do limite de 500 caracteres. Apague 1 caractere. |

O campo da mensagem não usa `maxlength` de propósito: assim dá para ver a regra dos 500 caracteres funcionando. O contador fica âmbar a partir de 450 e vermelho quando passa de 500. Os campos que já existiam (telefone com máscara, perfil, área, assunto e consentimento) também passaram para o JavaScript.

### 2. Nova funcionalidade: calculadora de irrigação

![Calculadora de irrigação com o resultado para 2 hectares de tomate: 1 h 12 min de gotejamento e 127,8 m³ de água por dia](docs/img/calculadora.jpg)

Fica no Painel (`painel.html#calculadora`), com destaque na Home. O painel já dizia **quando** irrigar; a calculadora diz **quanto**.

O produtor escolhe a cultura (tomate, milho, soja ou feijão), a fase, a área e a evapotranspiração do dia (ETo). Os dados do gotejamento já vêm preenchidos e podem ser trocados. O resultado mostra o tempo de gotejamento por dia, a água em m³ e litros e a lâmina em mm, com a conta passo a passo.

```
ETc (mm/dia)     = ETo x Kc                      (método da FAO 56)
Lâmina (mm/dia)  = ETc / 0,9                     (90% de eficiência no gotejamento)
Volume (L/dia)   = lâmina x área em m²           (1 mm = 1 litro por m²)
Taxa (mm/h)      = vazão do gotejador / (entre gotejadores x entre linhas)
Tempo (h)        = lâmina / taxa
```

Exemplo com os valores iniciais (2 ha de tomate na frutificação, ETo de 5 mm, gotejador de 1,6 L/h a cada 0,30 m e linhas a cada 1,00 m): 127,8 m³ por dia e 1 h 12 min de gotejamento.

Os coeficientes (Kc) estão em `dados.js` e vêm da tabela 12 da FAO 56. A calculadora também:

- confere cada campo e explica o erro (faixas: área de 0,1 a 1.000 ha, ETo de 1 a 12 mm);
- acompanha a fase escolhida no perfil do painel;
- avisa quando o tempo passa de 4 horas (dividir em turnos) ou de 24 horas (dividir a área em setores);
- leva o tempo calculado para o "Registro de irrigação" do painel com um clique.

### 3. Usabilidade (Anexo I)

| Conceito | Onde está no site |
|---|---|
| Simples e intuitivo | Uma ação principal em destaque por página, linguagem do produtor e resultados em poucas palavras |
| Navegação clara | Menu igual nas 5 páginas com a página atual marcada, trilha "Início › página" e botão de voltar ao topo |
| Carregamento rápido | CSS compactado (`npm run build:prod`), fontes locais, `loading="lazy"` na imagem e no vídeo |
| Design responsivo | Testado em 390 px (celular), 768 px (tablet) e 1366 px (computador), menu próprio no celular |
| Comunicação clara | Textos curtos, dicas embaixo dos campos, bom contraste e modo escuro |
| Evitar erros | Mensagem clara em cada campo, todos os links conferidos e página `404.html` própria |

A página Sobre ganhou uma seção explicando esses seis pontos.

### 4. Pitch Vídeo na Home

O link do vídeo no YouTube aparece na Home (primeira página) de três formas: o atalho "Assistir ao Pitch Vídeo da Sprint 4" logo no início, o botão "Assistir no YouTube" e o endereço do vídeo escrito por extenso, na caixa "Link do Pitch Vídeo da Sprint 4 no YouTube". O vídeo também fica incorporado na própria página.

Logo abaixo, a seção "Novidades da Sprint 4" reúne a calculadora de irrigação, o Fale Conosco validado e a usabilidade, cada um com link para testar. O vídeo da Sprint 3 continua na Home, menor e identificado, como registro da evolução do projeto.

### 5. Deploy

O site é publicado no GitHub Pages pelo GitHub Actions (`.github/workflows/pages.yml`). A cada push na `main`, o workflow:

1. instala as dependências com `npm ci`;
2. gera o CSS compactado com `npm run build:prod`;
3. publica a pasta `dist`.

Para ativar: **Settings > Pages > Source: GitHub Actions**.

## Tecnologias

- **HTML5** semântico, com rótulos em todos os campos e textos alternativos nas imagens
- **Tailwind CSS 4** pela CLI, com `@theme`, `@apply`, modo escuro e layout responsivo (Flexbox e Grid)
- **JavaScript** puro: DOM, eventos, arrays de objetos, funções por regra de validação e cálculos da calculadora
- **Node.js e npm** para os scripts de build
- **GitHub Actions e GitHub Pages** para o deploy automático

## Como abrir e rodar

**Sem instalar nada:** abra `index.html` (na raiz) ou `dist/index.html` no navegador. Fontes, estilos e scripts estão dentro do projeto. Para ver tudo como no ar, use o [site publicado](https://rgoliveira-dev.github.io/agrotech/).

**Modo de desenvolvimento** (Node.js LTS e VS Code com as extensões Live Server e Tailwind CSS IntelliSense):

```bash
npm install          # instala o Tailwind CSS
npm run build        # Tailwind observando os arquivos durante o desenvolvimento
npm run build:prod   # gera o CSS final compactado
```

Com o build rodando, abra `dist/index.html` pelo Live Server.

**Deploy:** a cada push na `main`, o workflow `.github/workflows/pages.yml` roda `npm ci`, gera o CSS com `npm run build:prod` e publica a pasta `dist` no GitHub Pages (Settings > Pages > Source: GitHub Actions).

## Estrutura de pastas

```
├── .github/workflows/pages.yml  deploy no GitHub Pages
├── docs/img/                    capturas de tela usadas neste README
├── index.html                   atalho para dist/index.html
├── package.json                 scripts do Tailwind CSS
├── src/input.css                @import "tailwindcss", @theme, @custom-variant e @apply
└── dist/                        site final (é esta pasta que vai para o ar)
    ├── index.html               Início
    ├── solucao.html             Solução
    ├── painel.html              Painel do produtor e calculadora de irrigação
    ├── sobre.html               Sobre
    ├── contato.html             Fale Conosco
    ├── 404.html                 página para endereços que não existem
    ├── css/styles.css           CSS gerado pelo Tailwind
    ├── js/                      dados.js, main.js, solucao.js, painel.js, calculadora.js, contato.js
    ├── img/                     favicon, logo e fluxograma da Fase 1
    └── fonts/                   Plus Jakarta Sans e Bricolage Grotesque
```

## Conteúdo aplicado

### Fase 4

| Capítulo | Aplicação no site |
|---|---|
| 05 · JavaScript e suas funções | Laço `for` na contagem de letras do nome, `for...of` nas partes do nome, `for...in` nas listas da calculadora, eventos `submit`, `blur`, `input`, `change`, `click`, `pointerdown` e `keydown` (Esc fecha o menu) |
| 10 · Lógica para programar | Uma função por regra (`validarNome`, `validarEmail`, `validarMensagem`...), funções com parâmetros e retorno, e funções que criam funções (`regraNumero`) |
| 02 · Node.js e TypeScript | npm, `package.json`, `package-lock.json`, scripts de build e `npm ci` no deploy |
| 06 · Pitch e técnicas | Roteiro do Pitch Vídeo com os testes do Fale Conosco e a calculadora |

### Fase 3

| Capítulo | Aplicação no site |
|---|---|
| 02 · Tailwind CSS | Instalação pela CLI, `@theme` com a paleta do projeto, fontes, Flexbox, Grid, breakpoints, `hover:`, `@apply` e modo escuro com `@custom-variant` |
| 03 e 06 · JavaScript | DOM, eventos, arrays de objetos, template strings, funções e arrow functions, `if/else`, `switch`, `Date`, `getElementById` e `getElementsByClassName` |
| 12 · Estruturas avançadas | Laços `for` e `forEach` no gráfico do histórico e no fluxograma |
| 08 · Levantamento de requisitos | Requisitos funcionais, não funcionais e regras de negócio, com tipo e origem |
| 09 e 10 · UML e casos de uso | Diagrama de casos de uso com os atores Produtor e Dispositivo de campo |
| 04 e 05 · Arquiteturas e microcontroladores | Arquitetura proposta com ESP32, modo Deep Sleep, LoRaWAN e MQTT |
| 07 · O moderno texto empresarial | Textos objetivos e mensagens de erro claras no formulário |

## Decisões técnicas

- **Validação no JavaScript, marcada com `aria-invalid`:** o CSS pinta o campo e mostra a mensagem a partir desse atributo, e os leitores de tela também entendem que o campo tem erro.
- **Erro só depois de interagir:** campo obrigatório vazio não fica vermelho só porque a pessoa passou por ele. A cobrança vem no envio.
- **Clique no Enviar não se perde:** ao apertar o botão, o campo perde o foco antes do clique. Se o erro aparecesse nessa hora, o botão desceria e o clique cairia fora dele. Por isso a conferência fica para o envio.
- **Scripts sem `type="module"`:** navegadores bloqueiam módulos JavaScript abertos direto do disco (`file://`). Os dados ficam em `dados.js`, carregado antes dos demais scripts.
- **Pitch Vídeo:** hospedado no YouTube e incorporado na Home. Com a página aberta direto do disco, o YouTube não carrega o player incorporado, então o site mostra a capa do vídeo como link para o YouTube.
- **Página 404:** o GitHub Pages mostra o `404.html` em qualquer endereço que não existe. Um script define a base do site para os links e o CSS funcionarem mesmo dentro de pastas.
- **Fontes locais:** o visual não depende de conexão com a internet.
- **Acessibilidade:** link "Pular para o conteúdo", foco visível, `aria-current`, `aria-live`, textos alternativos e respeito a `prefers-reduced-motion`.
- **Dados do Painel:** simulados. Limites por fase do tomateiro para processamento irrigado por gotejamento: Marouelli e Silva (Embrapa Hortaliças, 2008). Coeficientes da calculadora: Allen et al. (FAO 56, 1998).

## Equipe

Grupo 11 · turma 1ESOR-2026 · Engenharia de Software · FIAP

| Integrante |
|---|
| Daniel Amaral |
| Lorenzo Ribeiro Almeida |
| Rafaela Bello Amicucci |
| Rodrigo Guimarães Oliveira (coordenação técnica, repositório e deploy) |
| Tommaso Valverde Carvalho |

## Próximos passos

O site é o protótipo da interface. As próximas fases do projeto preveem:

- processamento das leituras em Python;
- banco de dados para leituras, perfis e irrigações;
- integração com sensores reais no campo;
- validação gradual dos perfis agronômicos com produtores.

## Fontes

- AGÊNCIA NACIONAL DE ÁGUAS E SANEAMENTO BÁSICO (ANA). *Série Especial: Água e Desenvolvimento*. Brasília, DF: ANA, 2026.
- ALLEN, R. G.; PEREIRA, L. S.; RAES, D.; SMITH, M. *Crop evapotranspiration: guidelines for computing crop water requirements*. Roma: FAO, 1998. (FAO Irrigation and Drainage Paper, 56).
- FAO; IFAD; UNICEF; WFP; WHO. *The State of Food Security and Nutrition in the World 2024*. Roma: FAO, 2024.
- MAROUELLI, W. A.; CALBO, A. G. *Manejo de irrigação em hortaliças com sistemas Irrigas*. Brasília, DF: Embrapa Hortaliças, 2009.
- MAROUELLI, W. A.; SILVA, W. L. C. *Tensões-limite de água no solo para o cultivo do tomateiro para processamento irrigado por gotejamento*. Brasília, DF: Embrapa Hortaliças, 2008.
- ORGANIZAÇÃO DAS NAÇÕES UNIDAS (ONU). *Objetivos de Desenvolvimento Sustentável: ODS 2*. 2015.
- ORGANIZAÇÃO DAS NAÇÕES UNIDAS (ONU). *World Population Prospects 2024*. Nova York: ONU, 2024.
- SÁ, M. A. C.; MARTINS, E. S.; BETTIOL, G. M. Solos do bioma Cerrado e sua interação com as áreas irrigadas sob pivô. In: RODRIGUES, L. N. (ed.). *Agricultura irrigada no Cerrado*. 2. ed. Brasília, DF: Embrapa, 2024.

---

Protótipo acadêmico, sem fins comerciais. Os dados exibidos no Painel são simulados.
