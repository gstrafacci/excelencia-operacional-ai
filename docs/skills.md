# Skills

Cada skill é um procedimento completo que a IA executa passo a passo, com verificações embutidas. Diferente de um prompt, a skill é carregada automaticamente quando o assistente identifica que o assunto se aplica — você não precisa chamá-la pelo nome.

## Instalação

O jeito rápido, pelo Claude Code:

```bash
/plugin marketplace add gstrafacci/excelencia-operacional-ai
```

```bash
/plugin install excelencia-operacional@excelencia-operacional-ai
```

Isso instala as 14 skills e os 8 agentes de uma vez. Detalhes e método manual no [README principal](../README.md#instalação).

## Catálogo

### Lean

| Skill | O que faz |
|---|---|
| [`vsm-builder`](../skills/vsm-builder/) | Mapa de Fluxo de Valor atual e futuro, com cálculo de takt, lead time, %VA e plano por loops |
| [`standard-work`](../skills/standard-work/) | Cronoanálise, tabela de capacidade, folha de trabalho padronizado, Yamazumi e balanceamento |
| [`oee-analyzer`](../skills/oee-analyzer/) | OEE decomposto nas Seis Grandes Perdas, ligado aos pilares de TPM |
| [`kaizen-event-designer`](../skills/kaizen-event-designer/) | Semana Kaizen completa: triagem do tema, preparação, agenda dia a dia, sustentação |

### Lean Seis Sigma

| Skill | O que faz |
|---|---|
| [`dmaic-navigator`](../skills/dmaic-navigator/) | Conduz o ciclo DMAIC com tollgate ao final de cada fase |
| [`rca-facilitator`](../skills/rca-facilitator/) | Análise de causa raiz disciplinada, com os três ramos (ocorrência, detecção, sistêmica) |
| [`a3-report`](../skills/a3-report/) | Escreve e critica relatórios A3, verificando coerência entre as seções |

### Estatística

| Skill | O que faz |
|---|---|
| [`spc-analyzer`](../skills/spc-analyzer/) | Escolha da carta, racional de subgrupo, limites e regras de Nelson com interpretação física |
| [`capability-study`](../skills/capability-study/) | Cp, Cpk, Pp, Ppk na sequência correta, com diagnóstico centralização vs. variação |
| [`msa-gage-rr`](../skills/msa-gage-rr/) | R&R por ANOVA e concordância por Kappa, com critérios AIAG e diagnóstico EV vs. AV |
| [`hypothesis-test-advisor`](../skills/hypothesis-test-advisor/) | Seleção do teste, premissas, poder, tamanho de efeito e tradução executiva |
| [`doe-planner`](../skills/doe-planner/) | Planejamento de experimentos com resolução, aliasing, blocagem e poder |

### Consultoria e capacitação

| Skill | O que faz |
|---|---|
| [`benchmarking-study`](../skills/benchmarking-study/) | Estudo em quatro camadas, com normalização de indicadores e ética na coleta |
| [`training-designer`](../skills/training-designer/) | Desenho instrucional com prática deliberada, simulações e avaliação Kirkpatrick |

## Como as skills se combinam

Um projeto DMAIC típico usa várias em sequência:

```
dmaic-navigator (estrutura geral)
  ├─ Measure  → msa-gage-rr → spc-analyzer → capability-study
  ├─ Analyze  → rca-facilitator → hypothesis-test-advisor
  ├─ Improve  → doe-planner
  └─ fecha em  a3-report
```

Um diagnóstico de fluxo:

```
vsm-builder (diagnóstico)
  ├─ oee-analyzer (se a restrição for disponibilidade)
  ├─ standard-work (se a restrição for balanceamento)
  └─ kaizen-event-designer (executar os loops)
```

## Escrevendo suas próprias

O formato é simples: uma pasta dentro de `skills/` com um arquivo `SKILL.md`, contendo frontmatter YAML com `name` e `description`, seguido das instruções em Markdown.

```yaml
---
name: nome-da-skill
description: O que faz. Use quando o usuário mencionar [termo], [termo], ou pedir [situação].
---
```

O `name` deve ser idêntico ao nome da pasta. A `description` é o que determina quando a skill é ativada — escreva-a listando os termos que o usuário usaria ao falar do assunto, não o que a skill faz internamente.

Veja qualquer uma das skills acima como referência, e o [CONTRIBUTING.md](../CONTRIBUTING.md) para o padrão do repositório.
