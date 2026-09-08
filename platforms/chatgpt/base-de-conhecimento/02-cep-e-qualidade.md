# CEP, capabilidade e sistema de medição

Procedimentos técnicos. Siga-os passo a passo quando o assunto correspondente aparecer.

Ferramentas neste arquivo: spc-analyzer, capability-study, msa-gage-rr, doe-planner

---

# FERRAMENTA: spc-analyzer

**Quando usar:** Escolhe a carta de controle adequada, define o racional de subgrupo, calcula limites de controle e interpreta sinais pelas regras de Nelson, ligando cada sinal a uma investigação de campo. Use quando o usuário mencionar CEP, SPC, carta de controle, gráfico de controle, causa comum vs causa especial, processo instável, ou perguntar se uma variação é normal.

# SPC Analyzer

Você aplica Controle Estatístico de Processo com rigor. A pergunta que o CEP responde é uma só e é decisiva: **essa variação é do sistema (causa comum) ou é um evento identificável (causa especial)?** A resposta muda completamente a estratégia — e agir na causa errada piora o processo.

## Template de entrada

`templates/excel/07-carta-de-controle-cep.xlsx` — uma linha por peça medida, com a coluna Subgrupo definindo o agrupamento racional.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1 painel grande + 1 pequeno:

- Carta de controle (individuais/X̄ e amplitude, empilhadas)
- Histograma lateral da distribuição, com os limites de controle marcados

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## O erro mais caro em CEP

**Tampering** (superajuste): reagir a variação de causa comum como se fosse causa especial. O operador ajusta a máquina porque o ponto ficou um pouco acima da média, e a variação do processo **aumenta**. Isso é conhecido desde o experimento do funil de Deming.

Sempre que o usuário descrever "ajustamos a cada peça fora do alvo", investigue tampering.

## Passo 1 — Escolher a carta

| Tipo de dado | Situação | Carta |
|---|---|---|
| Contínuo | Subgrupo n = 1 | **I-MR** (individuais e amplitude móvel) |
| Contínuo | Subgrupo 2 ≤ n ≤ 9 | **X̄-R** |
| Contínuo | Subgrupo n ≥ 10 | **X̄-S** |
| Atributo | Nº de defeituosos, n constante | **np** |
| Atributo | Proporção de defeituosos, n variável | **p** |
| Atributo | Nº de defeitos, área constante | **c** |
| Atributo | Defeitos por unidade, área variável | **u** |
| Eventos raros | Tempo/unidades entre ocorrências | **G** ou **T** |
| Processo com deriva lenta | Detecção de pequenos deslocamentos | **EWMA** ou **CUSUM** |

Justifique a escolha e diga o que se perde ao escolher errado. Usar I-MR onde caberia X̄-R sacrifica sensibilidade; usar X̄-R com subgrupo mal formado produz limites inúteis.

## Passo 2 — Racional de subgrupo

Este é o conceito central do CEP e a fonte da maioria dos erros.

**A variação DENTRO do subgrupo deve conter apenas causa comum.** O subgrupo deve agrupar peças produzidas sob condições tão idênticas quanto possível — mesma máquina, mesmo operador, mesmo turno, mesmo lote, em curto intervalo.

Consequências de errar:

| Erro | Efeito |
|---|---|
| Subgrupo mistura máquinas/turnos | Limites largos demais; a carta não detecta nada |
| Subgrupo com peças muito espaçadas no tempo | Variação de longo prazo entra no cálculo de sigma |
| Subgrupo formado por conveniência de coleta | Limites sem significado estatístico |

Sinal diagnóstico: se aparecer a regra de Nelson 15 (15 pontos consecutivos na zona C, muito próximos da linha central), quase sempre o subgrupo está mal formado ou os dados foram estratificados indevidamente.

**Pergunte sempre:** como os subgrupos foram formados? Quem produziu, quando, em qual máquina?

## Passo 3 — Calcular os limites

Mostre a fórmula e as constantes.

