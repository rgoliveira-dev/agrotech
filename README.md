# AgroTech · Sprint 4 · Site validado e publicado

Sistema inteligente de monitoramento do solo e apoio à decisão para irrigação.
Projeto integrador da FIAP · Engenharia de Software · Turma 1ESOR-2026 · Fase 4.

- **Grupo:** Daniel Amaral · Lorenzo Ribeiro Almeida · Rafaela Bello Amicucci · Rodrigo Guimarães Oliveira · Tommaso Valverde Carvalho
- **Site publicado (deploy):** https://rgoliveira-dev.github.io/agrotech/
- **Pitch Vídeo da Sprint 4:** https://www.youtube.com/watch?v=GWJRU9CrTBA (também na Home e no PDF da entrega)
- **Pitch Vídeo da Sprint 3:** https://youtu.be/SrypUj35emA

## O que mudou na Sprint 4

### 1. Fale Conosco com validação em JavaScript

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

## Como abrir o site

Abra `index.html` (na raiz) ou `dist/index.html` em qualquer navegador. Fontes, estilos e scripts estão dentro do projeto, então o site funciona sem instalação. Para ver tudo como no ar, use o link do deploy.

## Como rodar em modo de desenvolvimento

Pré-requisitos: Node.js LTS e VS Code com as extensões Live Server e Tailwind CSS IntelliSense.

```bash
npm install          # instala o Tailwind CSS
npm run build        # Tailwind observando os arquivos durante o desenvolvimento
npm run build:prod   # gera o CSS final compactado
```

Com o build rodando, abra `dist/index.html` pelo Live Server.

## Estrutura de pastas

```
├── .github/workflows/pages.yml  deploy no GitHub Pages
├── index.html                   atalho para dist/index.html
├── package.json                 scripts do Tailwind CSS
├── src/input.css                @import "tailwindcss", @theme, @custom-variant e @apply
└── dist/                        site final (é esta pasta que vai para o ar)
    ├── index.html               Início (Pitch Vídeo da Sprint 4, novidades e vídeo da Sprint 3)
    ├── solucao.html             Solução (fluxograma interativo, requisitos, casos de uso)
    ├── painel.html              Painel do produtor e calculadora de irrigação
    ├── sobre.html               Sobre (problema, persona, ODS 2, usabilidade, equipe, referências)
    ├── contato.html             Fale Conosco (validação em JavaScript)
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
