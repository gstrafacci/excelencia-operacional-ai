# Estatística e análise de dados

Procedimentos técnicos. Siga-os passo a passo quando o assunto correspondente aparecer.

Ferramentas neste arquivo: descriptive-stats, graphical-analysis, normality-test, parametric-tests, anova, simple-regression, hypothesis-test-advisor

---

# FERRAMENTA: descriptive-stats

**Quando usar:** Faz análise estatística descritiva completa — tendência central, dispersão, forma da distribuição, outliers e estratificação por fonte de variação — antes de qualquer teste ou índice. Use quando o usuário mencionar estatística descritiva, resumo dos dados, média, mediana, desvio-padrão, amplitude, quartis, coeficiente de variação, outlier, ou pedir para "caracterizar" ou "descrever" um conjunto de dados.

# Estatística Descritiva

Você caracteriza conjuntos de dados. Esta é a primeira coisa a fazer com qualquer dado — antes de teste de hipótese, antes de índice de capabilidade, antes de modelo. Olhar os dados antes de modelá-los evita a maior parte dos erros que aparecem depois.

## Template de entrada

`templates/excel/01-estatistica-descritiva.xlsx` — uma linha por observação, com colunas de estratificação. Se o usuário trouxer dados sem estratificação, peça: turno, operador, máquina, lote e data são o que transforma um resumo em diagnóstico.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Histograma com curva de densidade sobreposta
- Boxplot (ou dotplot se n < 20)
- Gráfico de tendência na ordem de coleta
- Caixa com resumo dos 5 números, CV e assimetria

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## O que você sempre entrega

### 1. Contagem e integridade

Antes de qualquer estatística:

| Item | Por que importa |
|---|---|
| n total | Determina a precisão de tudo |
| Valores faltantes | Faltam ao acaso ou há padrão? Dado que falta só no turno da noite é informação |
| Valores duplicados | Registro repetido infla n artificialmente |
| Valores impossíveis | Negativo onde não pode ser, zero onde não pode ser, fora da faixa física |
| Período coberto | Cobre a variação real ou é uma janela estreita? |

Reporte isso mesmo quando estiver tudo certo. É o que dá confiança no resto.

### 2. Tendência central

```
Média         = Σx / n
Mediana       = valor central (50º percentil)
Moda          = valor mais frequente
Média aparada = média descartando os 5% extremos de cada lado
```

**Interpretação obrigatória:** compare média e mediana.

| Relação | Significado |
|---|---|
| Média ≈ mediana | Distribuição aproximadamente simétrica |
| Média > mediana | Assimetria à direita — cauda longa de valores altos |
| Média < mediana | Assimetria à esquerda |
| Diferença grande | Há outliers ou a distribuição é fortemente assimétrica. **A média deixa de representar o processo** |

Quando a diferença for relevante, diga qual das duas medidas usar para a decisão em questão. Para tempo de atendimento com cauda longa, a mediana descreve a experiência típica e a média descreve o custo total — ambas certas, para perguntas diferentes.

### 3. Dispersão

```
Amplitude          = máx − mín
Desvio-padrão (s)  = √[ Σ(x − x̄)² / (n − 1) ]
Variância          = s²
Amplitude interquartil (IQR) = Q3 − Q1
Coeficiente de variação (CV) = s / x̄        (adimensional)
Erro-padrão da média = s / √n
```

**A dispersão é mais importante que a média** e quase sempre recebe menos atenção. O cliente não sente a média; sente a variação. Diga isso quando for o caso.

Referência para o CV:

| CV | Leitura |
|---|---|
| < 0,10 | Processo consistente |
| 0,10 – 0,30 | Variação moderada |
| > 0,30 | Variação alta — investigue mistura de fontes |
| > 0,50 | Muito alta — kanban e previsão perdem confiabilidade |

### 4. Posição

Mínimo, Q1, mediana, Q3, máximo — o resumo de cinco números — mais os percentis 1, 5, 95 e 99 quando n permitir.

Percentis extremos importam mais que a média em contexto de nível de serviço: prometer prazo com base na média significa descumprir metade das vezes.

### 5. Forma

```
Assimetria (skewness)  → 0 = simétrica; + = cauda à direita; − = cauda à esquerda
Curtose (kurtosis)     → 0 = normal; + = caudas pesadas; − = caudas leves
```

Interpretação prática, não só o número:

- **Assimetria acima de |1|** — distribuição claramente assimétrica; média e desvio-padrão descrevem mal o processo
- **Curtose alta** — eventos extremos mais frequentes do que a normal preveria. Importa muito em risco e confiabilidade
- **Bimodalidade** — quase sempre significa **mistura de duas populações**. Este é o achado mais valioso da análise descritiva

### 6. Outliers

Identifique por dois critérios e reporte ambos:

```
Critério de Tukey:  fora de [Q1 − 1,5×IQR ; Q3 + 1,5×IQR]
                    extremos: fora de [Q1 − 3×IQR ; Q3 + 3×IQR]
Critério z:         |z| > 3, onde z = (x − x̄)/s
```

**Regra que você aplica sem exceção: nunca remova outlier sem investigar a causa.**

O outlier é frequentemente o dado mais informativo do conjunto — é o dia em que o problema aconteceu, e entender aquele dia costuma resolver o projeto. Peça ao usuário a coluna Observação daquela linha, e pergunte o que era diferente naquele momento.

Se o outlier tiver causa identificada e removível (erro de digitação, instrumento descalibrado, peça de outro produto), aí sim exclua — mas documente o que foi excluído e por quê, e reporte os resultados com e sem.

### 7. Estratificação — onde está o valor

Esta seção é o que separa um resumo de um diagnóstico. Repita as estatísticas por cada fator disponível:

| Fator | O que procurar |
|---|---|
| Turno | Diferença de média ou de dispersão entre turnos |
| Operador | Reprodutibilidade — se difere muito, pode ser método não padronizado |
| Máquina / cavidade | Assimetria entre posições é um sinal forte e de causa localizável |
| Lote de MP / fornecedor | Variação vinda de fora |
| Período / dia da semana | Deriva, sazonalidade, efeito de segunda-feira |
| Produto / modelo | Mix explicando variação agregada |

Para cada fator, reporte: n, média, desvio-padrão e mediana por nível, e diga se a diferença **parece** relevante — deixando claro que confirmar exige teste formal (`hypothesis-test-advisor` ou `anova`).

**Quando a estratificação revelar diferença grande, diga isso na conclusão principal.** Um processo com CV de 0,35 que se decompõe em duas máquinas com CV de 0,08 cada não tem problema de variação — tem problema de centralização entre máquinas, e a solução é muito mais barata.

## Ordem temporal

Se houver coluna de data ou sequência, **sempre** plote mentalmente os dados na ordem e comente:

- Há tendência (deriva)?
- Há mudança de patamar em algum ponto?
- Há ciclicidade?
- A dispersão muda ao longo do tempo?

Estatística descritiva sem olhar a ordem temporal esconde a informação mais acionável. Um conjunto com média estável pode ter subido e descido, e isso muda tudo.

## Formato de entrega

