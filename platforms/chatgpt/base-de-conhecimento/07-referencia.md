# Tabelas de referência e glossário

# Tabelas de Referência

Consulta rápida durante a análise.

---

## Constantes para cartas de controle

| n | A₂ | A₃ | d₂ | D₃ | D₄ | B₃ | B₄ | c₄ |
|---|---|---|---|---|---|---|---|---|
| 2 | 1,880 | 2,659 | 1,128 | 0 | 3,267 | 0 | 3,267 | 0,7979 |
| 3 | 1,023 | 1,954 | 1,693 | 0 | 2,574 | 0 | 2,568 | 0,8862 |
| 4 | 0,729 | 1,628 | 2,059 | 0 | 2,282 | 0 | 2,266 | 0,9213 |
| 5 | 0,577 | 1,427 | 2,326 | 0 | 2,114 | 0 | 2,089 | 0,9400 |
| 6 | 0,483 | 1,287 | 2,534 | 0 | 2,004 | 0,030 | 1,970 | 0,9515 |
| 7 | 0,419 | 1,182 | 2,704 | 0,076 | 1,924 | 0,118 | 1,882 | 0,9594 |
| 8 | 0,373 | 1,099 | 2,847 | 0,136 | 1,864 | 0,185 | 1,815 | 0,9650 |
| 9 | 0,337 | 1,032 | 2,970 | 0,184 | 1,816 | 0,239 | 1,761 | 0,9693 |
| 10 | 0,308 | 0,975 | 3,078 | 0,223 | 1,777 | 0,284 | 1,716 | 0,9727 |
| 12 | 0,266 | 0,886 | 3,258 | 0,283 | 1,717 | 0,354 | 1,646 | 0,9776 |
| 15 | 0,223 | 0,789 | 3,472 | 0,348 | 1,652 | 0,428 | 1,572 | 0,9823 |
| 20 | 0,180 | 0,680 | 3,735 | 0,414 | 1,586 | 0,510 | 1,490 | 0,9869 |

**Fórmulas:**
```
X̄-R:  LSC/LIC_X̄ = X̄̄ ± A₂R̄   |   LSC_R = D₄R̄   |   LIC_R = D₃R̄
X̄-S:  LSC/LIC_X̄ = X̄̄ ± A₃S̄   |   LSC_S = B₄S̄   |   LIC_S = B₃S̄
I-MR: LSC/LIC_I = X̄ ± 2,66·M̄R  |  LSC_MR = 3,267·M̄R
σ estimado = R̄/d₂  ou  S̄/c₄
```

---

## Regras de Nelson

| # | Regra | Interpretação típica |
|---|---|---|
| 1 | 1 ponto além de 3σ | Evento isolado: quebra, lote errado, erro de medição |
| 2 | 9 pontos consecutivos do mesmo lado da LC | Deslocamento de média |
| 3 | 6 pontos consecutivos crescentes ou decrescentes | Deriva: desgaste, aquecimento, saturação |
| 4 | 14 pontos alternando para cima e para baixo | Superajuste (tampering) ou mistura sistemática |
| 5 | 2 de 3 pontos além de 2σ, mesmo lado | Deslocamento moderado |
| 6 | 4 de 5 pontos além de 1σ, mesmo lado | Deslocamento pequeno mas real |
| 7 | 15 pontos consecutivos dentro de 1σ | Subgrupo mal formado ou dados "melhorados" |
| 8 | 8 pontos consecutivos fora de 1σ | Mistura de duas populações |

Para uso rotineiro no chão de fábrica, use apenas as regras 1, 2, 3 e 5. As oito juntas geram falsos alarmes demais.

---

## Capabilidade, nível sigma e PPM

| Cp/Cpk | Nível sigma | PPM (com shift 1,5σ) | Rendimento | Leitura |
|---|---|---|---|---|
| 0,33 | 2,0 | 308.537 | 69,1% | Inaceitável |
| 0,50 | 2,5 | 158.655 | 84,1% | Inaceitável |
| 0,67 | 3,0 | 66.807 | 93,3% | Insuficiente |
| 0,83 | 3,5 | 22.750 | 97,7% | Insuficiente |
| 1,00 | 4,0 | 6.210 | 99,38% | Mínimo tolerável |
| 1,17 | 4,5 | 1.350 | 99,87% | Aceitável |
| 1,33 | 5,0 | 233 | 99,977% | Padrão industrial |
| 1,50 | 5,5 | 32 | 99,9968% | Muito bom |
| 1,67 | 6,0 | 3,4 | 99,99966% | Classe mundial |
| 2,00 | 7,0 | 0,019 | — | Excepcional |

