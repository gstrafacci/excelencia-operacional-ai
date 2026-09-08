# Excelência Operacional AI

**20 ferramentas de IA, 8 especialistas e 21 templates Excel para quem faz treinamentos e consultoria em Lean, Lean Seis Sigma, Kaizen, Benchmarking e Estatística Aplicada.**

Funciona em **Claude, ChatGPT, Gemini e GitHub Copilot**.

Este repositório é uma caixa de ferramentas para o consultor de Excelência Operacional que usa IA no dia a dia — seja para rodar uma ANOVA, montar um estudo de capabilidade, preparar um treinamento de Green Belt, facilitar uma Semana Kaizen ou estruturar um estudo de benchmarking.

Não é um curso de Lean Seis Sigma. É o que vem depois: como transformar o que você já sabe em entregas mais rápidas e consistentes, com a IA fazendo o trabalho pesado de estruturação, cálculo e verificação — e com você mantendo o julgamento técnico.

Funciona como um Minitab: você pergunta, e a resposta vem como **gráfico interativo dentro do chat** — com hover no valor, legenda clicável e seletor de estratificação — mais o veredito e os números. Sem imagem estática, sem arquivo, sem alterar sua planilha. Nada é exportado a menos que você peça. Ver o padrão completo em [`recursos/padrao-de-saida-executiva.md`](recursos/padrao-de-saida-executiva.md).

---

## Instalação rápida

**Claude Code** — dois comandos:

```bash
/plugin marketplace add gstrafacci/excelencia-operacional-ai
```

```bash
/plugin install excelencia-operacional@excelencia-operacional-ai
```

**ChatGPT, Gemini, Copilot e outros** — instruções por plataforma em [`platforms/README.md`](platforms/README.md). Os arquivos prontos para colar já estão gerados no repositório.

| Plataforma | Como | Esforço |
|---|---|---|
| Claude Code | Plugin marketplace | 2 comandos |
| Claude (app/web) | Projeto com instruções + arquivos | 5 min |
| ChatGPT | **Skills nativas** — mesmo formato SKILL.md, zip pronto | 5 min |
| Gemini | Gem personalizado | 10 min |
| GitHub Copilot | `.github/` — automático ao abrir o repo | — |
| Codex, Cursor, Jules, Aider | `AGENTS.md` — automático | — |

---

## O que tem aqui

| Pasta | O que é | Quando usar |
|---|---|---|
| [`skills/`](skills/) · [catálogo](docs/skills.md) | 20 ferramentas com procedimento passo a passo | Você quer que a IA execute uma análise completa e repetível |
| [`templates/excel/`](templates/excel/) | 21 planilhas de entrada de dados, uma por ferramenta | Você vai levar dados para a IA analisar |
| [`agents/`](agents/) · [catálogo](docs/agentes.md) | 8 personas com escopo e critérios próprios | Você quer contraditório técnico antes de falar com o cliente |
| [`guia-de-prompts/`](guia-de-prompts/) | Prompts prontos e comentados, por tema | Você quer um resultado agora, colando no chat |
| [`templates/`](templates/) | Artefatos em branco: A3, Charter, FMEA, SIPOC, Plano de Controle | Você precisa do formato padrão para preencher |
| [`playbooks/`](playbooks/) | Roteiros ponta a ponta de engajamentos | Você conduz um projeto ou evento do começo ao fim |
| [`recursos/`](recursos/) | Tabelas de referência, glossário, **padrão de saída executiva**, leituras, confidencialidade | Consulta rápida durante a análise |
| [`platforms/`](platforms/) | Arquivos de instalação por plataforma | Você usa ChatGPT, Gemini ou Copilot |

---

## As 20 ferramentas

Cada uma tem um **template Excel** correspondente em [`templates/excel/`](templates/excel/).

### Estatística e análise de dados

| Ferramenta | O que faz |
|---|---|
| `descriptive-stats` | Tendência central, dispersão, forma, outliers e estratificação por fonte de variação |
| `graphical-analysis` | Histograma, boxplot, gráfico de tendência, dotplot, dispersão, Pareto — com o que cada padrão revela |
| `normality-test` | Anderson-Darling e Shapiro-Wilk, com diagnóstico da **causa** da não-normalidade |
| `parametric-tests` | t de 1 e 2 amostras, Welch, pareado, proporções, teste F — com poder e tamanho de efeito |
| `anova` | Um fator, fatorial, medidas repetidas; interação, resíduos e comparações múltiplas |
| `simple-regression` | Coeficientes, R², diagnóstico de resíduos, pontos influentes, correlação vs. causalidade |
| `hypothesis-test-advisor` | Seleção do teste adequado à pergunta de negócio e tradução executiva |

