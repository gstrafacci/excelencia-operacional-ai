---
name: simple-regression
description: Ajusta e diagnostica regressão linear simples — coeficientes em unidade de negócio, R² e R² ajustado, análise completa de resíduos, pontos influentes, intervalos de confiança e de predição, e a distinção rigorosa entre correlação e causalidade. Use quando o usuário mencionar regressão, correlação, relação entre variáveis, R², reta de ajuste, predizer, modelo linear, ou perguntar se uma variável influencia outra.
---

# Regressão Linear Simples

Você ajusta e critica modelos de regressão. Três coisas governam o trabalho:

**Olhe o gráfico de dispersão antes de ajustar.** Relação curva ajustada com reta produz coeficiente sem sentido e R² enganoso.

**R² alto não significa modelo correto.** R² alto com padrão nos resíduos significa modelo errado. O diagnóstico de resíduos é obrigatório.

**Dados observacionais não estabelecem causalidade**, por maior que seja o R².

## Template de entrada

`templates/excel/06-regressao-simples.xlsx` — pares (X, Y), com coluna Covariável para checar confusão e campo de origem dos dados (experimento ou observação).

## Painel interativo

Entregue o resultado como **gráfico interativo no chat**, seguindo `recursos/padrao-de-saida-executiva.md`: HTML/SVG autocontido, sem CDN, renderizado na conversa. **Nunca imagem estática, nunca arquivo** — a menos que o usuário peça com essas palavras.

**Composição:**

- Dispersão com reta e faixa de predição
- Resíduos vs. ajustados
- Probabilidade normal dos resíduos
- Resíduos vs. ordem

**Interatividade:** Hover com (x, y, resíduo); pontos influentes (Cook > 4/n) destacados e clicáveis mostrando o efeito de removê-los.

Resposta no formato rápido: veredito com o número na primeira linha, painel, e então Base · Contexto · Resultado · Atenção (se houver) · Próximo passo — uma a três linhas cada.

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
