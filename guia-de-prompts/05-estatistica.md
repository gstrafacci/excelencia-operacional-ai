# 05 — Ferramentas Estatísticas

O maior risco no uso de IA para estatística não é o erro de cálculo — é a análise tecnicamente correta aplicada à pergunta errada, ou sobre dados que não sustentam a conclusão. Todos os prompts abaixo forçam a verificação de premissas antes do resultado.

---

## 5.1 Escolha do teste — o seletor

```text
Preciso escolher o método estatístico adequado. Me faça as perguntas
necessárias, uma de cada vez, e só recomende no final.

MINHA PERGUNTA DE NEGÓCIO: [descreva]

Preciso que você determine:
1. O objetivo é comparar, relacionar, prever, classificar ou monitorar?
2. Qual o tipo da variável resposta (Y): contínua, contagem, proporção,
   binária, ordinal?
3. Quantos e quais são os fatores (X)? Categóricos ou contínuos?
4. As amostras são independentes ou pareadas/repetidas?
5. Tamanho de cada amostra?
6. Os dados vêm de observação ou de experimento planejado?
   (Muda o que se pode concluir sobre causalidade.)

Ao final entregue:
- Teste/método recomendado, e por que ele em vez das alternativas próximas
- Premissas e como verificar cada uma
- Alternativa não-paramétrica ou robusta se as premissas falharem
- O que este método NÃO permite concluir

Comece pela primeira pergunta.
```

---

## 5.2 Verificação de premissas

```text
Verifique as premissas antes de eu confiar nesta análise.

ANÁLISE PRETENDIDA: [teste/modelo]
DADOS: [cole ou descreva: n, resumo, contexto de coleta]

Verifique e me diga como testar cada uma:

1. INDEPENDÊNCIA das observações
   - Como os dados foram coletados? Há ordem temporal? Medidas repetidas
     no mesmo item/operador/máquina?
   - Esta é a premissa mais violada e a menos testada. Se houver
     autocorrelação, o p-valor está errado por um fator grande.

2. NORMALIDADE (quando aplicável)
   - Teste (Anderson-Darling, Shapiro-Wilk) + inspeção gráfica
   - IMPORTANTE: diga se o método é robusto à não-normalidade neste n.
     Com n grande, o TCL protege a média; a normalidade dos RESÍDUOS é o
     que importa em regressão, não a dos dados brutos.

3. HOMOGENEIDADE DE VARIÂNCIAS
   - Teste (Levene, Bartlett) e o que fazer se falhar (Welch, transformação)

4. AUSÊNCIA DE OUTLIERS INFLUENTES
   - Como identificar e — crucial — investigar a CAUSA antes de remover.
     Outlier removido sem investigação é informação jogada fora. Muitas
     vezes é o dado mais importante do conjunto.

5. ESTABILIDADE do processo durante a coleta
   - Faça a carta de controle dos dados na ordem temporal. Se houver
     deslocamento no meio da coleta, a análise agregada é enganosa.

Para cada premissa violada, dê a alternativa e diga quanto a conclusão muda.
```

---

## 5.3 Interpretação honesta de p-valor

```text
Interprete este resultado com rigor e sem os erros habituais.

RESULTADO: [teste, estatística, p-valor, n de cada grupo]
CONTEXTO DE NEGÓCIO: [o que estava sendo comparado e por quê]
DIFERENÇA PRATICAMENTE RELEVANTE: [a partir de qual diferença isso importa
para o negócio? Se eu não souber, me ajude a definir antes de interpretar.]

Entregue:
1. O que o p-valor significa, na minha situação, em uma frase correta
2. Os quatro erros que NÃO devem ser cometidos aqui:
   - p-valor não é a probabilidade de H0 ser verdadeira
   - p > 0,05 não prova que não há diferença
   - significância estatística não é relevância prática
   - "quase significativo" não existe
3. TAMANHO DO EFEITO com a métrica adequada (diferença de médias, d de Cohen,
   razão de chances, R²) e sua interpretação prática
4. INTERVALO DE CONFIANÇA da diferença — e a leitura dele em linguagem de
   negócio ("a redução está entre 2% e 11%; mesmo no pior caso ainda
   compensa o investimento")
5. PODER: se não deu significância, o estudo tinha poder para detectar uma
   diferença relevante? Qual n seria necessário?
6. Uma frase de conclusão para a liderança, sem jargão, dizendo o que decidir

SE HOUVE MÚLTIPLAS COMPARAÇÕES: alerte sobre inflação do erro tipo I e
diga qual correção aplicar.
```

