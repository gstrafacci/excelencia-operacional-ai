---
name: msa-gage-rr
description: Planeja e interpreta estudos de Análise do Sistema de Medição — R&R por ANOVA para dados contínuos e estudo de concordância (Kappa) para atributos — com critérios AIAG e diagnóstico separado de repetibilidade e reprodutibilidade. Use quando o usuário mencionar MSA, Gage R&R, R&R, sistema de medição, calibração, discordância entre inspetores, ou duvidar da confiabilidade dos dados.
---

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