**Fórmulas:**
```
Cp  = (LSE − LIE) / (6σ_curto)
Cpk = min[(LSE − X̄)/(3σ_curto), (X̄ − LIE)/(3σ_curto)]
Pp  = (LSE − LIE) / (6σ_longo)
Ppk = min[(LSE − X̄)/(3σ_longo), (X̄ − LIE)/(3σ_longo)]
Nível sigma (curto prazo) ≈ 3·Cpk + 1,5
```

**Diagnóstico rápido:**

| Padrão | Significado | Estratégia |
|---|---|---|
| Cp alto, Cpk baixo | Descentrado | Ajustar a média — barato |
| Cp baixo | Variação excessiva | Reduzir variação — caro |
| Cpk >> Ppk | Causas especiais entre subgrupos | Estabilizar primeiro |
| Cpk ≈ Ppk | Consistente ao longo do tempo | Saudável |

---

## Critérios de MSA (AIAG)

| %R&R (VE ou Tolerância) | %Contribuição | Veredito |
|---|---|---|
| < 10% | < 1% | Aceitável |
| 10-30% | 1-9% | Marginal — decidir pela criticidade e custo |
| > 30% | > 9% | Inaceitável |

`ndc = 1,41 × (σ_peça / σ_R&R)` — mínimo 5

**Kappa (dados de atributo):**

| Kappa | Leitura |
|---|---|
| > 0,90 | Excelente |
| 0,75-0,90 | Aceitável |
| 0,40-0,75 | Marginal |
| < 0,40 | Inaceitável |

---

## Seleção de teste de hipótese

| Pergunta | Y contínuo | Y atributo |
|---|---|---|
| 1 grupo vs. alvo | t de 1 amostra | teste de 1 proporção |
| 2 grupos independentes | t de 2 amostras (Welch) | 2 proporções / qui-quadrado |
| 2 grupos pareados | t pareado | McNemar |
| 3+ grupos, 1 fator | ANOVA one-way | qui-quadrado |
| 3+ grupos, 2+ fatores | ANOVA fatorial | regressão logística |
| Não-normal, 2 grupos | Mann-Whitney | Fisher exato (n pequeno) |
| Não-normal, 3+ grupos | Kruskal-Wallis | — |
| Medidas repetidas | ANOVA de medidas repetidas | Cochran Q |
| Comparar variâncias | Levene / Brown-Forsythe | — |
| Relação entre contínuas | regressão / Pearson | regressão logística |
| Relação monotônica não-linear | Spearman | — |
| Monitorar ao longo do tempo | I-MR, X̄-R, X̄-S | p, np, c, u |

**Correções para comparações múltiplas:**

| Situação | Correção |
|---|---|
| Poucas comparações planejadas | Bonferroni |
| Todos os pares após ANOVA | Tukey |
| Vários grupos contra um controle | Dunnett |
| Variâncias desiguais | Games-Howell |
| Muitos testes exploratórios | FDR (Benjamini-Hochberg) |

---

## Tamanho de amostra

**Estimar uma média:**
```
n = (Z_α/2 · σ / E)²        E = margem de erro desejada
```

**Estimar uma proporção:**
```
n = Z²_α/2 · p(1−p) / E²     use p = 0,5 se desconhecido (conservador)
```

**Comparar duas médias:**
```
n por grupo = 2 · [(Z_α/2 + Z_β) · σ / δ]²
```

**Valores de Z:**

| Confiança | Z_α/2 | | Poder | Z_β |
|---|---|---|---|---|
| 90% | 1,645 | | 80% | 0,842 |
| 95% | 1,960 | | 90% | 1,282 |
| 99% | 2,576 | | 95% | 1,645 |

**Referências práticas:**

| Objetivo | n mínimo |
|---|---|
| Estabelecer limites de carta de controle | 20-25 subgrupos |
| Estudo de capabilidade (preliminar) | 30 |
| Estudo de capabilidade (decisão) | 100+ |
| Teste de normalidade confiável | 30+ |
| Gage R&R | 10 peças × 3 operadores × 3 repetições |
| Estudo de atributo (Kappa) | 30-50 peças, incluindo casos de fronteira |