---

## 5.4 Cartas de controle (CEP)

```text
Escolha e interprete a carta de controle adequada.

DADOS: [tipo: medida individual, subgrupos, contagem de defeitos,
proporção de defeituosos]
TAMANHO DE SUBGRUPO: [ ] | FREQUÊNCIA: [ ] | n TOTAL: [ ]
CONTEXTO: [processo, o que está sendo monitorado]

1. CARTA ADEQUADA e por quê:
   - Contínuo, subgrupo n=1 → I-MR
   - Contínuo, subgrupo 2≤n≤9 → Xbarra-R
   - Contínuo, subgrupo n≥10 → Xbarra-S
   - Defeituosos, n constante → np | n variável → p
   - Defeitos, n constante → c | n variável → u
   - Eventos raros → G ou T
   Justifique e diga o que muda se eu escolher errado.

2. RACIONAL DE SUBGRUPO: como agrupar para que a variação DENTRO do subgrupo
   represente só causa comum. Este é o conceito central do CEP e o erro
   mais comum. Se o subgrupo misturar turnos ou máquinas, os limites ficam
   largos demais e a carta não detecta nada.

3. CÁLCULO DOS LIMITES — mostre a fórmula e as constantes usadas.
   Limites de controle vêm dos dados, especificações vêm do cliente.
   Nunca desenhe especificação numa carta de médias.

4. INTERPRETAÇÃO pelas regras de Nelson (1 a 8). Para cada sinal encontrado,
   diga o que ele tipicamente indica fisicamente:
   - Ponto fora dos limites → evento isolado
   - 9 pontos do mesmo lado → deslocamento de média
   - 6 crescentes/decrescentes → desgaste, saturação, deriva
   - 14 alternando → superajuste (tampering) ou mistura de fontes
   - 2 de 3 na zona A → deslocamento moderado
   - 15 na zona C → subgrupo mal formado ou limites recalculados errado

5. AÇÃO: para cada sinal, o que investigar no Gemba.

ALERTA: se houver muitos pontos fora, o processo pode não ter estado nunca
sob controle — recalcular limites excluindo pontos não resolve. Diga isso.
```

---

## 5.5 Capabilidade de processo

```text
Faça o estudo de capabilidade seguindo a sequência correta.

DADOS: [ ] | LIE: [ ] | LSE: [ ] | ALVO: [ ]
SUBGRUPOS: [como foram formados]

SEQUÊNCIA (não inverta):
1. Sistema de medição validado? Se o R&R for > 30%, pare. A variação medida
   é do instrumento, não do processo.
2. Processo estável? Carta de controle primeiro. Cpk de processo instável
   é um número sem significado — ele descreve um processo que não existe.
3. Distribuição adequada? Teste normalidade. Se não-normal:
   - identifique a causa (limite físico natural, mistura de populações,
     assimetria inerente)
   - escolha entre transformação Box-Cox, distribuição alternativa
     (Weibull, lognormal) ou método de percentis
   - NUNCA force normalidade que não existe

4. CÁLCULOS: Cp, Cpk, Pp, Ppk, com as fórmulas.
   - Cp/Cpk usam sigma de curto prazo (dentro dos subgrupos)
   - Pp/Ppk usam sigma de longo prazo (desvio total)

5. DIAGNÓSTICO:
   | Padrão observado | Significado | Estratégia |
   - Cp alto, Cpk baixo → processo capaz mas descentrado → ajustar (barato)
   - Cp baixo → variação excessiva → reduzir variação (caro e demorado)
   - Cpk >> Ppk → causas especiais entre subgrupos → estabilizar primeiro
   - Cpk ≈ Ppk → processo consistente ao longo do tempo

6. Converta em PPM esperado e nível sigma.
7. Se n < 30, dê o intervalo de confiança do Cpk e alerte sobre a precisão.

PERGUNTA FINAL OBRIGATÓRIA: a especificação faz sentido? Muitas vezes o
problema não é o processo — é uma tolerância herdada que ninguém revisou
e que não reflete a necessidade real do cliente.
```

