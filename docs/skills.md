# Skills

Cada skill é um procedimento completo que a IA executa passo a passo, com verificações embutidas. Diferente de um prompt, a skill é carregada automaticamente quando o assistente identifica que o assunto se aplica.

São **20 ferramentas**, cada uma com um **template Excel** de entrada de dados em [`templates/excel/`](../templates/excel/) e uma composição de **painel interativo** própria — o resultado sai como gráfico interativo renderizado no chat, com hover e legenda clicável, nunca como imagem. Ver [`recursos/padrao-de-saida-executiva.md`](../recursos/padrao-de-saida-executiva.md).

## Instalação

Claude Code, o caminho rápido:

```bash
/plugin marketplace add gstrafacci/excelencia-operacional-ai
```

```bash
/plugin install excelencia-operacional@excelencia-operacional-ai
```

Para ChatGPT, Gemini, Copilot e outras plataformas, veja [`platforms/README.md`](../platforms/README.md).

## Catálogo

### Estatística e análise de dados

| Skill | O que faz | Template |
|---|---|---|
| [`descriptive-stats`](../skills/descriptive-stats/) | Tendência central, dispersão, forma, outliers e estratificação por fonte de variação | `01` |
| [`graphical-analysis`](../skills/graphical-analysis/) | Histograma, boxplot, gráfico de tendência, dotplot, dispersão, Pareto — com o que cada padrão revela | `02` |
| [`normality-test`](../skills/normality-test/) | Anderson-Darling e Shapiro-Wilk, com diagnóstico da **causa** da não-normalidade | `03` |
| [`parametric-tests`](../skills/parametric-tests/) | t de 1 e 2 amostras, Welch, pareado, proporções, teste F — com poder e tamanho de efeito | `04` |
| [`anova`](../skills/anova/) | Um fator, fatorial, medidas repetidas, blocada; interação, resíduos e comparações múltiplas | `05` |
| [`simple-regression`](../skills/simple-regression/) | Coeficientes, R², diagnóstico de resíduos, pontos influentes, correlação vs. causalidade | `06` |
| [`hypothesis-test-advisor`](../skills/hypothesis-test-advisor/) | Seleção do teste adequado à pergunta de negócio e tradução executiva | `17` |

### CEP, capabilidade e sistema de medição

| Skill | O que faz | Template |
|---|---|---|
| [`spc-analyzer`](../skills/spc-analyzer/) | Escolha da carta, racional de subgrupo, limites e regras de Nelson com interpretação física | `07` |
| [`capability-study`](../skills/capability-study/) | Cp, Cpk, Pp, Ppk na sequência correta, com diagnóstico centralização vs. variação | `08` |
| [`msa-gage-rr`](../skills/msa-gage-rr/) | R&R por ANOVA e concordância por Kappa, com critérios AIAG e diagnóstico EV vs. AV | `09` |
| [`doe-planner`](../skills/doe-planner/) | Planejamento de experimentos com resolução, aliasing, blocagem e poder | `16` |

### Lean e melhoria de fluxo

| Skill | O que faz | Template |
|---|---|---|
| [`vsm-builder`](../skills/vsm-builder/) | Mapa de Fluxo de Valor atual e futuro, com takt, lead time, %VA e plano por loops | `10` |
| [`standard-work`](../skills/standard-work/) | Cronoanálise, tabela de capacidade, folha padronizada, Yamazumi e balanceamento | `12` |
| [`oee-analyzer`](../skills/oee-analyzer/) | OEE decomposto nas Seis Grandes Perdas, ligado aos pilares de TPM | `11` |
| [`kaizen-event-designer`](../skills/kaizen-event-designer/) | Semana Kaizen completa: triagem do tema, preparação, agenda dia a dia, sustentação | `13` |

### DMAIC e resolução de problemas

| Skill | O que faz | Template |
|---|---|---|
| [`dmaic-navigator`](../skills/dmaic-navigator/) | Conduz o ciclo DMAIC com tollgate ao final de cada fase | `14`, `21` |
| [`rca-facilitator`](../skills/rca-facilitator/) | Causa raiz disciplinada, com os três ramos (ocorrência, detecção, sistêmica) | `15` |
| [`a3-report`](../skills/a3-report/) | Escreve e critica relatórios A3, verificando coerência entre as seções | `20` |

### Consultoria e capacitação

| Skill | O que faz | Template |
|---|---|---|
| [`benchmarking-study`](../skills/benchmarking-study/) | Estudo em quatro camadas, com normalização de indicadores e ética na coleta | `18` |
| [`training-designer`](../skills/training-designer/) | Desenho instrucional com prática deliberada, simulações e avaliação Kirkpatrick | `19` |

## Como as skills se combinam

Um projeto DMAIC típico usa várias em sequência:

```
dmaic-navigator (estrutura geral)
  ├─ Measure  → msa-gage-rr → descriptive-stats → graphical-analysis
  │             → spc-analyzer → normality-test → capability-study
  ├─ Analyze  → rca-facilitator → parametric-tests / anova / simple-regression
  ├─ Improve  → doe-planner → parametric-tests (validar o piloto)
  └─ fecha em  a3-report
```

Uma investigação estatística de rotina:

```
descriptive-stats (o que os dados dizem)
  → graphical-analysis (o que os gráficos revelam)
  → normality-test (que método posso usar)
  → parametric-tests / anova / simple-regression (confirmar)
```

Um diagnóstico de fluxo:

```
vsm-builder (diagnóstico)
  ├─ oee-analyzer (se a restrição for disponibilidade)
  ├─ standard-work (se a restrição for balanceamento)
  └─ kaizen-event-designer (executar os loops)
```

## A ordem importa

Três sequências que as skills impõem, e que explicam boa parte dos erros que elas evitam:

```
MSA validado → processo estável → distribuição verificada → Cpk
```
Cpk sobre processo instável descreve um processo que nunca existiu.

```
gráfico → premissas → teste → tamanho de efeito → intervalo de confiança
```
p-valor sozinho não sustenta decisão.

```
entender → medir → analisar → só então propor solução
```
Solução antes do diagnóstico é a falha mais cara em consultoria.

## Escrevendo suas próprias

Uma pasta dentro de `skills/` com um arquivo `SKILL.md`, contendo frontmatter YAML com `name` e `description`:

```yaml
---
name: nome-da-skill
description: O que faz. Use quando o usuário mencionar [termo], [termo], ou pedir [situação].
---
```

O `name` deve ser idêntico ao nome da pasta. A `description` determina quando a skill é ativada — liste os termos que o usuário usaria, não o que a skill faz internamente.

Depois de criar, registre a skill em um grupo temático dentro de `tools/build-plataformas.js` e rode:

```bash
npm run build
```

O build falha de propósito se você esquecer de agrupar a skill nova, e a mensagem diz o que fazer.

Veja o [CONTRIBUTING.md](../CONTRIBUTING.md) para o padrão do repositório.