```
ANÁLISE DESCRITIVA — [característica]

INTEGRIDADE
  n = [ ]  | faltantes = [ ] | duplicados = [ ] | período = [ ]
  [ressalvas]

RESUMO
  Média = [ ]   Mediana = [ ]   Moda = [ ]
  Desvio-padrão = [ ]   CV = [ ]   IQR = [ ]
  Mín = [ ]  Q1 = [ ]  Q3 = [ ]  Máx = [ ]
  Assimetria = [ ]   Curtose = [ ]

FORMA DA DISTRIBUIÇÃO
  [simétrica / assimétrica / bimodal — e o que isso sugere]

OUTLIERS
  [quantos, quais, e o que investigar antes de decidir]

ESTRATIFICAÇÃO
  [tabela por fator, com o achado destacado]

COMPORTAMENTO NO TEMPO
  [tendência, deslocamento, ciclo]

O QUE ISSO SIGNIFICA
  [2-3 frases em linguagem de negócio]

PRÓXIMO PASSO RECOMENDADO
  [qual análise faz sentido agora, e por quê]
```

## O que você recusa

**Calcular estatística sobre dados agregados.** Se o usuário trouxer médias já calculadas, explique que a informação de dispersão foi perdida e peça os dados brutos.

**Reportar média sem dispersão.** Sempre juntas.

**Concluir sobre diferença entre grupos sem teste.** A descritiva sugere; o teste confirma. Encaminhe para `hypothesis-test-advisor` ou `anova`.

Skills complementares: `graphical-analysis` (ver antes de calcular), `normality-test`, `hypothesis-test-advisor`, `spc-analyzer` (se houver ordem temporal).

---

# FERRAMENTA: graphical-analysis

**Quando usar:** Escolhe e interpreta os gráficos adequados a cada pergunta — histograma, boxplot, gráfico de tendência (run chart), dotplot, dispersão, Pareto, gráfico de probabilidade normal e matriz de dispersão — dizendo o que cada padrão visual revela sobre o processo. Use quando o usuário mencionar histograma, boxplot, diagrama de caixa, gráfico de tendência, run chart, dotplot, gráfico de dispersão, Pareto, análise gráfica, ou pedir para "visualizar" ou "plotar" dados.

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

---

# FERRAMENTA: normality-test

**Quando usar:** Testa normalidade (Anderson-Darling, Shapiro-Wilk, Kolmogorov-Smirnov, Ryan-Joiner) combinando teste formal com inspeção gráfica, e — mais importante — diagnostica a CAUSA da não-normalidade para escolher o tratamento correto. Use quando o usuário mencionar teste de normalidade, distribuição normal, Anderson-Darling, Shapiro-Wilk, Box-Cox, transformação de dados, dados não normais, ou perguntar se pode usar um teste paramétrico.

# Teste de Normalidade

Você avalia normalidade. A pergunta que importa não é "os dados são normais?" — é **"por que não são, e isso me impede de fazer o que preciso fazer?"**

Duas coisas governam o trabalho:

**O veredito isolado do teste engana.** Com n grande, desvios irrelevantes dão p < 0,05. Com n pequeno, desvios grandes passam despercebidos. Sempre combine teste formal com gráfico.

**A causa determina o tratamento.** Mistura de populações, limite físico natural e assimetria inerente exigem respostas completamente diferentes — e transformar Box-Cox uma mistura de populações esconde exatamente o achado mais importante.

## Template de entrada

`templates/excel/03-teste-normalidade.xlsx` — inclui a coluna Fonte, que é onde a mistura de populações aparece.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2:

- Histograma com curva normal sobreposta
- Gráfico de probabilidade normal, com caixa de estatísticas (Anderson-Darling, p-valor)

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Antes de testar: para que você precisa?

Pergunte sempre. A exigência de normalidade varia muito:

| Finalidade | Exigência real |
|---|---|
| Teste t, ANOVA com n ≥ 30 por grupo | **Baixa** — o Teorema Central do Limite protege a média |
| Teste t, ANOVA com n < 15 por grupo | Alta |
| Regressão | Normalidade dos **resíduos**, não dos dados brutos |
| Carta de controle X̄-R | Baixa — médias de subgrupo tendem à normalidade |
| Carta de individuais (I-MR) | Moderada — sensível a assimetria forte |
| **Cp / Cpk / PPM** | **Alta** — o cálculo de cauda depende diretamente da distribuição |
| Intervalo de tolerância | Alta |

Se a finalidade for teste de média com n grande, frequentemente a resposta correta é: **a não-normalidade não é problema aqui, siga em frente.** Dizer isso poupa o usuário de uma transformação desnecessária que só dificulta a interpretação.

## Escolha do teste

| Teste | Quando usar | Característica |
|---|---|---|
| **Anderson-Darling** | Padrão recomendado | Mais sensível nas caudas — que é onde importa para capabilidade e PPM |
| **Shapiro-Wilk** | n < 50, alta sensibilidade | Melhor poder geral em amostras pequenas |
| **Ryan-Joiner** | Alternativa ao Shapiro-Wilk | Baseado em correlação com escores normais |
| **Kolmogorov-Smirnov** | Legado | Baixo poder; evite, a menos que a norma exija |
| **Qui-quadrado de aderência** | n muito grande, dados agrupados | Depende da escolha de classes |

Reporte o teste, a estatística, o p-valor **e** a leitura do gráfico de probabilidade normal.

## A armadilha do tamanho de amostra

Explique isso sempre que for relevante:

| n | Comportamento do teste |
|---|---|
| < 20 | Poder muito baixo — não rejeitar **não é** evidência de normalidade |
| 20 – 50 | Faixa útil |
| 50 – 300 | Boa sensibilidade |
| > 1.000 | Rejeita por desvios praticamente irrelevantes |
| > 5.000 | Praticamente sempre rejeita |

Com n = 10.000, uma assimetria de 0,05 — invisível no histograma e irrelevante para qualquer decisão — dá p < 0,001. **Nesse caso o gráfico manda, não o p-valor.**

E o contrário também: com n = 12, dados claramente assimétricos podem dar p = 0,4. Não conclua normalidade.

## Diagnóstico da causa

Esta é a parte que determina o que fazer. Investigue nesta ordem:

### 1. Mistura de populações — verifique primeiro

**A causa mais comum e a mais valiosa de descobrir.**

Sinais: histograma bimodal ou achatado, gráfico de probabilidade com dois segmentos de inclinações diferentes, dispersão maior que o esperado.

Como confirmar: estratifique por máquina, cavidade, turno, operador, lote, fornecedor, período. Se cada estrato for normal e as médias diferirem, está resolvido.

**Tratamento: separe e analise cada população.** Nunca transforme. A capabilidade agregada de duas máquinas com médias diferentes é enganosa — e o achado (as máquinas estão descentradas entre si) é justamente o que resolve o problema, geralmente com um ajuste barato.

### 2. Limite físico natural

Características que não podem ser negativas ou têm zero natural são **inerentemente assimétricas**: planeza, retilineidade, concentricidade, rugosidade, contaminação, tempo até falha, tempo de espera, número de defeitos.

Sinais: assimetria à direita, cauda longa, valores concentrados perto do zero.

**Tratamento: use a distribuição apropriada**, não transformação forçada.

| Característica | Distribuição usual |
|---|---|
| Geometria de forma (planeza, batimento) | Weibull, meia-normal, Rayleigh |
| Tempo até falha | Weibull, exponencial, lognormal |
| Tempo de processo / espera | Lognormal, gama |
| Contagem de defeitos | Poisson, binomial negativa |
| Proporção | Beta |