---

## 5.6 Tamanho de amostra

```text
Calcule o tamanho de amostra necessário.

OBJETIVO: [estimar uma média / estimar uma proporção / detectar diferença
entre grupos / validar melhoria / inspeção por atributo]

PARÂMETROS:
- Diferença mínima praticamente relevante: [ ]
- Variabilidade estimada (desvio-padrão ou proporção): [ ] (fonte: [ ])
- Nível de confiança: [95%] | Poder: [80% ou 90%]
- Teste uni ou bicaudal: [ ]

Entregue:
1. A fórmula aplicável e o cálculo passo a passo
2. O n resultante, por grupo e total
3. TABELA DE SENSIBILIDADE: como o n muda se a diferença relevante for
   metade ou o dobro, e se o poder for 90% em vez de 80%
4. Viabilidade prática: com o meu volume de processo, quanto tempo levaria
   para coletar esse n?
5. Se o n necessário for inviável, as opções reais:
   - aceitar menor poder (e explicitar o risco de não detectar o efeito)
   - reduzir variabilidade antes de medir (frequentemente a melhor saída)
   - usar dado pareado / blocado, que exige menos n
   - mudar para uma métrica contínua se hoje for atributo (atributo exige
     n muito maior — quantifique a diferença para mim)

ALERTA: se a variabilidade estimada veio de "achismo", diga que o cálculo
é frágil e recomende um estudo piloto de 20-30 pontos primeiro.
```

---

## 5.7 Regressão e análise de relação

```text
Analise a relação entre estas variáveis.

Y (resposta): [ ] | X (preditores): [ ]
DADOS: [n, origem: observacional ou experimental]
PERGUNTA: [o que quero decidir com isso]

1. Análise exploratória antes do modelo: gráfico de dispersão, correlação,
   e o que os padrões visuais já revelam (não-linearidade, agrupamentos,
   heterocedasticidade, outliers)
2. Modelo adequado (linear simples, múltipla, com termos quadráticos,
   logística) e por quê
3. DIAGNÓSTICO DE RESÍDUOS — obrigatório: normalidade, homocedasticidade,
   independência, ausência de padrão. Sem isso, os coeficientes e p-valores
   não são confiáveis.
4. Multicolinearidade (VIF) se houver múltiplos X
5. INTERPRETAÇÃO:
   - Coeficientes em unidades do negócio ("cada 1°C a mais reduz X em Y mm")
   - R² e R² ajustado — e o alerta de que R² alto não significa modelo
     correto nem relação causal
   - Quais X são realmente importantes e quais entraram por acaso
6. CAUSALIDADE: se os dados são observacionais, liste as variáveis de
   confusão plausíveis neste contexto e diga o que seria preciso para
   afirmar causalidade
7. Faixa de validade: o modelo vale para quais valores de X? Alerte contra
   extrapolação.

CETICISMO OBRIGATÓRIO: aponte a explicação alternativa mais forte para o
padrão observado.
```

---

## 5.8 Planejamento de experimentos (DOE)