### CEP, capabilidade e medição

| Ferramenta | O que faz |
|---|---|
| `spc-analyzer` | Escolha da carta, racional de subgrupo, limites e regras de Nelson com interpretação física |
| `capability-study` | Cp, Cpk, Pp, Ppk na sequência correta, com diagnóstico centralização vs. variação |
| `msa-gage-rr` | R&R por ANOVA e concordância por Kappa, com critérios AIAG |
| `doe-planner` | Planejamento de experimentos com resolução, aliasing, blocagem e poder |

### Lean

| Ferramenta | O que faz |
|---|---|
| `vsm-builder` | Mapa de Fluxo de Valor atual e futuro, com takt, lead time, %VA e plano por loops |
| `standard-work` | Cronoanálise, tabela de capacidade, Yamazumi e balanceamento contra o takt |
| `oee-analyzer` | OEE decomposto nas Seis Grandes Perdas, ligado aos pilares de TPM |
| `kaizen-event-designer` | Semana Kaizen completa: triagem do tema, preparação, agenda dia a dia, sustentação |

### DMAIC, consultoria e capacitação

| Ferramenta | O que faz |
|---|---|
| `dmaic-navigator` | Conduz o ciclo DMAIC com tollgate obrigatório ao final de cada fase |
| `rca-facilitator` | Causa raiz disciplinada, com os três ramos (ocorrência, detecção, sistêmica) |
| `a3-report` | Escreve e critica relatórios A3, verificando coerência entre as seções |
| `benchmarking-study` | Estudo em quatro camadas, com normalização de indicadores e ética na coleta |
| `training-designer` | Desenho instrucional com prática deliberada, simulações e avaliação Kirkpatrick |

---

## Os templates Excel

O problema que eles resolvem: dado mal estruturado faz a análise começar com dez perguntas de esclarecimento — ou pior, com a IA assumindo coisas erradas em silêncio.

Cada planilha tem quatro abas: **Leia-me** (para que serve, erros que invalidam a análise), **Contexto** (especificação, período, %R&R, definição operacional), **Dados** (com linhas de exemplo) e **Dicionário** (definição de cada coluna).

Todos usam **formato longo** — uma linha por observação — que é o que ANOVA, regressão e cartas de controle exigem, e o que permite estratificar depois.

E todos trazem as **colunas de estratificação**: turno, operador, máquina, cavidade, lote, data. Elas existem porque registrar depois é impossível: se a coluna ficar vazia agora, a análise por fonte de variação nunca poderá ser feita. É o erro mais caro da fase de medição — custa uma rodada inteira de coleta.

Catálogo completo em [`templates/README.md`](templates/README.md).

---

## Os 8 especialistas

Personas com ponto de vista próprio. Use quando quiser contraditório, não só uma resposta.

| Agente | Papel |
|---|---|
| `black-belt-mentor` | Revisa projetos DMAIC com o rigor de um tollgate de Master Black Belt |
| `lean-sensei` | Questiona no estilo socrático; recusa soluções antes do entendimento do problema |
| `estatistico-qualidade` | Tenta derrubar sua conclusão: premissas, poder, significância vs. relevância |
| `facilitador-kaizen` | Planeja e conduz eventos Kaizen, foco em execução e ganho medido |
| `instrutor-treinamentos` | Desenho instrucional para adultos, com prática deliberada |
| `analista-benchmarking` | Rigor comparativo: normalização, contexto e ética na coleta |
| `auditor-gemba` | Checagem de campo: o padrão existe, é conhecido, é seguido? |
| `consultor-mudanca` | Lado humano da melhoria: stakeholders, resistência, sustentação |

---

## Guia de prompts

Para quem não quer instalar nada. Copie, preencha o que está `[entre colchetes]`, cole no chat.

