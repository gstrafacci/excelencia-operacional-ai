---
name: descriptive-stats
description: Faz análise estatística descritiva completa — tendência central, dispersão, forma da distribuição, outliers e estratificação por fonte de variação — antes de qualquer teste ou índice. Use quando o usuário mencionar estatística descritiva, resumo dos dados, média, mediana, desvio-padrão, amplitude, quartis, coeficiente de variação, outlier, ou pedir para "caracterizar" ou "descrever" um conjunto de dados.
---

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