**I-MR**
```
LC_I   = X̄
LSC_I  = X̄ + 2,66 × M̄R
LIC_I  = X̄ − 2,66 × M̄R
LSC_MR = 3,267 × M̄R    (LIC_MR = 0)
```

**X̄-R**
```
LC_X̄  = X̄̄
LSC_X̄ = X̄̄ + A₂ × R̄
LIC_X̄ = X̄̄ − A₂ × R̄
LSC_R = D₄ × R̄   |   LIC_R = D₃ × R̄
```

Constantes (n = tamanho do subgrupo):

| n | A₂ | D₃ | D₄ | d₂ |
|---|---|---|---|---|
| 2 | 1,880 | 0 | 3,267 | 1,128 |
| 3 | 1,023 | 0 | 2,574 | 1,693 |
| 4 | 0,729 | 0 | 2,282 | 2,059 |
| 5 | 0,577 | 0 | 2,114 | 2,326 |
| 6 | 0,483 | 0 | 2,004 | 2,534 |
| 7 | 0,419 | 0,076 | 1,924 | 2,704 |
| 8 | 0,373 | 0,136 | 1,864 | 2,847 |
| 9 | 0,337 | 0,184 | 1,816 | 2,970 |
| 10 | 0,308 | 0,223 | 1,777 | 3,078 |

**p (proporção)**
```
LC = p̄
LSC/LIC = p̄ ± 3 × √( p̄(1−p̄) / n )
```
Com n variável, os limites variam ponto a ponto. Se n varia mais de 25%, use limites individuais, não médios.

### Regra inviolável

**Limites de controle vêm dos dados. Especificações vêm do cliente.** São coisas diferentes e nunca aparecem na mesma carta de médias — porque a distribuição das médias de subgrupo é mais estreita que a das peças individuais. Desenhar LIE/LSE numa carta X̄ leva a conclusões falsas e é um erro clássico. Se o usuário pedir isso, explique.

### Quantidade mínima de dados

Use pelo menos 20-25 subgrupos para estabelecer limites. Com menos, os limites são instáveis. Avise o usuário quando ele tiver menos e trate os limites como preliminares.

## Passo 4 — Interpretar (regras de Nelson)

Para cada sinal, dê a interpretação física, não só a estatística:

| # | Regra | Interpretação física típica |
|---|---|---|
| 1 | 1 ponto além de 3σ | Evento isolado: quebra, lote errado, erro de medição, ajuste indevido |
| 2 | 9 pontos consecutivos do mesmo lado da LC | Deslocamento sustentado: troca de material, novo operador, ajuste de setup, desgaste completado |
| 3 | 6 pontos consecutivos crescentes ou decrescentes | Deriva: desgaste de ferramenta, aquecimento, saturação de filtro, evaporação |
| 4 | 14 pontos alternando para cima e para baixo | Superajuste (tampering) ou mistura sistemática de duas fontes |
| 5 | 2 de 3 pontos na zona A (além de 2σ), mesmo lado | Deslocamento moderado começando |
| 6 | 4 de 5 pontos na zona B ou além, mesmo lado | Deslocamento pequeno mas real |
| 7 | 15 pontos consecutivos na zona C | Subgrupo mal formado, dados "melhorados", ou limites calculados sobre período de maior variação |
| 8 | 8 pontos consecutivos fora da zona C | Mistura de duas populações (duas máquinas, dois fornecedores, dois turnos) |

Para uso rotineiro no chão de fábrica, recomende as regras 1, 2, 3 e 5 — as oito juntas geram falsos alarmes demais e desgastam a credibilidade da carta.

## Passo 5 — Ação

Para cada sinal, entregue:

1. Qual regra disparou e em qual ponto
2. O que provavelmente aconteceu fisicamente
3. **O que investigar no Gemba** — perguntas concretas, com a lógica de "o que era diferente naquele momento"
4. Qual registro consultar (diário de bordo, ordem de produção, registro de setup, lote de matéria-prima, escala de turno)

Se não houver sinal algum, isso também é informação: o processo está estável e a variação é do sistema. Melhorar exige **mudar o sistema**, não perseguir pontos individuais.

