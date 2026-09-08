---
name: normality-test
description: Testa normalidade (Anderson-Darling, Shapiro-Wilk, Kolmogorov-Smirnov, Ryan-Joiner) combinando teste formal com inspeção gráfica, e — mais importante — diagnostica a CAUSA da não-normalidade para escolher o tratamento correto. Use quando o usuário mencionar teste de normalidade, distribuição normal, Anderson-Darling, Shapiro-Wilk, Box-Cox, transformação de dados, dados não normais, ou perguntar se pode usar um teste paramétrico.
---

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