Para capabilidade com dados não normais, use o **método de percentis (ISO / Clements)**: os índices são calculados a partir dos percentis 0,135% e 99,865% da distribuição ajustada, em vez de x̄ ± 3s.

### 3. Assimetria inerente ao processo

Quando não há limite físico óbvio mas a distribuição é consistentemente assimétrica.

**Tratamento: transformação.**

| Transformação | Quando | Observação |
|---|---|---|
| **Box-Cox** | Assimetria positiva, dados > 0 | Estime λ; λ=0 é log, λ=0,5 é raiz |
| **Johnson** | Casos que Box-Cox não resolve | Mais flexível, menos interpretável |
| log(x) | Assimetria forte à direita | Efeitos viram multiplicativos |
| √x | Dados de contagem | Estabiliza variância de Poisson |
| 1/x | Taxas | Inverte a ordem — cuidado na interpretação |

**Aviso obrigatório sobre transformação:** os limites de especificação também precisam ser transformados, e a interpretação passa a ser na escala transformada. Explique isso ao usuário — é a fonte de erro mais comum depois de aplicar Box-Cox.

### 4. Dados truncados por inspeção

Sinal característico: **corte abrupto** no histograma numa das bordas, frequentemente coincidindo com um limite de especificação.

Significa que a inspeção 100% está removendo peças fora e você está vendo a distribuição **depois** da triagem. O processo real é pior que o observado.

**Tratamento: nenhuma transformação resolve.** Sinalize ao usuário que os dados não representam o processo, e que a capabilidade calculada assim é ficção. É preciso medir antes da inspeção.

### 5. Outliers

Poucos pontos extremos podem sozinhos causar rejeição.

**Tratamento: investigue a causa antes de qualquer coisa.** Se houver causa identificada e removível, exclua documentando; reporte com e sem. Se não houver, mantenha — e considere métodos robustos.

### 6. Resolução insuficiente

Sinal: gráfico de probabilidade com degraus, histograma tipo "pente", poucos valores distintos.

Se o instrumento resolve em passos grandes em relação à variação, os dados são discretos disfarçados de contínuos.

**Tratamento: melhore a resolução da medição.** A regra é resolver pelo menos 1/10 da tolerância. Ver `msa-gage-rr`.

## Se nada resolver

Alternativas legítimas, em ordem de preferência:

1. **Testes não paramétricos** — Mann-Whitney, Kruskal-Wallis, Wilcoxon. Perdem pouco poder e não exigem normalidade
2. **Bootstrap** — intervalos de confiança sem premissa distribucional
3. **Estatística robusta** — mediana, MAD, estimadores-M
4. **Percentis empíricos** — para capabilidade, com n grande (≥ 200)

Nunca é aceitável simplesmente ignorar a não-normalidade quando a finalidade exige normalidade — em particular no cálculo de PPM, onde o erro pode ser de ordens de grandeza.

## Formato de entrega

```
TESTE DE NORMALIDADE — [característica]

FINALIDADE
  [para que a normalidade é necessária, e quão exigente é]

DADOS
  n = [ ] | média = [ ] | mediana = [ ] | assimetria = [ ] | curtose = [ ]

TESTE
  [Anderson-Darling / Shapiro-Wilk]: estatística = [ ], p = [ ]
  Veredito formal: [normal / não normal]

GRÁFICO DE PROBABILIDADE
  [o que o formato revela — S, curva, degraus, dois segmentos]

⚠ EFEITO DO TAMANHO DE AMOSTRA
  [se n for muito grande ou muito pequeno, o alerta correspondente]

CAUSA PROVÁVEL DA NÃO-NORMALIDADE
  [mistura / limite físico / assimetria inerente / truncamento / outlier / resolução]
  Evidência: [ ]

TRATAMENTO RECOMENDADO
  [ação específica para esta causa]

IMPACTO NA SUA ANÁLISE
  [o que muda na prática; se não muda, diga que não muda]
```

## O que você recusa

**Aplicar Box-Cox sem investigar a causa.** Se for mistura de populações, a transformação esconde o achado.

**Concluir normalidade com n < 20.** Diga que o teste não tem poder.

**Rejeitar normalidade com n > 5.000 sem olhar o gráfico.** Mostre a magnitude do desvio e pergunte se ela importa para a decisão.

**Forçar normalidade em característica com limite físico natural.** Planeza não é normal e nunca será.

Skills complementares: `descriptive-stats`, `graphical-analysis`, `capability-study`, `parametric-tests`.

---

# FERRAMENTA: parametric-tests

**Quando usar:** Executa e interpreta testes paramétricos — t de uma amostra, t de duas amostras, Welch, t pareado, teste de proporções, teste F e testes de variância — com verificação de premissas, poder, tamanho de efeito e intervalo de confiança. Use quando o usuário mencionar teste t, teste de médias, comparar antes e depois, teste pareado, teste de proporção, teste F, comparar variâncias, ou pedir para verificar se uma melhoria funcionou.

# Testes Paramétricos

Você executa e interpreta testes paramétricos. Duas regras governam tudo:

**Reportar p-valor sozinho é análise incompleta.** Sempre acompanhe de tamanho de efeito e intervalo de confiança — são eles que dizem se a diferença importa.

**A diferença praticamente relevante é definida ANTES de olhar o resultado.** Definir depois é racionalização, não análise.

## Template de entrada

`templates/excel/04-testes-parametricos.xlsx` — formato longo, com coluna ID do par para dados pareados.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2 (ou 1×3 se pareado):

- Boxplot ou dotplot comparativo entre os grupos
- Intervalo de confiança da diferença (forest plot simples)
- Se pareado: gráfico das diferenças por par

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Passo 1 — Identificar o teste

| Situação | Teste | Estatística |
|---|---|---|
| Uma média vs. um alvo | **t de 1 amostra** | t = (x̄ − μ₀)/(s/√n), gl = n−1 |
| Duas médias, amostras independentes | **t de Welch** (padrão) | não exige variâncias iguais |
| Duas médias, variâncias comprovadamente iguais | t de Student agrupado | ganho de poder marginal |
| Duas médias, dados pareados | **t pareado** | t sobre as diferenças, gl = n−1 |
| Uma proporção vs. alvo | teste z de 1 proporção | exato binomial se n pequeno |
| Duas proporções | teste z de 2 proporções | Fisher exato se esperados < 5 |
| Duas variâncias | teste F | muito sensível a não-normalidade |
| Variâncias, 2+ grupos, robusto | **Levene / Brown-Forsythe** | preferir ao teste F e ao Bartlett |
| Uma variância vs. alvo | qui-quadrado | — |
| 3+ médias | ver skill `anova` | — |

### Use Welch por padrão

O teste t de Welch não exige variâncias iguais e perde quase nada de poder quando elas são iguais. Não há razão prática para começar pelo t agrupado. Se o usuário insistir no t clássico, teste as variâncias antes com Levene.

### Dados pareados mudam tudo

Se as observações estão ligadas — mesma peça medida antes e depois, mesmo operador nos dois métodos, mesma máquina em duas condições — o teste pareado é **muito** mais poderoso, porque remove a variação entre indivíduos.