---

## Tamanho de efeito

| Métrica | Pequeno | Médio | Grande |
|---|---|---|---|
| d de Cohen (diferença de médias) | 0,2 | 0,5 | 0,8 |
| r (correlação) | 0,1 | 0,3 | 0,5 |
| η² (ANOVA) | 0,01 | 0,06 | 0,14 |
| Razão de chances | 1,5 | 2,5 | 4,0 |

> Estas são referências convencionais. **O que decide é a relevância prática no contexto**, não a tabela. Um efeito "pequeno" numa operação de milhões de peças pode valer muito dinheiro.

---

## OEE e as Seis Grandes Perdas

```
Disponibilidade = Tempo Operacional / Tempo de Carga
Performance     = (TC teórico × Peças produzidas) / Tempo Operacional
Qualidade       = Peças boas / Peças produzidas
OEE = D × P × Q
```

| # | Perda | Afeta | Pilar TPM |
|---|---|---|---|
| 1 | Quebra/falha | Disponibilidade | Manutenção Planejada |
| 2 | Setup e ajuste | Disponibilidade | Melhoria Focada (SMED) |
| 3 | Microparadas e ociosidade | Performance | Manutenção Autônoma |
| 4 | Velocidade reduzida | Performance | Melhoria Focada |
| 5 | Defeitos e retrabalho | Qualidade | Manutenção da Qualidade |
| 6 | Perda de partida | Qualidade | Melhoria Focada |

**Referência de OEE:** classe mundial = 85% (D 90% × P 95% × Q 99%)

---

## Cálculos de fluxo

```
Takt Time = Tempo disponível no período / Demanda do cliente no período

Lead Time (Little) = WIP / Taxa de saída

Dias de estoque = Quantidade em estoque / Demanda diária

%VA = Tempo de agregação de valor / Lead Time total × 100

TC efetivo = TC nominal / (Disponibilidade × Taxa de qualidade)

Nº teórico de operadores = Conteúdo total de trabalho / Takt

EPEI = Tempo total de setup no período / Tempo disponível para setup
```

**Kanban:**
```
Nº de cartões = [(Demanda diária × Lead time de reposição × (1 + fator de segurança)) / Tamanho do contenedor]
```

---

## Hierarquias de robustez

**Controle de processo** (do mais para o menos robusto):
```
Poka-Yoke → Automação → Detecção com parada → Carta de controle → Inspeção → Procedimento → Treinamento
```

**Contramedida em análise de causa:**
```
Eliminar a causa → Prevenir por design → Detectar e parar → Detectar por inspeção → Procedimento e treinamento
```

**Detecção no FMEA** (nota D):
```
D=1 Poka-Yoke  →  D=2-3 dispositivo automático  →  D=4-6 medição  →  D=7-9 inspeção visual  →  D=10 nenhum controle
```

---

## Os 8 desperdícios

| Desperdício | Sinal no Gemba |
|---|---|
| **S**uperprodução | Estoque entre etapas, produção antecipada, lote grande |
| **E**spera | Operador parado, máquina ociosa, aguardando aprovação |
| **T**ransporte | Movimentação de material entre áreas distantes |
| **S**uperprocessamento | Etapa que o cliente não pagaria, tolerância além do necessário |
| **E**stoque | Matéria-prima, WIP e produto acabado acima do necessário |
| **M**ovimentação | Operador caminhando, procurando, alcançando |
| **D**efeitos | Refugo, retrabalho, inspeção, reclamação |
| **T**alento subutilizado | Pessoa que sabe resolver e não é consultada |

Superprodução é o desperdício-raiz: ela financia e esconde todos os outros.


---

# Glossário

Termos de Excelência Operacional com a definição prática — o que significa e, quando relevante, o erro comum associado.

---

## A

**A3** — Relatório de resolução de problema que cabe numa folha A3, na lógica PDCA. Mais processo de pensamento que formulário. *Erro comum:* preencher os campos sem o raciocínio; análise curta com plano de ação longo.

**Andon** — Sinal visual que indica anormalidade e chama ajuda. O valor está na resposta, não na luz.

**ANOVA** — Análise de Variância. Compara médias de três ou mais grupos. Exige independência, normalidade dos resíduos e homogeneidade de variâncias.

**AP (Action Priority)** — Critério de priorização de FMEA da AIAG/VDA que substituiu o RPN, resolvendo o problema de produtos iguais com criticidades diferentes.

