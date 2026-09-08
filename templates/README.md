# Templates

Duas famílias: **planilhas Excel** para padronizar a entrada de dados, e **documentos Markdown** para os artefatos de projeto.

---

## Templates Excel — entrada de dados

Uma planilha por ferramenta, em [`excel/`](excel/). Existem para resolver um problema concreto: dado mal estruturado faz a análise começar com dez perguntas de esclarecimento, ou pior, com a IA assumindo coisas erradas em silêncio.

Cada planilha tem quatro abas:

| Aba | Conteúdo |
|---|---|
| **Leia-me** | Para que serve, como preencher, erros que invalidam a análise |
| **Contexto** | Metadados que a análise exige: especificação, período, %R&R, definição operacional |
| **Dados** | A tabela de entrada, com linhas de exemplo marcadas como `EXEMPLO` |
| **Dicionário** | Definição de cada coluna, tipo e obrigatoriedade |

Células amarelas são para preencher. Colunas com `*` no cabeçalho são obrigatórias.

### Catálogo

| # | Arquivo | Ferramenta |
|---|---|---|
| 01 | [`01-estatistica-descritiva.xlsx`](excel/01-estatistica-descritiva.xlsx) | `descriptive-stats` |
| 02 | [`02-analise-grafica.xlsx`](excel/02-analise-grafica.xlsx) | `graphical-analysis` |
| 03 | [`03-teste-normalidade.xlsx`](excel/03-teste-normalidade.xlsx) | `normality-test` |
| 04 | [`04-testes-parametricos.xlsx`](excel/04-testes-parametricos.xlsx) | `parametric-tests` |
| 05 | [`05-anova.xlsx`](excel/05-anova.xlsx) | `anova` |
| 06 | [`06-regressao-simples.xlsx`](excel/06-regressao-simples.xlsx) | `simple-regression` |
| 07 | [`07-carta-de-controle-cep.xlsx`](excel/07-carta-de-controle-cep.xlsx) | `spc-analyzer` |
| 08 | [`08-estudo-de-capabilidade.xlsx`](excel/08-estudo-de-capabilidade.xlsx) | `capability-study` |
| 09 | [`09-msa-gage-rr.xlsx`](excel/09-msa-gage-rr.xlsx) | `msa-gage-rr` |
| 10 | [`10-vsm-mapa-de-fluxo.xlsx`](excel/10-vsm-mapa-de-fluxo.xlsx) | `vsm-builder` |
| 11 | [`11-oee-e-perdas.xlsx`](excel/11-oee-e-perdas.xlsx) | `oee-analyzer` |
| 12 | [`12-trabalho-padronizado.xlsx`](excel/12-trabalho-padronizado.xlsx) | `standard-work` |
| 13 | [`13-evento-kaizen.xlsx`](excel/13-evento-kaizen.xlsx) | `kaizen-event-designer` |
| 14 | [`14-projeto-dmaic.xlsx`](excel/14-projeto-dmaic.xlsx) | `dmaic-navigator` |
| 15 | [`15-analise-de-causa-raiz.xlsx`](excel/15-analise-de-causa-raiz.xlsx) | `rca-facilitator` |
| 16 | [`16-doe-planejamento-experimentos.xlsx`](excel/16-doe-planejamento-experimentos.xlsx) | `doe-planner` |
| 17 | [`17-hipoteses-selecao-de-teste.xlsx`](excel/17-hipoteses-selecao-de-teste.xlsx) | `hypothesis-test-advisor` |
| 18 | [`18-benchmarking.xlsx`](excel/18-benchmarking.xlsx) | `benchmarking-study` |
| 19 | [`19-treinamento-avaliacao.xlsx`](excel/19-treinamento-avaliacao.xlsx) | `training-designer` |
| 20 | [`20-relatorio-a3.xlsx`](excel/20-relatorio-a3.xlsx) | `a3-report` |
| 21 | [`21-plano-de-coleta-de-dados.xlsx`](excel/21-plano-de-coleta-de-dados.xlsx) | genérico, fase Measure |

### Como usar

1. Baixe o template da análise que você vai fazer.
2. Apague as linhas marcadas como `EXEMPLO`.
3. Preencha a aba **Contexto** — especificação, período, %R&R, definição operacional.
4. Preencha a aba **Dados**, uma linha por observação.
5. Anexe o arquivo no seu assistente de IA e peça a análise.

No ChatGPT, ligue o **Code Interpreter** — sem ele o modelo descreve a análise mas não roda os números.

### Formato longo, sempre

Todos os templates usam **formato longo**: uma linha por observação, com colunas identificando grupo, fator e estratificação. Nunca uma coluna por grupo.

É o formato que ANOVA, regressão e cartas de controle exigem, e é o que permite estratificar depois. Se você já tem dados em formato largo, converta antes — ou peça ao assistente para converter.

### As colunas de estratificação

Turno, operador, máquina, cavidade, lote, data. Elas aparecem em quase todos os templates e existem por um motivo:

**Registrar depois é impossível.** Se a coluna ficar vazia agora, a análise por fonte de variação nunca poderá ser feita. É o erro mais caro da fase de medição, porque custa uma nova rodada inteira de coleta.

E é frequentemente onde está a resposta: um processo com variação alta que se decompõe em duas máquinas com variação baixa cada não tem problema de variação — tem problema de centralização entre máquinas, e a solução é muito mais barata.

---

## Templates Markdown — artefatos de projeto

| Template | Fase / Uso |
|---|---|
| [`project-charter.md`](project-charter.md) | Define — inclui o checklist do tollgate |
| [`sipoc.md`](sipoc.md) | Define — com classificação C/X/N das entradas |
| [`plano-de-coleta-de-dados.md`](plano-de-coleta-de-dados.md) | Measure — definição operacional e lista de estratificação |
| [`matriz-causa-efeito.md`](matriz-causa-efeito.md) | Analyze — priorização das entradas a investigar |
| [`fmea.md`](fmea.md) | Analyze / Improve — inclui variante "FMEA da solução" |
| [`plano-de-controle.md`](plano-de-controle.md) | Control — hierarquia de controle e plano de reação |
| [`a3-template.md`](a3-template.md) | Consolidação — com checklist de qualidade do A3 |
| [`agenda-semana-kaizen.md`](agenda-semana-kaizen.md) | Evento Kaizen — preparação, agenda e sustentação |

### Como usar com IA

```text
Preencha este template com os dados abaixo. Onde faltar informação,
escreva [DADO NECESSÁRIO] — não invente nem estime.

TEMPLATE:
[cole o conteúdo do arquivo]

MEUS DADOS:
[cole o que você tem]
```

Depois peça a crítica:

```text
Agora atue como Master Black Belt e critique este documento preenchido
contra o checklist do próprio template. Seja rigoroso.
```

---

## Regenerar os templates Excel

As planilhas são geradas por código, não editadas à mão:

```bash
npm run build:templates
```

Validar o resultado:

```bash
npm run validar
```

A definição de cada template está em [`tools/gerar-templates.js`](../tools/gerar-templates.js), numa tabela — para alterar colunas, textos ou exemplos, edite lá e regenere. O gravador `.xlsx` é próprio, sem dependências externas ([`tools/lib/xlsx.js`](../tools/lib/xlsx.js)), então `npm install` não é necessário.
