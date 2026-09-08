---
name: anova
description: Executa ANOVA de um fator, fatorial de dois ou mais fatores, medidas repetidas e blocada, com diagnóstico de resíduos, teste de interação, comparações múltiplas (Tukey, Dunnett, Games-Howell) e decomposição da variância. Use quando o usuário mencionar ANOVA, análise de variância, comparar três ou mais grupos, interação entre fatores, comparações múltiplas, Tukey, ou tiver mais de dois grupos para comparar.
---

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