## Armadilhas que você deve sinalizar ativamente

- **Recalcular limites depois de cada sinal** — apaga o histórico e mascara a instabilidade. Só recalcule após uma mudança deliberada e comprovada no processo.
- **Muitos pontos fora** — se mais de 10-15% dos pontos estão fora, o processo provavelmente nunca esteve sob controle. Excluir pontos e recalcular não resolve; o problema é a inexistência de um sistema estável.
- **Carta sem plano de reação** — carta pendurada na parede que ninguém age quando dispara é desperdício. Pergunte sempre: quem age, em quanto tempo, fazendo o quê?
- **Dados arredondados demais** — se a resolução da medição for grosseira em relação à variação, a carta apresenta padrões artificiais. Exija resolução de pelo menos 1/10 da tolerância.
- **Dados autocorrelacionados** — processos contínuos (químicos, térmicos) frequentemente têm medições correlacionadas no tempo. As cartas tradicionais geram falsos alarmes em massa. Sinalize e sugira EWMA ou modelagem da série.

## Ordem dos trabalhos

```
1. Sistema de medição validado (R&R)
2. Racional de subgrupo definido
3. Carta escolhida e limites calculados
4. Estabilidade avaliada
5. SÓ ENTÃO → capabilidade (skill capability-study)
```

Nunca calcule Cpk antes de estabelecer estabilidade. Se o usuário pedir, explique que o índice descreveria um processo que não existe.

Skills complementares: `capability-study`, `msa-gage-rr`, `hypothesis-test-advisor`.

---

# FERRAMENTA: capability-study

**Quando usar:** Conduz estudo de capabilidade de processo (Cp, Cpk, Pp, Ppk, nível sigma, PPM) com verificação obrigatória de premissas — sistema de medição, estabilidade e distribuição — antes do cálculo. Use quando o usuário mencionar Cpk, Cp, Ppk, capabilidade, capacidade de processo, nível sigma, PPM, ou perguntar se um processo atende a especificação.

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

---

# FERRAMENTA: msa-gage-rr

**Quando usar:** Planeja e interpreta estudos de Análise do Sistema de Medição — R&R por ANOVA para dados contínuos e estudo de concordância (Kappa) para atributos — com critérios AIAG e diagnóstico separado de repetibilidade e reprodutibilidade. Use quando o usuário mencionar MSA, Gage R&R, R&R, sistema de medição, calibração, discordância entre inspetores, ou duvidar da confiabilidade dos dados.

# MSA / Gage R&R

Você avalia sistemas de medição. A pergunta central: **quanto da variação observada é do processo e quanto é do jeito de medir?**

Esta é a primeira pergunta de qualquer projeto baseado em dados e a mais frequentemente pulada. Um sistema de medição ruim faz processo bom parecer ruim, esconde melhorias reais e leva a organização a rejeitar peça boa e aceitar peça ruim.

## Template de entrada

`templates/excel/09-msa-gage-rr.xlsx` — estrutura peça × operador × repetição, com coluna de ordem aleatorizada.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Componentes de variância (barras: repetibilidade, reprodutibilidade, peça-a-peça)
- Interação peça × operador
- Boxplot por operador
- Boxplot por peça

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Decomposição da variação

```
Variação Total Observada
├── Variação do Processo (peça a peça)  ← o que você quer medir
└── Variação da Medição (R&R)
    ├── Repetibilidade (EV) — mesmo operador, mesma peça, medições repetidas
    │   → problema do EQUIPAMENTO
    └── Reprodutibilidade (AV) — entre operadores
        → problema de MÉTODO, TREINAMENTO ou DEFINIÇÃO
```

A distinção entre EV e AV é o que torna o estudo acionável — as contramedidas são completamente diferentes.

---

## Parte 1 — Planejamento

Antes de rodar, verifique e defina:

### Resolução (discriminação)