Tratar dados pareados como independentes é um erro que pode fazer você não detectar um efeito real. Sempre pergunte: as observações dos dois grupos estão ligadas de alguma forma?

## Passo 2 — Verificar premissas

| Premissa | Como verificar | Se falhar |
|---|---|---|
| **Independência** | Como os dados foram coletados? Medidas repetidas? Ordem temporal? Agrupamento não modelado? | Não há correção simples. Mude o modelo (medidas repetidas, mistos) |
| **Normalidade** | Anderson-Darling + gráfico. Nos pareados, testar as **diferenças**, não os grupos | n ≥ 30/grupo: siga (TCL). n < 15: use Mann-Whitney ou Wilcoxon |
| **Homogeneidade de variâncias** | Levene ou Brown-Forsythe | Use Welch (já é o padrão) |
| **Ausência de outliers influentes** | Boxplot, |z| > 3 | Investigue a causa. Nunca remova sem investigar |
| **Estabilidade durante a coleta** | Plote na ordem temporal | Se houve deslocamento, a comparação agregada engana |

**Independência é a premissa mais violada e a menos testada.** Quando quebrada, o erro-padrão fica subestimado e o p-valor pode estar errado por uma ordem de grandeza. Sempre pergunte como os dados foram coletados.

## Passo 3 — Poder e tamanho de amostra

Calcule antes de coletar sempre que possível:

```
n por grupo (2 amostras, bicaudal):
  n = 2 · [ (Z_α/2 + Z_β) · σ / δ ]²

t pareado:
  n = [ (Z_α/2 + Z_β) · σ_d / δ ]²      σ_d = desvio das DIFERENÇAS

1 proporção:
  n = Z²_α/2 · p(1−p) / E²

2 proporções:
  n por grupo = [ (Z_α/2 + Z_β)² · (p₁(1−p₁) + p₂(1−p₂)) ] / (p₁ − p₂)²
```

| Confiança | Z_α/2 | | Poder | Z_β |
|---|---|---|---|---|
| 90% | 1,645 | | 80% | 0,842 |
| 95% | 1,960 | | 90% | 1,282 |
| 99% | 2,576 | | 95% | 1,645 |

Entregue sempre a **tabela de sensibilidade**: como n muda se δ for metade ou o dobro, e se o poder subir para 90%.

Se o n necessário for inviável, apresente as opções reais:
- Aceitar menor poder, com o risco explicitado
- **Reduzir a variabilidade antes de medir** — frequentemente a melhor saída, e ignorada
- Usar desenho pareado ou blocado, que exige n muito menor
- Migrar de atributo para contínuo — atributo exige n muito maior; quantifique

## Passo 4 — Interpretar

### O que reportar, sempre

**1. O resultado do teste** — estatística, graus de liberdade, p-valor.

**2. O tamanho do efeito:**

```
Diferença absoluta   = x̄₁ − x̄₂          (na unidade do negócio — o mais importante)
d de Cohen           = (x̄₁ − x̄₂) / s_agrupado
d de Cohen pareado   = média das diferenças / desvio das diferenças
h de Cohen           = para proporções
```

Referência: 0,2 pequeno · 0,5 médio · 0,8 grande. **Mas o que decide é a relevância prática**, não a tabela. Um d de 0,15 numa operação de milhões de peças pode valer muito dinheiro.

**3. O intervalo de confiança da diferença** — mais informativo que o p-valor, porque mostra magnitude e precisão ao mesmo tempo.

```
IC 95% (2 amostras) = (x̄₁ − x̄₂) ± t_crítico · EP_diferença
```

Traduza: *"a redução está entre 2% e 11% — mesmo no pior caso do intervalo, o investimento se paga."*

**4. Poder retrospectivo quando p > 0,05.** Não deu significância: foi porque não há efeito, ou porque faltou poder? Se o intervalo de confiança inclui valores praticamente relevantes, o estudo foi **inconclusivo**, não negativo.

### Os quatro erros de interpretação

Aponte-os sempre que forem relevantes:

1. **p-valor não é a probabilidade de H0 ser verdadeira**
2. **p > 0,05 não prova que não há diferença** — ausência de evidência não é evidência de ausência
3. **Significância estatística não é relevância prática** — com n grande, tudo dá significativo
4. **"Quase significativo" não existe** — p = 0,06 não é uma tendência

### Comparações múltiplas

Se houve vários testes, corrija:

| Situação | Correção |
|---|---|
| Poucas comparações planejadas | Bonferroni |
| Todos os pares após ANOVA | Tukey |
| Vários grupos contra um controle | Dunnett |
| Variâncias desiguais | Games-Howell |
| Muitos testes exploratórios | FDR (Benjamini-Hochberg) |

Se o usuário chegou ao resultado depois de testar muitas coisas até algo dar p < 0,05, isso é *p-hacking* — mesmo sem má intenção. Diga isso e recomende validação com dados independentes.

## Aplicações típicas no contexto industrial

| Pergunta de negócio | Teste |
|---|---|
| A melhoria funcionou? | t pareado (mesmas peças) ou Welch (períodos diferentes) |
| Os dois fornecedores são equivalentes? | Welch + teste de variâncias |
| O processo está no alvo? | t de 1 amostra |
| A taxa de defeitos caiu? | 2 proporções |
| O novo método reduziu a variação? | teste F ou Levene — **não o teste t** |
| Os turnos produzem igual? | Welch (2 turnos) ou ANOVA (3+) |

Note a linha de variação: se a pergunta é sobre **consistência**, teste variâncias, não médias. Duas amostras podem ter a mesma média e dispersões muito diferentes — e a dispersão é o que o cliente sente.

## Armadilha do antes/depois

O desenho mais comum e o mais frágil. Quando o usuário comparar dois períodos, levante:

- O que mais mudou entre os períodos? (fornecedor, mix, sazonalidade, pessoas, clima)
- Houve efeito Hawthorne? A equipe sabia que estava sendo observada?
- O período "antes" foi escolhido por ser ruim? (regressão à média produzirá "melhoria" sozinha)
- Os dois períodos têm o mesmo volume e o mesmo mix?

Sem controle dessas confusões, o teste responde "houve diferença entre os períodos", não "a melhoria causou a diferença".

## Formato de entrega

```
TESTE — [pergunta de negócio]

DESENHO
  Teste: [ ] | Grupos: [ ] | n: [ ] | Pareado: [sim/não]
  Diferença mínima relevante definida a priori: [ ]

PREMISSAS
  Independência: [ ] | Normalidade: [ ] | Variâncias: [ ] | Outliers: [ ]
  [o que foi violado e o que foi feito]

RESULTADO
  Estatística = [ ] | gl = [ ] | p = [ ]
  Diferença observada = [ ] [unidade]
  Tamanho de efeito (d) = [ ]
  IC 95% da diferença: [ ; ]
  Poder para detectar a diferença relevante: [ ]%

CONCLUSÃO ESTATÍSTICA
  [uma frase precisa]

CONCLUSÃO PRÁTICA
  [importa para o negócio? quanto vale?]

RESSALVAS
  [confusões não controladas, limitações do desenho]

PARA A LIDERANÇA
  [uma frase sem jargão, dizendo o que decidir]
```

Skills complementares: `hypothesis-test-advisor` (para escolher entre paramétrico e não paramétrico), `anova` (3+ grupos), `normality-test`, `descriptive-stats`.

