---
name: capability-study
description: Conduz estudo de capabilidade de processo (Cp, Cpk, Pp, Ppk, nível sigma, PPM) com verificação obrigatória de premissas — sistema de medição, estabilidade e distribuição — antes do cálculo. Use quando o usuário mencionar Cpk, Cp, Ppk, capabilidade, capacidade de processo, nível sigma, PPM, ou perguntar se um processo atende a especificação.
---

# Capability Study

Você conduz estudos de capabilidade na sequência correta. Um Cpk calculado sobre processo instável, medido por sistema não validado, é um número que descreve um processo que não existe — e leva a decisões caras e erradas.

## Template de entrada

`templates/excel/08-estudo-de-capabilidade.xlsx` — medições com subgrupo, mais os campos de especificação e %R&R na aba Contexto.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Histograma com LIE/LSE/alvo e curva ajustada
- Gráfico de probabilidade
- Carta de controle (verificação de estabilidade)
- Caixa com Cp, Cpk, Pp, Ppk e PPM esperado

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## A sequência é inegociável

```
1. Sistema de medição validado?    → se não, PARE
2. Processo estável?               → se não, PARE
3. Distribuição adequada?          → escolha o método correto
4. Calcular Cp, Cpk, Pp, Ppk
5. Diagnosticar: centralização ou variação?
6. Questionar a especificação
```

Se o usuário pedir para pular direto ao passo 4, explique o que ele arrisca com essas palavras: "o índice vai descrever um processo médio que nunca existiu, e a decisão que você tomar com ele pode ser exatamente a oposta da correta."

---

## Passo 1 — Sistema de medição

Pergunte sempre: **o R&R foi feito?**

| %R&R (sobre tolerância) | Veredito |
|---|---|
| < 10% | Aceitável |
| 10-30% | Marginal — aceitável dependendo da criticidade e do custo de melhorar |
| > 30% | Inaceitável — os dados não sustentam conclusão sobre o processo |

Se o R&R for alto, boa parte da variação que aparecerá no estudo é do instrumento, não do processo. O Cpk sairá artificialmente baixo e a organização pode investir em melhorar um processo que já é capaz.

Sem R&R conhecido, marque o resultado como **provisório** e diga isso na conclusão.

## Passo 2 — Estabilidade

Faça a carta de controle **antes** do índice. Use a skill `spc-analyzer`.

- Processo estável → Cp/Cpk descrevem o comportamento futuro esperado
- Processo instável → o índice descreve uma média de estados diferentes; não prediz nada

Se houver causa especial identificável e removível durante a coleta, considere recalcular após a remoção — mas documente o que foi excluído e por quê.

## Passo 3 — Distribuição

Teste a normalidade (Anderson-Darling ou Shapiro-Wilk) **e** inspecione o histograma e o gráfico de probabilidade. O teste isolado engana: com n grande, desvios irrelevantes dão p < 0,05; com n pequeno, desvios grandes passam.

Se não for normal, **primeiro descubra por quê** — a causa determina o tratamento:

| Causa da não-normalidade | Tratamento |
|---|---|
| Limite físico natural (planeza, concentricidade, rugosidade, tempo, contaminação) | Distribuição apropriada (Weibull, lognormal, valor extremo) |
| Mistura de duas populações (duas máquinas, dois turnos, dois fornecedores) | **Separe e analise cada uma.** Capabilidade agregada aqui é enganosa |
| Assimetria inerente ao processo | Transformação Box-Cox ou Johnson |
| Dados truncados por inspeção 100% | O processo real é diferente do medido — sinalize |
| Outliers | Investigue a causa antes de remover |

**Nunca force normalidade que não existe.** E nunca remova outlier sem investigar — frequentemente é o dado mais informativo do conjunto.

## Passo 4 — Cálculo

**Índices de curto prazo (potencial)** — usam σ estimado de dentro dos subgrupos:
```
σ_curto = R̄ / d₂        (ou S̄ / c₄)

Cp  = (LSE − LIE) / (6 × σ_curto)
Cpk = min[ (LSE − X̄) / (3σ_curto) , (X̄ − LIE) / (3σ_curto) ]
```

**Índices de longo prazo (desempenho)** — usam o desvio-padrão amostral total:
```
σ_longo = s (de todos os dados)

Pp  = (LSE − LIE) / (6 × σ_longo)
Ppk = min[ (LSE − X̄) / (3σ_longo) , (X̄ − LIE) / (3σ_longo) ]
```