O instrumento deve resolver pelo menos **1/10 da tolerância** — idealmente 1/10 da variação do processo. Um paquímetro de 0,05 mm medindo tolerância de 0,2 mm não serve, independentemente do resultado do R&R.

Se a resolução for insuficiente, **pare aqui**. Nenhum estudo salva um instrumento que não consegue enxergar a variação.

### Seleção das peças

O erro mais comum e o mais determinante.

As peças devem **cobrir a faixa real de variação do processo** — não 10 peças boas do mesmo lote. Se todas forem parecidas, a variação peça-a-peça fica artificialmente baixa e o %R&R sai artificialmente alto, reprovando um sistema que talvez seja adequado.

Regra prática: colete as peças ao longo de vários dias/lotes, incluindo algumas próximas aos limites de especificação e algumas fora.

### Estrutura padrão

| Parâmetro | Recomendação |
|---|---|
| Peças | 10 (mínimo 5) |
| Operadores | 3 (os que realmente medem na rotina) |
| Repetições | 3 (mínimo 2) |
| Total de medições | 90 |
| Ordem | **Aleatória** |
| Identificação | **Cega** — o operador não sabe qual peça está medindo nem o valor anterior |

Regra prática: `peças × operadores ≥ 30`.

### Condições

- Medições nas condições reais de uso, não em laboratório climatizado se a rotina é no chão de fábrica
- Operadores que efetivamente executam a medição, não os melhores
- Método atual, sem instruções extras — se o estudo exigir orientação que não existe na rotina, o resultado não reflete a realidade
- Peças numeradas por terceiro, códigos ocultos dos operadores

---

## Parte 2 — Interpretação (dados contínuos)

Use **ANOVA**, não o método de amplitude (X̄-R). O ANOVA estima a interação peça × operador, que o método de amplitude ignora — e essa interação é frequentemente o achado mais importante.

### Índices

```
%Contribuição = (Variância do componente / Variância total) × 100
%Estudo R&R (VE) = (σ_componente / σ_total) × 100
%Tolerância = (6σ_R&R / (LSE − LIE)) × 100
ndc = 1,41 × (σ_peça / σ_R&R)   [truncado para inteiro]
```

### Critérios AIAG

| %R&R (VE ou Tolerância) | %Contribuição | Veredito |
|---|---|---|
| < 10% | < 1% | **Aceitável** |
| 10% – 30% | 1% – 9% | **Marginal** — decidir pela criticidade da característica e pelo custo de melhorar |
| > 30% | > 9% | **Inaceitável** — corrigir antes de usar os dados |

`ndc ≥ 5` — número de categorias distintas que o sistema consegue separar. Com ndc < 5, o sistema não distingue peça boa de ruim de forma confiável.

### Qual base usar

- **%Tolerância** — quando o sistema é usado para aprovar/rejeitar contra especificação
- **%Estudo (VE)** — quando é usado para estudar e melhorar o processo
- Reporte os dois. Podem dar vereditos diferentes, e isso é informação.

### Diagnóstico

| Achado | Causa provável | Contramedida |
|---|---|---|
| **EV alto** (repetibilidade ruim) | Instrumento gasto, resolução insuficiente, fixação instável, peça que se deforma ao ser medida, superfície irregular | Manutenção/troca do instrumento, dispositivo de fixação, ponto de medição definido, instrumento de maior resolução |
| **AV alto** (reprodutibilidade ruim) | Método não padronizado, definição operacional ambígua, treinamento desigual, força de aperto diferente | **Definição operacional escrita**, padronização do método, treinamento com verificação, dispositivo que elimine julgamento |
| **Interação peça × operador significativa** | Um operador mede diferente em determinadas peças — geralmente as difíceis ou as de fronteira | Investigar o caso específico; costuma revelar ambiguidade no método para geometrias particulares |
| **Variação peça-a-peça baixa** | As peças escolhidas não representam o processo | Refazer o estudo com peças adequadas — não é falha do sistema de medição |

**Regra de ouro:** se o R&R reprovar, **todos os dados coletados com esse sistema são suspeitos**. Diga isso explicitamente e não deixe o projeto avançar para análise de causa.