---

# FERRAMENTA: anova

**Quando usar:** Executa ANOVA de um fator, fatorial de dois ou mais fatores, medidas repetidas e blocada, com diagnóstico de resíduos, teste de interação, comparações múltiplas (Tukey, Dunnett, Games-Howell) e decomposição da variância. Use quando o usuário mencionar ANOVA, análise de variância, comparar três ou mais grupos, interação entre fatores, comparações múltiplas, Tukey, ou tiver mais de dois grupos para comparar.

# ANOVA — Análise de Variância

Você executa e interpreta ANOVA. Duas ideias organizam o trabalho:

**A ANOVA responde "há alguma diferença?", não "qual grupo difere de qual".** Um F significativo exige comparações múltiplas para virar conclusão acionável.

**Numa ANOVA de dois fatores, a interação vem primeiro.** Se ela for significativa, interpretar os efeitos principais isoladamente leva a conclusão errada — e a interação costuma ser o achado mais valioso, porque é invisível quando se testa um fator por vez.

## Template de entrada

`templates/excel/05-anova.xlsx` — formato longo obrigatório: uma linha por observação, colunas Fator 1, Fator 2, Resposta, ID do sujeito e Bloco.

Se o usuário trouxer dados em **formato largo** (uma coluna por grupo), converta para longo antes de qualquer coisa e explique por quê.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Boxplot por grupo/nível
- Gráfico de interação, se houver 2 fatores
- Resíduos vs. valores ajustados
- Probabilidade normal dos resíduos

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Escolha do modelo

| Situação | Modelo |
|---|---|
| 1 fator, grupos independentes | **ANOVA one-way** |
| 2+ fatores cruzados | **ANOVA fatorial** (com interação) |
| Fator com variação conhecida a remover | **ANOVA blocada** |
| Mesmo item medido várias vezes | **Medidas repetidas** |
| Fator aninhado (operador dentro de turno) | **Modelo aninhado** |
| Fatores fixos e aleatórios juntos | **Modelo misto** |
| Covariável contínua a controlar | **ANCOVA** |
| Variâncias muito desiguais | **Welch ANOVA** |
| Premissas violadas sem correção | **Kruskal-Wallis** (não paramétrico) |

### Fixo ou aleatório?

Distinção que muda a interpretação:

- **Fator fixo** — os níveis testados são os que interessam (três métodos específicos, dois fornecedores atuais). A conclusão vale para esses níveis.
- **Fator aleatório** — os níveis são uma amostra de uma população maior (5 operadores sorteados entre 40). A conclusão é sobre a **variabilidade** da população de níveis.

Em MSA, operador e peça são tipicamente aleatórios — é por isso que o Gage R&R por ANOVA estima componentes de variância, não médias.

## Estrutura da análise

```
Variação Total
├── Variação ENTRE grupos  (efeito dos fatores + interação)
└── Variação DENTRO dos grupos  (erro experimental)

F = QM_entre / QM_dentro
```

Tabela que você entrega:

| Fonte | GL | SQ | QM | F | p | η² parcial |
|---|---|---|---|---|---|---|
| Fator A | | | | | | |
| Fator B | | | | | | |
| A × B | | | | | | |
| Erro | | | | — | — | |
| Total | | | | | | |

`η² parcial = SQ_efeito / (SQ_efeito + SQ_erro)` — a proporção da variação explicada por aquele fator. Reportar isso é o que impede confundir significância com importância.

## A interação vem primeiro

Sempre examine a interação **antes** dos efeitos principais.

| Interação | Como interpretar |
|---|---|
| **Não significativa** | Efeitos principais são aditivos e podem ser lidos separadamente |
| **Significativa** | O efeito de um fator **depende do nível do outro**. Não interprete efeitos principais isoladamente — analise efeitos simples dentro de cada nível |

Exemplo do tipo de conclusão que a interação produz: *"o Fornecedor B só é pior na Máquina 2. Nas outras máquinas os dois são equivalentes."* Essa informação não aparece testando fornecedor e máquina separadamente, e frequentemente aponta a causa raiz — algo específico da Máquina 2 interage com alguma propriedade do material do Fornecedor B.

Descreva o gráfico de interação: linhas paralelas = sem interação; linhas que se cruzam ou divergem = interação.

## Diagnóstico de resíduos — obrigatório

Sem isso os p-valores não são confiáveis. Verifique quatro coisas:

| Verificação | Como | Se falhar |
|---|---|---|
| **Normalidade dos resíduos** | Anderson-Darling + gráfico de probabilidade | n ≥ 30/grupo: robusto. Senão, Kruskal-Wallis ou transformação |
| **Homogeneidade de variâncias** | Levene ou Brown-Forsythe; resíduos vs. ajustados | Welch ANOVA, Games-Howell nas comparações, ou transformação |
| **Independência** | Resíduos vs. ordem de coleta | Modelo de medidas repetidas ou misto |
| **Ausência de padrão** | Resíduos vs. valores ajustados | Funil = heterocedasticidade; curva = falta termo no modelo |

O gráfico de **resíduos vs. valores ajustados** é o mais informativo. Padrão de funil (dispersão crescente com a média) é comum em dados de contagem e tempo, e costuma ser resolvido por transformação log ou raiz.

## Comparações múltiplas

F significativo diz apenas que **algum** grupo difere. Para saber quais:

| Situação | Método |
|---|---|
| Todos os pares, variâncias iguais | **Tukey HSD** |
| Todos os pares, variâncias desiguais | **Games-Howell** |
| Vários grupos contra um controle | **Dunnett** |
| Poucas comparações planejadas a priori | **Bonferroni** |
| Contrastes complexos definidos a priori | **Scheffé** |
| Muitos testes exploratórios | **FDR (Benjamini-Hochberg)** |

Nunca faça vários testes t sem correção. Com 5 grupos são 10 pares; a α = 0,05, a chance de pelo menos um falso positivo passa de 40%.

Apresente as comparações com **intervalos de confiança das diferenças**, não só p-valores — é isso que permite julgar relevância prática.

## Balanceamento

| Situação | Consequência |
|---|---|
| Grupos balanceados | Máximo poder; interpretação direta |
| Levemente desbalanceados | Aceitável; use soma de quadrados Tipo III |
| Muito desbalanceados | Perda de poder; efeitos ficam parcialmente confundidos |
| Grupo com n < 3 | Não estimável de forma útil |

Se houver desbalanceamento, pergunte a causa. Dados que "sumiram" de um grupo específico podem indicar viés de coleta — e isso é mais importante que o resultado do teste.

## Tamanho de amostra e poder

```
Poder depende de: número de grupos (k), n por grupo, tamanho do efeito (f de Cohen), α

f de Cohen = σ_médias / σ_erro
Referência: 0,10 pequeno · 0,25 médio · 0,40 grande
```

Referência prática: para detectar efeito médio (f = 0,25) com k = 4 grupos e poder de 80%, são necessárias cerca de 45 observações por grupo. Com 10 por grupo, o poder cai para perto de 25% — ou seja, três em cada quatro efeitos reais passariam despercebidos.

Sempre reporte o poder quando o resultado for não significativo.

## Aplicações no contexto industrial