```text
Planeje um experimento para investigar [objetivo].

RESPOSTA (Y): [como medir, unidade, variabilidade conhecida]
FATORES CANDIDATOS: [liste, com níveis viáveis e custo de mudar cada um]
RESTRIÇÕES: [nº máximo de corridas, custo por corrida, tempo, material]

1. ESTRATÉGIA adequada e por quê:
   - Muitos fatores, triagem → fatorial fracionado ou Plackett-Burman
   - Poucos fatores, caracterização → fatorial completo 2^k
   - Otimização perto do ótimo → superfície de resposta (CCD, Box-Behnken)
   - Fatores difíceis de mudar → split-plot
2. MATRIZ DE EXPERIMENTOS completa, em ordem aleatorizada
3. RESOLUÇÃO do desenho e o que fica confundido com o quê — seja explícito.
   Resolução III confunde efeito principal com interação de 2 fatores;
   isso pode levar a conclusão errada.
4. RÉPLICAS e pontos centrais: quantos e para quê (estimar erro puro,
   detectar curvatura)
5. ALEATORIZAÇÃO e BLOCAGEM: o que blocar (turno, lote de matéria-prima,
   dia) e por quê
6. PODER: com esse número de corridas, qual efeito consigo detectar?
7. Protocolo de execução: o que registrar, quem executa, como garantir que
   os níveis sejam realmente atingidos
8. Plano de análise antes de coletar: qual modelo, quais efeitos testar

ALERTA: liste o que pode invalidar este experimento (fator não controlado
mudando durante a execução, ordem não aleatorizada por conveniência,
medição imprecisa demais para o efeito esperado).
```

---

## 5.9 Análise de dados de atributo e confiabilidade

```text
Analise estes dados de atributo / confiabilidade.

TIPO: [proporção de defeituosos / contagem de defeitos / tempo até falha]
DADOS: [ ]
PERGUNTA: [ ]

Para PROPORÇÃO/CONTAGEM:
1. Distribuição adequada (binomial, Poisson) e verificação de suas premissas
2. Intervalo de confiança pelo método correto (Wilson ou exato para p
   pequeno — a aproximação normal falha e produz limites absurdos)
3. Comparação entre grupos: teste adequado (qui-quadrado, Fisher exato
   para amostras pequenas, teste de proporções)
4. Alerta sobre o n necessário: dados de atributo exigem amostras muito
   maiores. Quantifique isso para o meu caso.

Para TEMPO ATÉ FALHA:
1. Distribuição (Weibull, exponencial, lognormal) e como escolher
2. Tratamento de dados censurados — não descarte unidades que não falharam,
   elas carregam informação
3. Interpretação do parâmetro de forma β do Weibull:
   β < 1 mortalidade infantil | β ≈ 1 falha aleatória | β > 1 desgaste
   Cada um exige uma estratégia de manutenção completamente diferente.
4. B10, MTBF e as limitações do MTBF como indicador
```

---

## 5.10 Tradução de estatística para a liderança

```text
Traduza esta análise estatística para uma audiência executiva.

ANÁLISE: [cole o resultado técnico]
AUDIÊNCIA: [Diretoria / Gerência / Conselho]
DECISÃO EM JOGO: [o que eles precisam decidir]

Regras:
1. Nenhum jargão. Sem "p-valor", "hipótese nula", "intervalo de confiança".
2. A conclusão vem primeiro, a evidência depois.
3. Quantifique em dinheiro, tempo ou risco — nunca só em sigma.
4. Expresse a incerteza em linguagem natural: "estamos confiantes de que
   a redução está entre 8% e 15%" em vez de "IC95% [8%; 15%]".
5. Diga explicitamente o que ainda não sabemos e o que faria mudar de ideia.
6. Uma recomendação clara, com o custo de errar em cada direção.

Entregue em 3 formatos:
- Uma frase (para o corredor)
- Um parágrafo (para o e-mail)
- Um slide (título afirmativo + 3 bullets + o número que importa)
```

---

## Tabela rápida de escolha de teste

| Pergunta | Y contínuo | Y atributo |
|---|---|---|
| 1 grupo vs. um alvo | t de 1 amostra | teste de 1 proporção |
| 2 grupos independentes | t de 2 amostras / Welch | teste de 2 proporções / qui-quadrado |
| 2 grupos pareados | t pareado | McNemar |
| 3+ grupos | ANOVA | qui-quadrado |
| 3+ grupos, não-normal | Kruskal-Wallis | — |
| Relação entre contínuas | correlação / regressão | regressão logística |
| Comparar variâncias | teste F / Levene | — |
| Monitorar ao longo do tempo | I-MR, Xbarra-R | p, np, c, u |

Tabelas de referência mais completas em [`recursos/tabelas-referencia.md`](../recursos/tabelas-referencia.md).

---

Próximo: [06 — Treinamentos](06-treinamentos.md)