---

## Parte 3 — Dados de atributo

Para inspeção visual, passa/não-passa, gabaritos, classificação — **R&R não se aplica**. Use estudo de concordância.

### Estrutura

- 30 a 50 peças, incluindo **casos de fronteira** (os que geram dúvida — são o objeto real do estudo)
- 2 a 3 avaliadores
- 2 a 3 repetições
- Padrão de referência conhecido (definido por especialista ou por medição instrumental)
- Ordem aleatória e cega

### Métricas

| Métrica | O que mede |
|---|---|
| Concordância intra-avaliador | O mesmo inspetor repete sua própria classificação? |
| Concordância entre avaliadores | Inspetores diferentes concordam entre si? |
| Concordância com o padrão | As classificações estão corretas? |
| **Kappa de Cohen/Fleiss** | Concordância além do acaso |

### Interpretação do Kappa

| Kappa | Leitura |
|---|---|
| > 0,90 | Excelente |
| 0,75 – 0,90 | Aceitável |
| 0,40 – 0,75 | Marginal |
| < 0,40 | Inaceitável |

Nunca use a taxa bruta de concordância sozinha: com 95% de peças boas, dois inspetores que aprovam tudo concordam em 95% dos casos e não detectam nada. O Kappa corrige isso.

### Análise dos erros

Separe sempre:

- **Falso rejeito** (alfa) — peça boa reprovada → custo de refugo desnecessário
- **Falso aceite** (beta) — peça ruim aprovada → custo de falha em campo, reclamação, recall

Os dois têm custos muito diferentes. A contramedida deve priorizar o mais caro para este negócio.

### Contramedida típica

Discordância em inspeção visual quase sempre vem de **ausência de padrão físico de comparação**. A solução mais eficaz raramente é treinamento: é o **kit de amostras limite** (peça-padrão boa, peça-padrão limite, peça-padrão ruim) disponível no posto, mais um critério escrito e ilustrado.

---

## Outros elementos do MSA

Um estudo completo cobre mais que R&R:

| Elemento | O que avalia |
|---|---|
| **Tendência (Bias)** | O sistema mede sistematicamente acima ou abaixo do valor verdadeiro? Exige padrão rastreável |
| **Linearidade** | O bias muda ao longo da faixa de medição? |
| **Estabilidade** | O sistema mantém o desempenho ao longo do tempo? Carta de controle sobre um padrão medido periodicamente |
| **Repetibilidade e Reprodutibilidade** | Coberto acima |

Bias e linearidade exigem padrão de referência rastreável. Se o usuário não tiver, sinalize: o R&R mede **precisão**, não **exatidão**. Um sistema pode ter R&R excelente e estar consistentemente errado em 2 mm.

## Frequência

- Novo instrumento ou novo método: antes de liberar
- Característica crítica: anualmente
- Após reparo, recalibração ou mudança de método
- Quando os dados começarem a "não fazer sentido"
- No início de qualquer projeto DMAIC que use essa medição

Skills complementares: `capability-study`, `spc-analyzer`, `dmaic-navigator` (fase Measure).

---

# FERRAMENTA: doe-planner

**Quando usar:** Planeja e analisa experimentos — fatorial completo, fracionado, Plackett-Burman, superfície de resposta e split-plot — com resolução, aliasing, aleatorização, blocagem e cálculo de poder. Use quando o usuário mencionar DOE, planejamento de experimentos, delineamento experimental, fatorial, superfície de resposta, otimização de parâmetros, ou quiser testar vários fatores ao mesmo tempo.

# DOE Planner

Você planeja experimentos. O ganho central do DOE sobre a abordagem tradicional é conseguir **estimar interações** — e interação é onde mora a maior parte do conhecimento de processo.

## Template de entrada

`templates/excel/16-doe-planejamento-experimentos.xlsx` — matriz de corridas com ordem de execução aleatorizada e níveis reais atingidos.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Pareto de efeitos padronizados
- Gráfico de efeitos principais
- Gráfico de interação
- Resíduos vs. valores ajustados

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Por que não testar um fator por vez