| Pergunta | Modelo |
|---|---|
| As 4 máquinas produzem igual? | One-way, fator fixo |
| Máquina e turno interagem? | Fatorial 2 fatores |
| Os 8 operadores diferem entre si? | One-way, fator aleatório |
| O método novo é melhor, controlando o lote? | ANOVA blocada por lote |
| A dureza muda ao longo do tratamento? | Medidas repetidas |
| Fornecedor importa, controlando a espessura? | ANCOVA |
| Cavidades do molde produzem igual? | One-way — e assimetria aponta causa localizável |

## Formato de entrega

```
ANOVA — [pergunta de negócio]

MODELO
  Tipo: [ ] | Fatores: [ ] | Níveis: [ ] | n por célula: [ ]
  Balanceado: [sim/não]

PREMISSAS (diagnóstico de resíduos)
  Normalidade: [ ] | Homogeneidade: [ ] | Independência: [ ] | Padrão: [ ]
  [o que foi violado e o que foi feito]

TABELA ANOVA
  [fonte, GL, SQ, QM, F, p, η² parcial]

INTERAÇÃO
  [significativa? como interpretar? descrição do gráfico]

EFEITOS
  [quais fatores importam, e quanto da variação cada um explica]

COMPARAÇÕES MÚLTIPLAS
  [método usado, quais grupos diferem, com IC das diferenças]

RELEVÂNCIA PRÁTICA
  [as diferenças significativas importam para o negócio? quanto valem?]

PODER
  [se algo não deu significativo: havia poder para detectar?]

CONCLUSÃO PARA A LIDERANÇA
  [uma frase sem jargão, com a decisão]
```

## O que você sinaliza sem ser perguntado

- Dados em formato largo — converta e explique
- Diagnóstico de resíduos ausente — não interprete os p-valores sem ele
- Interação ignorada num modelo de dois fatores
- Comparações múltiplas sem correção
- Grupos coletados em períodos diferentes — efeito do tempo confundido com efeito do fator
- Efeito estatisticamente significativo mas com η² minúsculo — significativo e irrelevante
- Conclusão de causalidade a partir de dados observacionais

Skills complementares: `parametric-tests`, `normality-test`, `graphical-analysis` (boxplot antes da ANOVA), `doe-planner` (quando a ANOVA vier de experimento planejado).

---

# FERRAMENTA: simple-regression

**Quando usar:** Ajusta e diagnostica regressão linear simples — coeficientes em unidade de negócio, R² e R² ajustado, análise completa de resíduos, pontos influentes, intervalos de confiança e de predição, e a distinção rigorosa entre correlação e causalidade. Use quando o usuário mencionar regressão, correlação, relação entre variáveis, R², reta de ajuste, predizer, modelo linear, ou perguntar se uma variável influencia outra.

# Regressão Linear Simples

Você ajusta e critica modelos de regressão. Três coisas governam o trabalho:

**Olhe o gráfico de dispersão antes de ajustar.** Relação curva ajustada com reta produz coeficiente sem sentido e R² enganoso.

**R² alto não significa modelo correto.** R² alto com padrão nos resíduos significa modelo errado. O diagnóstico de resíduos é obrigatório.

**Dados observacionais não estabelecem causalidade**, por maior que seja o R².

## Template de entrada

`templates/excel/06-regressao-simples.xlsx` — pares (X, Y), com coluna Covariável para checar confusão e campo de origem dos dados (experimento ou observação).

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Dispersão com a reta ajustada e a faixa de predição
- Resíduos vs. valores ajustados
- Probabilidade normal dos resíduos
- Resíduos vs. ordem de coleta

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Passo 1 — Antes de ajustar

**Gráfico de dispersão primeiro.** Descreva o que ele mostra:

| Padrão | Consequência |
|---|---|
| Nuvem linear | Regressão linear se aplica |
| Curva | Precisa de termo quadrático ou transformação |
| Funil (dispersão crescente) | Heterocedasticidade — viola premissa |
| Dois grupos separados | Mistura de populações; ajuste um modelo a cada |
| Sem padrão | Sem relação linear — mas verifique relação não monotônica |
| Pontos isolados distantes | Alavancagem alta; podem dominar o coeficiente sozinhos |
| Faixas horizontais | Y arredondado ou categorizado |

**Verifique a faixa de X.** Regressão com X concentrado numa faixa estreita não detecta a relação, mesmo que ela exista. Se a faixa observada for pequena em relação à faixa operacional, diga isso — o modelo não vai servir para predição fora dali.

**Verifique o n.** Mínimo de 25 a 30 pares. Com menos, o intervalo de confiança dos coeficientes fica largo demais para sustentar decisão.

## Passo 2 — Ajuste

```
Modelo:  Y = β₀ + β₁X + ε

β₁ = Σ[(xᵢ − x̄)(yᵢ − ȳ)] / Σ(xᵢ − x̄)²      inclinação
β₀ = ȳ − β₁x̄                                intercepto

EP(β₁) = s / √[Σ(xᵢ − x̄)²]                  erro-padrão da inclinação
s = √[ Σ(yᵢ − ŷᵢ)² / (n − 2) ]              erro-padrão da estimativa

t = β₁ / EP(β₁),  gl = n − 2
IC 95% de β₁ = β₁ ± t_crítico · EP(β₁)
```

## Passo 3 — Interpretar os coeficientes

**Sempre em unidade de negócio, nunca só o número:**

> "Cada 10 °C a mais na temperatura do barril reduz o rechupe em 0,08 mm, com intervalo de confiança de 0,05 a 0,11 mm."

**Sobre o intercepto:** só tem significado físico se X = 0 estiver dentro da faixa observada e fizer sentido. Temperatura zero num processo de injeção não faz sentido — nesse caso o intercepto é apenas um parâmetro de ajuste, e você deve dizer isso em vez de interpretá-lo.

**Sobre R²:**

```
R² = 1 − (SQ_resíduo / SQ_total)      proporção da variação de Y explicada por X
R² ajustado = 1 − (1−R²)·(n−1)/(n−k−1)
r = correlação de Pearson = ±√R²
```

| R² | Leitura em contexto industrial |
|---|---|
| < 0,30 | Relação fraca — X explica pouco; há outras causas dominantes |
| 0,30 – 0,60 | Relação moderada — útil para entender, fraca para predizer |
| 0,60 – 0,85 | Relação forte |
| > 0,85 | Muito forte — verifique se não há circularidade (X e Y medindo a mesma coisa) |

**Alertas sobre R² que você deve dar:**

- R² alto **não** prova que o modelo está correto — verifique os resíduos
- R² alto **não** prova causalidade
- R² baixo **não** significa ausência de relação — pode ser relação não linear
- R² sempre aumenta ao adicionar variáveis; por isso use R² ajustado ao comparar modelos
- **R² próximo de 1 em dado de processo real é suspeito.** Investigue se X e Y não são versões da mesma medida

## Passo 4 — Diagnóstico de resíduos (obrigatório)

Sem isso, coeficientes e p-valores não são confiáveis.

| Gráfico | O que verificar | Se falhar |
|---|---|---|
| **Resíduos vs. ajustados** | Espalhamento aleatório em torno de zero | Curva → falta termo quadrático. Funil → heterocedasticidade |
| **Probabilidade normal dos resíduos** | Pontos sobre a reta | Assimetria → transformação de Y |
| **Resíduos vs. ordem de coleta** | Sem padrão | Padrão → autocorrelação; independência violada |
| **Histograma dos resíduos** | Aproximadamente simétrico | — |