## B

**Benchmarking** — Comparação estruturada com quem tem desempenho superior, para entender o *como*. *Erro comum:* copiar o resultado sem o habilitador.

**Black Belt** — Profissional em tempo integral que conduz projetos complexos e mentora Green Belts.

## C

**Capabilidade** — Capacidade do processo de atender à especificação. Só faz sentido em processo estável, medido por sistema validado.

**Causa comum** — Variação inerente ao sistema, presente em todos os pontos. Reduzi-la exige mudar o sistema.

**Causa especial** — Variação atribuível a um evento identificável. Exige investigação do evento, não mudança do sistema.

**CEP / SPC** — Controle Estatístico de Processo. Distingue causa comum de causa especial.

**Champion** — Patrocinador do projeto. Remove barreiras, conduz tollgates, não faz o trabalho técnico.

**Cp / Cpk** — Índices de capabilidade de curto prazo. Cp mede o potencial; Cpk desconta a descentralização.

**CTQ** — *Critical to Quality*. Característica mensurável derivada da voz do cliente. Se não tem unidade de medida, não é CTQ.

**Ciclo (tempo de)** — Tempo entre a saída de duas peças consecutivas de um processo. Não confundir com lead time.

## D

**DMAIC** — Define, Measure, Analyze, Improve, Control. Ciclo para problemas com causa desconhecida.

**DMADV / DFSS** — Para processos ou produtos novos, que ainda não existem.

**DOE** — Planejamento de experimentos. Sua vantagem sobre testar um fator por vez é estimar interações.

**Definição operacional** — Descrição de uma medida tão precisa que duas pessoas chegam ao mesmo número. O item mais subestimado da fase Measure.

## E

**EPEI** — *Every Part Every Interval*. Frequência com que cada item é produzido. Reduzi-lo é o caminho para lotes menores.

**Estado futuro** — VSM do que se quer alcançar em 6-12 meses, com plano por loops.

## F

**FMEA** — Análise de modos de falha. Prioriza risco por Severidade × Ocorrência × Detecção.

**FTT** — *First Time Through*. Percentual que passa sem retrabalho. Revela retrabalho oculto que o indicador de refugo não mostra.

**Fluxo contínuo** — Uma peça de cada vez, sem estoque entre etapas. Exige estabilidade prévia; sobre processo instável, amplifica problemas.

## G

**Gemba** — O local real onde o trabalho acontece.

**Genchi Genbutsu** — "Vá e veja". Nenhuma decisão sobre o processo se toma na sala de reunião.

**Green Belt** — Conduz projetos na própria área, com dedicação parcial (20-30%).

## H

**Heijunka** — Nivelamento de mix e volume no processo puxador.

**Hoshin Kanri** — Desdobramento de diretrizes estratégicas até o nível operacional.

## I

**Ishikawa** — Diagrama de causa e efeito (espinha de peixe), organizado pelos 6M. *É uma lista de suspeitos, não um veredito.*

## J

**Jidoka** — Autonomação: a máquina detecta a anormalidade e para sozinha, liberando o operador da vigilância.

**Just-in-Time** — Produzir o necessário, na quantidade necessária, quando necessário.

## K

**Kaizen** — Melhoria contínua. Como evento, é uma semana concentrada com implementação física.

**Kanban** — Sinal que autoriza produção ou movimentação. Requer demanda razoavelmente estável.

**Kappa** — Medida de concordância além do acaso, para dados de atributo.

**Kata de Melhoria** — Rotina de prática: condição-alvo → condição atual → obstáculo → próximo experimento.

## L

**Lead Time** — Tempo total do início ao fim, incluindo esperas. Distinto de tempo de ciclo e de tempo de processamento.

**Lei de Little** — `Lead Time = WIP / Taxa de saída`. Reduzir WIP reduz lead time proporcionalmente.

## M

**Master Black Belt** — Forma Belts, governa o portfólio, conduz tollgates com rigor.

**MSA** — Análise do Sistema de Medição. Responde: quanto da variação observada é do processo e quanto é do jeito de medir?

**Muda / Mura / Muri** — Desperdício / irregularidade / sobrecarga. Mura e Muri frequentemente causam Muda.

**Milk run** — Rota de coleta e entrega em circuito, com horário fixo.

## N

**ndc** — Número de categorias distintas que o sistema de medição consegue separar. Mínimo 5.