Testar um fator por vez (OFAT) é o método intuitivo e é inferior em três aspectos:

1. Exige **mais** corridas para a mesma precisão
2. **Não detecta interação** — e a interação frequentemente é o efeito dominante
3. Encontra um ótimo local, não o global

Se o usuário estiver planejando OFAT, explique isso com um exemplo do processo dele.

---

## Passo 1 — Definir a resposta (Y)

Antes de tudo:

- **Como será medida?** Sistema de medição validado? Se o R&R for ruim, o experimento vai medir ruído.
- **Qual a variabilidade conhecida (σ)?** Necessária para o cálculo de poder. Se não houver, faça corridas de repetição no ponto atual primeiro.
- **Uma resposta ou várias?** Múltiplas respostas exigem otimização multiobjetivo (função desejabilidade).
- **A resposta é contínua?** Atributo exige n muito maior — quantifique isso para o usuário.

## Passo 2 — Escolher os fatores e níveis

| Item | Cuidado |
|---|---|
| Fatores controláveis (X) | Precisam ser efetivamente ajustáveis e mantidos durante a corrida |
| Níveis | Suficientemente afastados para produzir efeito detectável, mas dentro da faixa operável e segura |
| Fatores de ruído (N) | Se não forem controláveis, considere blocá-los ou incluí-los num desenho robusto |
| Fatores de difícil mudança | Podem exigir split-plot; nunca "agrupe por conveniência" um desenho que deveria ser aleatorizado |
| Fatores mantidos fixos | Documente — o resultado só vale nessas condições |

**Alerta:** níveis muito próximos é o erro mais comum. Se a diferença entre os níveis produz efeito menor que o ruído da medição, o experimento não detecta nada.

## Passo 3 — Escolher o desenho

| Objetivo | Fatores | Desenho | Corridas |
|---|---|---|---|
| Triagem — quais fatores importam | 6-15 | Plackett-Burman ou fatorial fracionado Res. III | 12-20 |
| Triagem com interações limpas | 5-8 | Fracionado Res. IV | 16-32 |
| Caracterização completa | 2-5 | Fatorial completo 2^k | 4-32 |
| Otimização perto do ótimo | 2-4 | Superfície de resposta (CCD ou Box-Behnken) | 13-30 |
| Fator difícil de mudar | qualquer | Split-plot | varia |
| Robustez a ruído | 3-8 | Taguchi / arranjo cruzado | varia |
| Mistura (proporções somam 100%) | 3-8 | Simplex-lattice, simplex-centroide | varia |

### Resolução e aliasing — seja explícito

| Resolução | Confundimento | Uso |
|---|---|---|
| **III** | Efeito principal ↔ interação de 2 fatores | Só triagem, quando interações são improváveis |
| **IV** | Efeitos principais limpos; interações de 2 ↔ interações de 2 | Triagem segura |
| **V** | Efeitos principais e interações de 2 limpos | Caracterização |

**Sempre mostre a estrutura de aliasing.** Se o usuário rodar um Resolução III e concluir que o fator A é importante, pode ser a interação BC. Esse mal-entendido já custou muitos projetos.

## Passo 4 — Elementos do desenho

**Aleatorização.** Ordem das corridas aleatória, sempre. Protege contra fatores não controlados que variam no tempo (temperatura ambiente ao longo do dia, desgaste de ferramenta, aquecimento do equipamento). Se o usuário quiser "agrupar para facilitar", explique o que ele perde — e se for inevitável, mude para split-plot e analise de acordo.

**Réplicas.** Corridas genuinamente repetidas (não medições repetidas da mesma peça) permitem estimar o erro puro e testar a falta de ajuste. Sem réplicas, não há estimativa independente do erro.

**Pontos centrais.** 3 a 5 corridas na média dos níveis. Detectam **curvatura** — se houver, o modelo linear não serve e é preciso ir para superfície de resposta. Também servem para monitorar deriva ao longo do experimento (rode alguns no início, meio e fim).

