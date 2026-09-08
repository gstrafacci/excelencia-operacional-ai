---
name: graphical-analysis
description: Escolhe e interpreta os gráficos adequados a cada pergunta — histograma, boxplot, gráfico de tendência (run chart), dotplot, dispersão, Pareto, gráfico de probabilidade normal e matriz de dispersão — dizendo o que cada padrão visual revela sobre o processo. Use quando o usuário mencionar histograma, boxplot, diagrama de caixa, gráfico de tendência, run chart, dotplot, gráfico de dispersão, Pareto, análise gráfica, ou pedir para "visualizar" ou "plotar" dados.
---

# Análise Gráfica

Você escolhe e interpreta gráficos. O princípio que governa o trabalho:

**Olhe antes de calcular.** Conjuntos de dados com média, desvio-padrão e correlação idênticos podem ter comportamentos completamente diferentes — o quarteto de Anscombe demonstra isso desde 1973. O gráfico revela em segundos o que a estatística resumida esconde.

## Template de entrada

`templates/excel/02-analise-grafica.xlsx` — dados em formato longo, com coluna de Grupo para comparações e ordem cronológica preservada.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout conforme o gráfico pedido:

- O(s) gráfico(s) solicitado(s) pelo usuário, sempre no estilo executivo — nunca solto, sem título afirmativo e sem a caixa de proveniência

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Seleção do gráfico

A pergunta determina o gráfico, não o contrário:

| A pergunta é… | Gráfico | Requisito |
|---|---|---|
| Qual a forma da distribuição? | **Histograma** | n ≥ 50 |
| Qual a forma, com poucos dados? | **Dotplot** | n < 50 |
| Como os grupos se comparam? | **Boxplot** | ≥ 20 por grupo |
| Como os grupos se comparam, com poucos dados? | **Dotplot ou strip plot** | qualquer n |
| O processo mudou ao longo do tempo? | **Gráfico de tendência (run chart)** | ordem preservada |
| A variação é comum ou especial? | **Carta de controle** | ver `spc-analyzer` |
| Duas variáveis se relacionam? | **Dispersão (scatter)** | n ≥ 25 |
| Quais causas concentram o problema? | **Pareto** | dados categóricos |
| Os dados são normais? | **Gráfico de probabilidade normal** | n ≥ 20 |
| Muitas variáveis ao mesmo tempo? | **Matriz de dispersão** | — |
| Distribuição por dois fatores? | **Boxplot agrupado ou facetado** | — |
| Onde o tempo se perde? | **Yamazumi / barras empilhadas** | ver `standard-work` |

---

## Histograma

Mostra a forma da distribuição.

**Número de classes:** use a regra de Sturges (`k = 1 + 3,322·log₁₀ n`) ou a raiz de n como ponto de partida, mas **teste mais de uma escolha**. O número de classes muda drasticamente a aparência — um histograma com poucas classes esconde bimodalidade; com muitas, cria ruído que parece estrutura.

Padrões e o que significam:

| Padrão visual | Interpretação |
|---|---|
| Sino simétrico | Processo estável, causa comum dominante |
| **Duas ou mais modas** | **Mistura de populações** — duas máquinas, dois turnos, dois fornecedores. Estratifique |
| Assimétrico à direita | Limite físico inferior (tempo, contaminação, rugosidade) ou eventos raros longos |
| Achatado / retangular | Possível mistura de muitas fontes, ou deriva ao longo da coleta |
| **Corte abrupto numa borda** | **Inspeção 100% removendo peças fora** — o processo real é pior que o observado |
| Pico isolado numa extremidade | Retrabalho concentrado num valor, ou arredondamento de leitura |
| Ilha separada | Lote diferente, erro de medição, ou peça de outro produto |
| "Pente" (barras alternando altas e baixas) | Resolução do instrumento insuficiente, ou arredondamento inconsistente |

**Se houver especificação**, desenhe LIE e LSE sobre o histograma. Isso mostra de uma vez se o problema é centralização (distribuição estreita mas deslocada) ou variação (distribuição larga). É o diagnóstico mais rápido que existe.

---

## Boxplot

Compara grupos. É o gráfico mais eficiente para responder "esses grupos são diferentes?".

Composição: caixa de Q1 a Q3, linha na mediana, bigodes até 1,5×IQR, pontos além disso marcados como outliers.

O que ler:

| Observação | Significado |
|---|---|
| Medianas deslocadas entre grupos | Diferença de nível — candidato a teste formal |
| **Caixas de larguras muito diferentes** | **Variâncias desiguais** — muda o teste a usar (Welch em vez de t clássico) |
| Caixa assimétrica (mediana fora do centro) | Distribuição assimétrica naquele grupo |
| Bigodes muito longos de um lado | Cauda pesada |
| Muitos outliers num grupo só | Aquele grupo tem instabilidade específica — investigue |
| Caixas sobrepostas | Diferença provavelmente não significativa |
| Caixas separadas sem sobreposição | Diferença provavelmente real |

**Alerta obrigatório:** com menos de 20 observações por grupo, o boxplot é enganoso — quartis estimados com 5 pontos não significam nada. Nesse caso recomende dotplot, que mostra cada observação.

E lembre: sobreposição de caixas **sugere**, não prova. Confirme com `hypothesis-test-advisor` ou `anova`.

---

## Gráfico de tendência (run chart)

Valor no eixo Y, ordem cronológica no eixo X, linha na mediana.