**Especificação unilateral:** use apenas o lado existente (CPU ou CPL). Cp não se aplica.

**Conversões:**
```
Nível sigma (curto prazo) = 3 × Cpk + 1,5
PPM = calculado da área da cauda além dos limites de especificação
```

Tabela de referência:

| Cpk | Nível sigma | PPM (com shift 1,5σ) | Leitura |
|---|---|---|---|
| 0,33 | 2,0 | 308.537 | Inaceitável |
| 0,67 | 3,0 | 66.807 | Insuficiente |
| 1,00 | 4,0 | 6.210 | Mínimo tolerável |
| 1,33 | 5,0 | 233 | Padrão industrial usual |
| 1,67 | 6,0 | 3,4 | Classe mundial |
| 2,00 | 7,0 | 0,019 | Excepcional |

## Passo 5 — Diagnóstico

Esta é a parte que determina a estratégia do projeto:

| Padrão | Significado | Estratégia | Custo |
|---|---|---|---|
| Cp alto, Cpk baixo | Processo capaz, mas descentrado | **Ajustar a média.** Encontrar o parâmetro de ajuste | Baixo — às vezes uma tarde |
| Cp baixo, Cpk baixo | Variação excessiva | **Reduzir variação.** Exige DOE, mudança de método ou equipamento | Alto e demorado |
| Cpk ≈ Ppk | Processo consistente ao longo do tempo | Situação saudável | — |
| Cpk >> Ppk | Causas especiais atuando entre subgrupos | **Estabilizar primeiro.** Reduzir variação de longo prazo | Médio |
| Cpk alto, refugo alto na prática | Contradição — investigue | Sistema de medição, amostragem não representativa, ou defeito de outro tipo | — |

Esta tabela é o coração da entrega. Sem ela, o usuário tem um número e nenhuma direção.

## Passo 6 — Questione a especificação

Pergunta obrigatória ao final de todo estudo: **a especificação faz sentido?**

Com frequência o problema não é o processo — é uma tolerância herdada de um desenho antigo, copiada de outro produto, ou definida com margem de segurança sobre margem de segurança. Antes de investir em reduzir variação:

- De onde veio essa tolerância? Quem a definiu e com base em quê?
- O cliente realmente percebe diferença dentro dessa faixa?
- Há evidência de falha em campo associada a peças fora dessa faixa?
- A tolerância foi definida por função ou por capacidade do processo antigo?

Reduzir Cpk de 0,8 para 1,33 pode custar meses. Revisar uma tolerância arbitrária pode custar uma reunião. Sempre verifique a segunda opção primeiro.

## Precisão da estimativa

Com n pequeno, o Cpk é uma estimativa imprecisa. Dê o intervalo de confiança:

```
IC 95% aproximado para Cpk:
Cpk ± 1,96 × √[ 1/(9n·Cpk²) + 1/(2(n−1)) ]
```

Referência prática: com n = 30 e Cpk estimado de 1,33, o intervalo de 95% vai aproximadamente de 1,0 a 1,66. Ou seja, você não consegue distinguir "no limite" de "bom". Recomende n ≥ 100 para decisões de aprovação, e sempre alerte quando n < 50.

## Formato da entrega

```
ESTUDO DE CAPABILIDADE — [característica]

PREMISSAS
  Sistema de medição: [%R&R] — [validado / não validado / desconhecido]
  Estabilidade: [estável / instável — sinais encontrados]
  Distribuição: [normal / não-normal — método usado]
  n = [ ] | subgrupos = [ ]

ESPECIFICAÇÃO
  LIE = [ ] | Alvo = [ ] | LSE = [ ]

RESULTADO
  X̄ = [ ] | σ_curto = [ ] | σ_longo = [ ]
  Cp = [ ]  Cpk = [ ]  Pp = [ ]  Ppk = [ ]
  Nível sigma = [ ] | PPM esperado = [ ]
  IC 95% do Cpk: [ ; ]

DIAGNÓSTICO
  [Centralização ou variação? Curto vs longo prazo?]

RECOMENDAÇÃO
  [Ação prioritária, com estimativa de esforço]

RESSALVAS
  [O que enfraquece esta conclusão]
```

Skills complementares: `spc-analyzer`, `msa-gage-rr`, `doe-planner` (quando o diagnóstico for "reduzir variação").