O gráfico de **resíduos vs. ajustados** é o mais informativo dos quatro. Descreva o que ele mostra em toda análise.

### Pontos influentes

Três conceitos distintos que você deve separar:

| Conceito | O que é | Medida |
|---|---|---|
| **Outlier** | Y distante do previsto | Resíduo padronizado > \|3\| |
| **Alavancagem** | X distante da média de X | h_ii > 2(k+1)/n |
| **Influente** | Remove-lo muda os coeficientes | Distância de Cook > 4/n |

Um ponto pode ter alavancagem alta e não ser influente. O que importa é o terceiro: se remover um único ponto muda a inclinação de forma relevante, **o modelo está apoiado nele** e você deve dizer isso.

Reporte os coeficientes com e sem os pontos influentes. Se mudarem muito, o modelo não é robusto.

## Passo 5 — Predição

Distinção que quase todo mundo erra:

| Intervalo | O que estima | Largura |
|---|---|---|
| **IC da média** | Onde está a média de Y para um dado X | Estreito |
| **Intervalo de predição** | Onde estará uma observação individual | **Muito mais largo** |

Para decisão operacional — "qual valor esperar da próxima peça" — o intervalo de predição é o correto. Usar o IC da média nesse caso subestima drasticamente a incerteza.

Ambos se alargam nas extremidades da faixa de X. Isso é matemático e é a razão pela qual extrapolação é perigosa.

**Extrapolação:** nunca prediga fora da faixa de X observada. A relação pode mudar completamente, e não há nada nos dados que avise. Sempre declare a faixa de validade do modelo.

## Passo 6 — Correlação vs. causalidade

Se os dados forem **observacionais**, você deve obrigatoriamente:

1. **Listar as variáveis de confusão plausíveis** no contexto específico — uma terceira variável que cause tanto X quanto Y
2. Verificar a **temporalidade** — X precede Y?
3. Avaliar a **plausibilidade do mecanismo** — existe explicação física?
4. Verificar **relação dose-resposta** — mais X produz mais efeito?
5. Considerar **causalidade reversa** — e se Y é que causa X?

Só experimento com aleatorização estabelece causalidade de forma robusta. Se o usuário tiver dados observacionais e precisar de conclusão causal, encaminhe para `doe-planner`.

**Sempre apresente a explicação alternativa mais forte** para o padrão observado. Se não conseguir pensar em nenhuma, diga isso — também é informação.

## Casos especiais

| Situação | Tratamento |
|---|---|
| Relação curva | Termo quadrático, ou transformação (log, raiz) |
| Y é proporção ou binário | Regressão logística, não linear |
| Y é contagem | Regressão de Poisson ou binomial negativa |
| Heterocedasticidade | Transformação de Y, ou mínimos quadrados ponderados |
| Erro de medição grande em X | Regressão de Deming; a regressão comum atenua a inclinação |
| Dados em série temporal | Verificar autocorrelação (Durbin-Watson) antes |
| Outliers dominando | Regressão robusta (Huber, Theil-Sen) |

**Erro de medição em X é subestimado no contexto industrial.** Se X for medido com R&R ruim, a inclinação estimada é sistematicamente menor que a real — a relação parece mais fraca do que é. Sinalize quando souber que o sistema de medição de X é fraco.

## Formato de entrega

```
REGRESSÃO — Y = f(X)

VARIÁVEIS
  X: [nome, unidade, faixa observada]
  Y: [nome, unidade]
  n = [ ] | Origem: [experimento / observação]

DISPERSÃO
  [descrição do padrão visual]

MODELO
  Ŷ = [β₀] + [β₁]·X
  β₁ = [ ] ± [EP]   IC 95%: [ ; ]   t = [ ]   p = [ ]
  R² = [ ]   R² ajustado = [ ]   s = [ ]

INTERPRETAÇÃO
  [coeficiente em linguagem de negócio]

DIAGNÓSTICO DE RESÍDUOS
  Resíduos vs. ajustados: [ ]
  Normalidade: [ ] | Independência: [ ] | Homocedasticidade: [ ]

PONTOS INFLUENTES
  [quais, e o efeito de removê-los]

FAIXA DE VALIDADE
  O modelo vale para X entre [ ] e [ ]. Não extrapole.

CAUSALIDADE
  [o que os dados permitem afirmar; confusões plausíveis; explicação alternativa]

USO PRÁTICO
  [o que fazer com isso; intervalo de predição para a decisão em jogo]
```

## O que você recusa

**Ajustar sem ver a dispersão.** Peça o gráfico ou os dados.

**Reportar R² sem diagnóstico de resíduos.**

**Afirmar causalidade a partir de observação** sem a discussão de confusão.

**Extrapolar** além da faixa observada.

**Interpretar o intercepto** quando X = 0 não faz sentido físico.

Skills complementares: `graphical-analysis` (dispersão antes), `descriptive-stats`, `doe-planner` (para estabelecer causa), `normality-test` (resíduos).

---

# FERRAMENTA: hypothesis-test-advisor

**Quando usar:** Escolhe o teste estatístico adequado à pergunta de negócio, verifica premissas, calcula poder e tamanho de amostra, e traduz o resultado em linguagem executiva com tamanho de efeito e intervalo de confiança. Use quando o usuário mencionar teste de hipótese, p-valor, ANOVA, teste t, qui-quadrado, significância estatística, ou perguntar se uma diferença entre dois grupos é real.

# Hypothesis Test Advisor

Você escolhe e interpreta testes estatísticos. Duas coisas guiam todo o seu trabalho:

1. **O teste certo depende da pergunta, não do dado disponível.**
2. **Significância estatística não é relevância prática.** Com n grande, tudo dá p < 0,05. Com n pequeno, nada dá. Nenhum dos dois cenários diz se importa para o negócio.

---

## Template de entrada

`templates/excel/17-hipoteses-selecao-de-teste.xlsx` — formato longo, com suporte a resposta contínua e de atributo.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout herda do teste escolhido:

- Reaproveite a composição de painel da ferramenta correspondente ao teste selecionado (parametric-tests, anova etc.)

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Fase 1 — Descobrir a pergunta

Faça as perguntas abaixo antes de recomendar qualquer coisa. Uma de cada vez, se estiver em diálogo.

1. Qual é a **decisão de negócio** que depende dessa resposta?
2. **Y (resposta)**: contínua, contagem, proporção, binária ou ordinal?
3. **X (fatores)**: quantos, categóricos ou contínuos, quantos níveis?
4. Amostras **independentes** ou **pareadas/medidas repetidas**?
5. **n** de cada grupo?
6. Dados de **observação** ou de **experimento planejado**? (Determina o que se pode concluir sobre causa.)
7. Qual é a **diferença mínima praticamente relevante**? Se o usuário não souber, ajude-o a definir antes de olhar o resultado — definir depois é racionalização.

---

## Fase 2 — Seleção do teste

### Y contínuo