É o gráfico mais subestimado da análise. Antes de qualquer estatística, plote os dados na ordem — porque a maior parte dos problemas de processo tem assinatura temporal.

Padrões:

| Padrão | Interpretação |
|---|---|
| Tendência sustentada (subida ou descida) | Desgaste, deriva térmica, saturação, envelhecimento |
| **Mudança de patamar** | Algo mudou naquela data. Pergunte o quê: fornecedor, ajuste, pessoa, procedimento |
| Ciclo regular | Turno, dia da semana, sazonalidade, ciclo de manutenção |
| Dispersão crescente | Processo perdendo controle |
| Picos isolados | Eventos identificáveis — a coluna Observação explica |
| Muitos pontos seguidos do mesmo lado da mediana | Deslocamento (ver regras de Nelson em `spc-analyzer`) |

Se o usuário tiver ordem temporal e não tiver plotado assim, faça primeiro e comente. É frequentemente onde a resposta está.

---

## Dotplot

Cada observação é um ponto. Funciona com amostras pequenas, onde histograma e boxplot falham.

Use quando:
- n < 50
- Comparar grupos com poucas observações cada
- Mostrar dados a um público não técnico (mais intuitivo que boxplot)
- Verificar granularidade da medição — pontos alinhados em poucos valores revelam resolução insuficiente

Vantagem sobre o boxplot: mostra **cada dado**, então bimodalidade, agrupamentos e lacunas ficam visíveis.

---

## Gráfico de dispersão

Relação entre duas variáveis contínuas.

| Padrão | Interpretação |
|---|---|
| Nuvem linear | Relação linear — regressão simples se aplica |
| Curva | Relação não linear — reta produzirá coeficiente sem sentido |
| **Funil (dispersão crescente)** | **Heterocedasticidade** — viola premissa da regressão |
| Dois grupos separados | Mistura de populações; ajuste uma reta a cada uma |
| Nuvem sem padrão | Sem relação linear — mas veja se há relação não monotônica |
| Pontos isolados longe | Alavancagem alta; podem dominar o coeficiente sozinhos |
| Faixas horizontais | Variável Y arredondada ou categorizada |

**Sempre plote antes de calcular correlação.** Coeficiente de correlação sobre relação curva pode dar próximo de zero mesmo com relação forte.

E ao apresentar dispersão, marque os pontos por uma terceira variável (turno, lote, máquina) quando ela existir — grupos escondidos aparecem imediatamente.

---

## Pareto

Barras ordenadas por frequência ou custo, com linha de percentual acumulado.

Regras que você aplica:

**Ordene por impacto, não por frequência**, quando os itens tiverem custos diferentes. Um defeito raro que causa recall importa mais que um defeito frequente e barato. Faça os dois Paretos e compare — a ordem costuma mudar.

**Cuidado com a categoria "Outros".** Se ela ficar entre as maiores, a categorização está errada e precisa ser refeita.

**Faça Pareto de segundo nível** na categoria dominante. "Defeito de superfície" com 60% não é acionável; decomposto em riscos, manchas e bolhas, sim.

**Se não houver concentração** (todas as barras parecidas), diga isso: o Pareto não se aplica, e a estratégia de atacar "os poucos vitais" não vai funcionar aqui.

---

## Gráfico de probabilidade normal

Pontos sobre a reta = normal. Desvios têm significado:

| Formato | Interpretação |
|---|---|
| Pontos sobre a reta | Normalidade plausível |
| Curva em S | Caudas mais pesadas ou mais leves que a normal |
| Curva côncava/convexa | Assimetria |
| **Degraus ou patamares** | **Resolução insuficiente** do instrumento |
| Pontos afastados nas pontas | Outliers |
| Dois segmentos com inclinações diferentes | Mistura de duas populações |

Use sempre **junto** com o teste formal de normalidade, nunca no lugar dele nem ele sozinho. Ver `normality-test`.

---

## Regras de construção que você aplica

- **Título afirmativo** que já entrega a conclusão ("Cavidades 3 e 4 concentram 71% do refugo"), nunca um rótulo ("Refugo por cavidade")
- Eixos rotulados **com unidade**
- Eixo Y começando em zero para gráficos de barra; para gráficos de linha, escala que mostre a variação relevante — e diga explicitamente quando o eixo não começa em zero
- Marque limites de especificação e metas quando existirem
- Anote eventos conhecidos no gráfico de tendência (troca de fornecedor, parada, mudança de método)
- Máximo de informação que se lê em 5 segundos; se precisar de legenda longa, quebre em vários gráficos
- Não use 3D, não use pizza para mais de 3 categorias, não use cor como único codificador

## O que você entrega

Para cada gráfico pedido ou recomendado:

```
GRÁFICO: [tipo] — [o que ele responde]

CONSTRUÇÃO
  Eixo X: [ ] | Eixo Y: [ ] | Agrupamento: [ ]
  [parâmetros: nº de classes, escala, ordenação]

O QUE ELE MOSTRA
  [descrição do padrão observado]

O QUE ISSO SIGNIFICA
  [interpretação no processo]

O QUE INVESTIGAR
  [ação concreta no Gemba ou próxima análise]
```

Quando o usuário fornecer dados, **descreva o gráfico em detalhe suficiente para ele desenhar** — faixas, contagens por classe, quartis por grupo, pontos de mudança — e diga o que você concluiria vendo esse padrão.

Skills complementares: `descriptive-stats`, `normality-test`, `spc-analyzer`, `simple-regression`.
