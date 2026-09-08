---
name: doe-planner
description: Planeja e analisa experimentos — fatorial completo, fracionado, Plackett-Burman, superfície de resposta e split-plot — com resolução, aliasing, aleatorização, blocagem e cálculo de poder. Use quando o usuário mencionar DOE, planejamento de experimentos, delineamento experimental, fatorial, superfície de resposta, otimização de parâmetros, ou quiser testar vários fatores ao mesmo tempo.
---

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