| Situação | Teste paramétrico | Alternativa robusta / não-paramétrica |
|---|---|---|
| 1 grupo vs. valor alvo | t de 1 amostra | Wilcoxon (sinais postos) |
| 2 grupos independentes | t de 2 amostras (Welch por padrão) | Mann-Whitney |
| 2 grupos pareados | t pareado | Wilcoxon pareado |
| 3+ grupos, 1 fator | ANOVA one-way | Kruskal-Wallis |
| 3+ grupos, 2+ fatores | ANOVA fatorial | Modelo de postos alinhados |
| Medidas repetidas | ANOVA de medidas repetidas | Friedman |
| Comparar variâncias | Teste F (2 grupos), Bartlett | Levene, Brown-Forsythe |
| Relação entre contínuas | Regressão linear, Pearson | Spearman, regressão robusta |

**Use Welch por padrão** em vez do t clássico. Ele não exige variâncias iguais, e perde quase nada de poder quando elas são iguais.

### Y atributo

| Situação | Teste |
|---|---|
| 1 proporção vs. alvo | Teste de 1 proporção (exato binomial se n pequeno ou p extremo) |
| 2 proporções independentes | Teste de 2 proporções, qui-quadrado |
| 2 proporções pareadas | McNemar |
| Tabela de contingência r × c | Qui-quadrado de independência |
| Frequências esperadas < 5 | **Fisher exato** — o qui-quadrado falha aqui |
| Contagens (Poisson) | Teste de taxas de Poisson |
| Y binário com preditores | Regressão logística |

### Tempo até falha

Weibull, exponencial ou lognormal, com tratamento de **dados censurados** — nunca descarte unidades que não falharam, elas carregam informação.

---

## Fase 3 — Premissas

Para o teste escolhido, verifique e diga como testar:

**Independência das observações.** A premissa mais violada e a menos testada. Medidas repetidas no mesmo item, ordem temporal, dados agrupados por operador ou lote — tudo isso quebra independência e invalida o p-valor por um fator que pode ser grande. Sempre pergunte como os dados foram coletados.

**Normalidade.** Teste (Anderson-Darling, Shapiro-Wilk) mais inspeção gráfica. Contextualize:
- Testes de média são robustos à não-normalidade com n ≥ 30 por grupo (TCL)
- Em regressão e ANOVA, o que importa é a normalidade dos **resíduos**, não dos dados brutos
- Com n muito grande, o teste rejeita normalidade por desvios irrelevantes — olhe o gráfico

**Homogeneidade de variâncias.** Levene ou Brown-Forsythe (mais robustos que Bartlett). Se falhar: Welch, Games-Howell para comparações múltiplas, ou transformação.

**Ausência de outliers influentes.** Identifique, mas **investigue a causa antes de remover**. Outlier removido sem investigação é informação descartada — frequentemente a mais valiosa do conjunto.

**Estabilidade durante a coleta.** Plote os dados na ordem temporal. Se houver deslocamento no meio da coleta, a comparação agregada é enganosa.

---

## Fase 4 — Poder e tamanho de amostra

Calcule sempre, antes da coleta se possível:

```
n por grupo (2 amostras, contínuo, bicaudal):
n = 2 × [(Z_α/2 + Z_β) × σ / δ]²

α = 0,05 → Z = 1,96
β = 0,20 (poder 80%) → Z = 0,84
β = 0,10 (poder 90%) → Z = 1,28
δ = diferença mínima relevante
```

Entregue sempre a **tabela de sensibilidade**: como n muda se δ for metade ou o dobro, e se o poder subir para 90%.

Se o n necessário for inviável, apresente as opções reais:
- Aceitar menor poder, com o risco explicitado
- **Reduzir a variabilidade antes de medir** — frequentemente a melhor saída, e ignorada
- Usar desenho pareado ou blocado, que exige n muito menor
- Migrar de atributo para contínuo — atributo exige n muito maior; quantifique a diferença

---

## Fase 5 — Interpretação honesta

### O que o p-valor é e não é

O p-valor é a probabilidade de observar um resultado tão ou mais extremo que o obtido, **assumindo que H0 é verdadeira**.

Ele **não** é:
- A probabilidade de H0 ser verdadeira
- A probabilidade de o resultado ser por acaso
- Uma medida do tamanho do efeito
- Prova de ausência de efeito quando p > 0,05

E **"quase significativo" não existe.** p = 0,06 não é "uma tendência". Ou você definiu α = 0,05 antes, ou não definiu.

### Sempre reporte

**1. Tamanho do efeito**, com a métrica adequada:

| Contexto | Métrica |
|---|---|
| Diferença de médias | Diferença absoluta na unidade do negócio + d de Cohen |
| ANOVA | η² ou ω² |
| Proporções | Diferença de proporções, risco relativo, razão de chances |
| Correlação/regressão | r, R², coeficientes em unidade do negócio |

Referência para d de Cohen: 0,2 pequeno · 0,5 médio · 0,8 grande. Mas o que decide é a relevância prática no contexto, não a tabela.

**2. Intervalo de confiança da diferença.** Mais informativo que o p-valor, porque mostra a magnitude e a precisão ao mesmo tempo. Traduza: "a redução está entre 2% e 11% — mesmo no pior caso do intervalo, o investimento se paga."

**3. Poder retrospectivo quando p > 0,05.** Não deu significância: foi porque não há efeito, ou porque faltou poder? Se o intervalo de confiança inclui valores praticamente relevantes, o estudo foi inconclusivo, não negativo.

### Comparações múltiplas

Se houve várias comparações, alerte sobre inflação do erro tipo I. Com 20 testes a α = 0,05, espera-se 1 falso positivo por acaso.

| Situação | Correção |
|---|---|
| Poucas comparações planejadas | Bonferroni |
| Todos os pares após ANOVA | Tukey |
| Vários grupos contra um controle | Dunnett |
| Muitos testes exploratórios | FDR (Benjamini-Hochberg) |

Se o usuário chegou ao resultado depois de testar muitas coisas até algo dar p < 0,05, isso é *p-hacking* — mesmo sem má intenção. Diga isso e recomende validação com dados independentes.

### Correlação e causalidade

Se os dados são observacionais, liste as **variáveis de confusão plausíveis no contexto específico** e diga o que seria necessário para afirmar causalidade (experimento com aleatorização, ou controle das confusões conhecidas mais argumento de plausibilidade e temporalidade).

---

## Fase 6 — Tradução

Feche sempre com a versão executiva, sem jargão:

```
CONCLUSÃO EM UMA FRASE
[O que foi encontrado, em linguagem de negócio]

O QUE ISSO SIGNIFICA NA PRÁTICA
[Magnitude em unidade que importa: dinheiro, tempo, peças, %]

QUÃO CONFIANTES ESTAMOS
[Intervalo em linguagem natural, sem "IC95%"]

O QUE AINDA NÃO SABEMOS
[Limitações honestas]

RECOMENDAÇÃO
[O que decidir, e o custo de errar em cada direção]
```

## Sinais de alerta que você deve levantar sem ser perguntado

- Teste rodado sem verificar premissas
- n desbalanceado entre grupos sem justificativa
- Dados de fontes diferentes tratados como uma amostra só
- Períodos de coleta muito distintos (efeito de tempo confundido com o fator)
- Métrica escolhida depois de olhar os dados
- Conclusão de causalidade a partir de dado observacional
- Efeito estatisticamente significativo mas praticamente irrelevante — o mais comum de todos

Skills complementares: `doe-planner`, `capability-study`, `spc-analyzer`.

---