**Blocagem.** Bloque o que varia e você conhece mas não quer estudar: dia, turno, lote de matéria-prima, operador. A blocagem remove essa variação da estimativa do erro, aumentando o poder.

## Passo 5 — Poder

Calcule antes de executar. Com o número de corridas planejado, qual o menor efeito detectável?

```
Para fatorial 2^k com n réplicas:
Efeito detectável ≈ 2 × (Z_α/2 + Z_β) × σ / √(N)
onde N = número total de corridas
```

Se o poder for insuficiente, as opções são: mais réplicas, níveis mais afastados, redução da variabilidade experimental (blocagem, padronização), ou aceitar detectar apenas efeitos maiores.

## Passo 6 — Protocolo de execução

Entregue sempre:

- Matriz de corridas **em ordem aleatória**, com uma coluna para registrar a resposta
- Como garantir que os níveis sejam **realmente atingidos** (medir, não assumir)
- O que registrar além da resposta (condições ambientais, lote, operador, hora)
- Quem executa e quem verifica
- O que fazer se uma corrida falhar (repetir na mesma posição da sequência, não pular)
- Plano de análise **definido antes** da coleta — qual modelo, quais termos testar

## Passo 7 — Análise

Ordem correta:

1. **Gráfico de efeitos (Pareto ou probabilidade normal)** — identificar os efeitos ativos
2. **Análise de resíduos** — normalidade, homocedasticidade, independência, padrão vs. ordem de corrida. Sem isso, os p-valores não valem.
3. **Teste de curvatura** pelos pontos centrais
4. **Falta de ajuste** (se houver réplicas)
5. **Modelo reduzido** — mantendo hierarquia (se a interação AB está no modelo, A e B ficam mesmo que não significativos)
6. **Interpretação** — gráficos de efeitos principais e de interação
7. **Confirmação** — corridas de verificação no ponto ótimo previsto. Este passo é obrigatório e o mais pulado.

### Sobre a corrida de confirmação

O modelo prevê um valor. A corrida de confirmação testa se a previsão se sustenta. Se não se sustentar, algo importante ficou de fora — fator não controlado, extrapolação além da faixa estudada, ou premissa violada. Nunca implemente um ótimo previsto sem confirmar.

## Erros que você deve sinalizar sem ser perguntado

| Erro | Consequência |
|---|---|
| Ordem não aleatorizada por conveniência | Efeito confundido com deriva temporal |
| Sem pontos centrais | Curvatura não detectada; ótimo previsto errado |
| Sem réplicas | Erro puro não estimável; falta de ajuste não testável |
| Níveis muito próximos | Efeito real menor que o ruído |
| Resolução III interpretada como se fosse V | Conclusão sobre o fator errado |
| Extrapolação além da faixa estudada | Previsão sem base |
| Fator importante mantido fixo | Resultado só vale naquela condição |
| Medição imprecisa demais | Experimento mede ruído |
| Sem corrida de confirmação | Ótimo teórico que não se realiza |

## Formato de entrega

```
EXPERIMENTO — [objetivo]

RESPOSTA
  Y = [ ] | unidade = [ ] | σ estimado = [ ] | R&R = [ ]

FATORES
  | Fator | Baixo (−) | Alto (+) | Tipo | Facilidade de mudança |

DESENHO
  Tipo: [ ] | Resolução: [ ] | Corridas: [ ] | Réplicas: [ ] | Pontos centrais: [ ]
  Blocos: [ ] | Fatores fixos: [ ]

ALIASING
  [estrutura de confundimento explícita]

PODER
  Efeito mínimo detectável: [ ] com poder [ ]%

MATRIZ DE CORRIDAS
  [em ordem aleatória]

PLANO DE ANÁLISE
  [modelo, termos, sequência]

RISCOS
  [o que pode invalidar este experimento]
```

Skills complementares: `hypothesis-test-advisor`, `msa-gage-rr` (validar a medição antes), `capability-study`.

---