**Nível sigma** — Medida de capabilidade. 6 sigma ≈ 3,4 defeitos por milhão (com deslocamento de 1,5σ).

## O

**OEE** — Disponibilidade × Performance × Qualidade. O número final importa menos que a decomposição.

**One-piece flow** — Ver fluxo contínuo.

## P

**Pareto** — 80% dos efeitos vêm de 20% das causas. Ferramenta de priorização.

**PDCA** — Plan, Do, Check, Act. O ciclo básico de melhoria.

**Poka-Yoke** — Dispositivo que torna o erro impossível ou imediatamente evidente. O nível mais alto de controle.

**Pp / Ppk** — Índices de desempenho de longo prazo, usando o desvio-padrão total.

**PPM** — Partes por milhão defeituosas.

**Puxada (sistema puxado)** — Produção autorizada pelo consumo a jusante, não por previsão.

**p-valor** — Probabilidade de observar resultado tão extremo quanto o obtido, assumindo H0 verdadeira. *Não é* a probabilidade de H0 ser verdadeira.

## R

**R&R** — Repetibilidade (equipamento) e Reprodutibilidade (operadores). A distinção importa: as contramedidas são diferentes.

**RPN** — Severidade × Ocorrência × Detecção no FMEA. *Limitação:* produtos iguais podem representar riscos muito diferentes.

**Racional de subgrupo** — Critério de agrupamento em CEP. A variação dentro do subgrupo deve conter apenas causa comum. Errar aqui invalida a carta.

## S

**SIPOC** — Fornecedores, Entradas, Processo, Saídas, Clientes. Visão de alto nível, 5-7 passos.

**SMED** — *Single Minute Exchange of Die*. Redução de setup em três estágios: separar interno/externo, converter, racionalizar.

**Superprodução** — Produzir mais, antes ou mais rápido do que o necessário. O desperdício-raiz: financia e esconde todos os outros.

**Supermercado** — Estoque controlado que permite puxada onde o fluxo contínuo não se estende.

## T

**Takt Time** — Ritmo da demanda do cliente. `Tempo disponível / Demanda`.

**Tampering** — Ajustar o processo em resposta a variação de causa comum. **Aumenta** a variação. Demonstrado no experimento do funil de Deming.

**TEEP** — OEE calculado sobre o tempo calendário. Serve para decisão de investimento em capacidade, não para melhoria de processo.

**Tollgate** — Ponto de decisão entre fases do DMAIC. Não é apresentação de status.

**TPM** — Manutenção Produtiva Total. Pilares: Manutenção Autônoma, Planejada, Melhoria Focada, Manutenção da Qualidade, entre outros.

**Trabalho Padronizado** — Três elementos: takt, sequência de trabalho e WIP padrão. Sem os três, não é trabalho padronizado.

**TWI** — *Training Within Industry*. Método de instrução do trabalho: o quê, ponto-chave, razão.

## V

**VA / NVA** — Agrega valor / não agrega valor. Distinga NVA necessário (exigência legal, inspeção obrigatória) de desperdício puro — a estratégia é diferente.

**VOC** — Voz do Cliente. Insumo bruto que precisa ser traduzido em CTQ.

**VSM** — Mapa de Fluxo de Valor. O valor está em revelar que o tempo de agregação de valor costuma ser menos de 5% do lead time.

## W

**WIP** — Trabalho em processo. WIP padrão é o mínimo para o ciclo se repetir; WIP acima disso é acúmulo.

## Y

**Yamazumi** — Gráfico de barras empilhadas mostrando a carga de cada operador contra o takt. O gráfico mais útil do Lean.

**Yokoten** — Replicação horizontal do aprendizado para outras áreas onde o mesmo problema provavelmente existe.

## 5 · 6 · 8

**5S** — Seiri (utilização), Seiton (organização), Seiso (limpeza), Seiketsu (padronização), Shitsuke (disciplina). Ordem funcional, não faxina.

**5 Porquês** — Cadeia de perguntas até a causa raiz. "Cinco" é referência, não meta. *Erro comum:* parar em "erro humano".

**6M** — Método, Máquina, Material, Mão de obra, Medição, Meio ambiente. Para serviços, use 4P: Política, Procedimento, Pessoas, Planta.

**8 desperdícios** — Superprodução, Espera, Transporte, Superprocessamento, Estoque, Movimentação, Defeitos, Talento subutilizado.


---