| # | Arquivo | Cobre |
|---|---|---|
| 00 | [Fundamentos](guia-de-prompts/00-fundamentos.md) | Anatomia CTRIV, os 7 erros que estragam a resposta |
| 01 | [Lean](guia-de-prompts/01-lean.md) | VSM, 8 desperdícios, 5S, trabalho padronizado, SMED, kanban, TPM/OEE, Gemba |
| 02 | [Lean Seis Sigma](guia-de-prompts/02-lean-seis-sigma.md) | DMAIC completo, com os tollgates de cada fase |
| 03 | [Kaizen](guia-de-prompts/03-kaizen.md) | Seleção de tema, agenda, facilitação ao vivo, sustentação |
| 04 | [Benchmarking](guia-de-prompts/04-benchmarking.md) | Escopo, parceiros, visita, normalização, gap analysis |
| 05 | [Estatística](guia-de-prompts/05-estatistica.md) | Seleção de teste, CEP, capabilidade, amostra, regressão, DOE |
| 06 | [Treinamentos](guia-de-prompts/06-treinamentos.md) | Desenho instrucional, simulações, casos, Kirkpatrick, formação de Belts |
| 07 | [Consultoria](guia-de-prompts/07-consultoria-diagnostico.md) | Proposta, diagnóstico, business case, relatório, devolutiva difícil |
| 08 | [Gestão da Mudança](guia-de-prompts/08-gestao-da-mudanca.md) | Stakeholders, resistência, liderança, sustentação cultural |

---

## Como isso funciona na prática

Um fluxo real, usando várias peças juntas:

> **Situação:** cliente com refugo alto numa linha de injeção. Você tem 4 semanas.
>
> 1. Abre o playbook [`projeto-lss-express`](playbooks/projeto-lss-express.md) para o roteiro de 4 semanas.
> 2. Preenche `templates/excel/09-msa-gage-rr.xlsx` e valida o sistema de medição. **Se reprovar, o projeto muda de rumo** — e descobrir isso na semana 1 é o melhor resultado possível.
> 3. Preenche `07-carta-de-controle-cep.xlsx` e `08-estudo-de-capabilidade.xlsx`. A skill separa causa comum de causa especial, e diz se o problema é de centralização ou de variação — o que muda completamente a estratégia e o custo.
> 4. `descriptive-stats` e `graphical-analysis` sobre os dados estratificados. Frequentemente a resposta aparece aqui: a assimetria entre cavidades é um sinal forte e localizável.
> 5. `anova` para confirmar que a diferença entre cavidades é real, com tamanho de efeito.
> 6. Chama o agente `estatistico-qualidade` para criticar a análise antes de levar ao cliente.
> 7. Fecha com `a3-report` para a comunicação executiva.

---

## Princípios de uso

Quatro coisas que separam usar IA bem de usar IA mal neste ofício. Todas estão embutidas nas ferramentas.

**A IA não vai ao Gemba.** Ela não vê o operador improvisando, não escuta o ruído da máquina, não percebe o clima da equipe. Ela estrutura, calcula e critica — a observação é sua.

**Dado sem contexto produz conclusão errada com convicção.** A IA calcula um Cpk de 0,8 sem perguntar se a especificação faz sentido ou se o sistema de medição é confiável. As ferramentas aqui embutem essas perguntas de propósito, e param quando a resposta falta.

**Significância estatística não é relevância prática.** Com n grande, tudo dá p < 0,05. As skills de estatística sempre pedem tamanho de efeito e intervalo de confiança, não só o p-valor.

**Confidencialidade do cliente é sua responsabilidade.** Antes de colar dados num assistente, anonimize. Checklist em [`recursos/checklist-confidencialidade.md`](recursos/checklist-confidencialidade.md).

---

## Para desenvolvedores

Os artefatos de plataforma são **gerados** a partir de `skills/` e `agents/`, que são a fonte de verdade:

```bash
npm run build
```

Isso regenera os 21 templates Excel, os 30 zips de Skills nativas do ChatGPT (`platforms/chatgpt/skills-zip/`), `AGENTS.md`, `.github/` e `platforms/`. Não requer `npm install` — os gravadores `.xlsx` e `.zip` são próprios, sem dependências.

```bash
npm run validar
```

Valida os 21 arquivos Excel (estrutura OOXML, XML bem formado, quatro abas) e os 30 zips de skills (nome do `SKILL.md` coerente com o zip, sem duplicatas).

O build falha de propósito se as instruções do ChatGPT passarem de 8.000 caracteres (o limite do campo) ou se uma skill nova não estiver classificada em um grupo temático.

Depois de criar ou alterar uma skill, rode `node tools/aplicar-padrao-saida.js` para sincronizar a seção do painel interativo em todos os arquivos (ele substitui a seção existente), e então `npm run build`.

---

## Contribuindo

Contribuições são bem-vindas — especialmente prompts testados em campo, com nota sobre o contexto em que funcionaram. Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

[MIT](LICENSE) — use, adapte e redistribua livremente, inclusive comercialmente.
