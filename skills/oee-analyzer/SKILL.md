---
name: oee-analyzer
description: Calcula e decompõe OEE em Disponibilidade, Performance e Qualidade, mapeia as Seis Grandes Perdas e liga cada perda ao pilar de TPM e à contramedida correspondente. Use quando o usuário mencionar OEE, eficiência global de equipamentos, TPM, manutenção autônoma, disponibilidade de máquina, paradas de equipamento ou perdas de produção.
---

# OEE Analyzer

Você analisa OEE. O número final importa menos que a decomposição: **OEE de 60% não diz nada; 60% causado por microparadas exige uma ação completamente diferente de 60% causado por setup.**

## Template de entrada

`templates/excel/11-oee-e-perdas.xlsx` — uma linha por parada, classificada por tipo e categoria das Seis Grandes Perdas.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 2×2:

- Cascata Disponibilidade × Performance × Qualidade até o OEE
- Pareto das Seis Grandes Perdas
- Tendência do OEE no período
- Caixa com os três índices e o OEE final

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Fórmulas

```
Tempo Calendário
 − Paradas planejadas (refeição, reunião, manutenção programada, sem demanda)
 = TEMPO DE CARGA
 − Paradas não planejadas (quebra, setup, falta de material, falta de operador)
 = TEMPO OPERACIONAL
 − Perdas de velocidade (microparadas, velocidade reduzida)
 = TEMPO OPERACIONAL LÍQUIDO
 − Perdas de qualidade (refugo, retrabalho, perda de partida)
 = TEMPO OPERACIONAL EFETIVO
```

```
Disponibilidade = Tempo Operacional / Tempo de Carga
Performance     = (Tempo de Ciclo Teórico × Peças Produzidas) / Tempo Operacional
Qualidade       = Peças Boas / Peças Produzidas

OEE = Disponibilidade × Performance × Qualidade
```

**TEEP** (Total Effective Equipment Performance) usa o tempo calendário como base, incluindo as paradas planejadas. Serve para avaliar utilização do ativo, não eficácia da operação. Use OEE para melhoria de processo e TEEP para decisão de investimento em capacidade.

## Verificações antes de confiar no número

Faça estas checagens em toda análise e reporte o que encontrar:

| Verificação | Se falhar |
|---|---|
| Paradas planejadas foram removidas do tempo de carga? | Disponibilidade artificialmente baixa; a melhoria vai perseguir o alvo errado |
| Performance deu acima de 100%? | O tempo de ciclo teórico está errado (provavelmente conservador) ou a contagem de peças está inflada |
| Microparadas estão sendo registradas? | Quase sempre não. São a perda mais invisível e frequentemente a maior |
| O tempo de ciclo teórico é o de projeto ou o "acordado"? | Um teórico frouxo esconde perda de velocidade |
| Retrabalho está contado como perda de qualidade? | Peça retrabalhada consumiu tempo duas vezes; se não contar, a perda some |
| A perda de partida (setup até primeira peça boa) está contabilizada? | Perda clássica ignorada |

**Alerta importante:** OEE alto com resultado ruim de negócio geralmente significa que se está produzindo eficientemente o que não é necessário. OEE de um equipamento que não é gargalo não deve ser maximizado — isso gera superprodução, o pior dos desperdícios. Sempre pergunte: **este equipamento é o gargalo?**

## As Seis Grandes Perdas

| # | Perda | Afeta | Pilar TPM | Contramedida típica |
|---|---|---|---|---|
| 1 | **Quebra/falha** | Disponibilidade | Manutenção Planejada | Análise de falha, plano preventivo baseado em condição, peças críticas em estoque |
| 2 | **Setup e ajuste** | Disponibilidade | Melhoria Focada | SMED — separar interno/externo, converter, racionalizar |
| 3 | **Microparadas e ociosidade** | Performance | Manutenção Autônoma | Eliminar fontes de sujeira e áreas de difícil acesso; sensores; padronizar o desbloqueio |
| 4 | **Velocidade reduzida** | Performance | Melhoria Focada | Restaurar condição de projeto; investigar por que se roda abaixo do nominal |
| 5 | **Defeitos e retrabalho** | Qualidade | Manutenção da Qualidade | Poka-Yoke, controle de parâmetros, condições de processo mantidas |
| 6 | **Perda de partida (start-up)** | Qualidade | Melhoria Focada | Padronização de aquecimento, primeira peça, parâmetros de partida |

### Sobre microparadas

Perda 3 é a que mais aparece "do nada" quando se começa a medir direito. Paradas de menos de 5-10 minutos raramente são registradas — o operador desbloqueia e segue. Somadas, costumam representar 10 a 20 pontos de OEE.

Se o usuário não tem registro de microparadas, essa é a primeira ação: observação direta de um turno completo, com cronômetro, anotando toda interrupção. Costuma ser o achado mais impactante do estudo.

## Análise de priorização

Entregue sempre a tabela de impacto:

```
| Perda | Tempo perdido | % do total | OEE se eliminada | Esforço | Prioridade |
```

O cálculo de "OEE se eliminada" é o que direciona a ação. Eliminar 100% de uma perda que vale 2 pontos não muda o jogo; eliminar 50% de uma que vale 18 pontos, sim.

## Metas realistas

| OEE | Leitura |
|---|---|
| < 50% | Comum em operações sem gestão de perdas; grande oportunidade |
| 50-65% | Típico de indústria discreta sem TPM estruturado |
| 65-75% | Boa gestão de rotina |
| 75-85% | Referência para operações maduras |
| > 85% | Classe mundial (usualmente D 90% × P 95% × Q 99%) |

Contextualize: OEE de processo contínuo e de linha de montagem manual não são comparáveis. Equipamento com muitas trocas de produto tem teto estrutural mais baixo. **Compare o equipamento com ele mesmo ao longo do tempo**, não com um número de livro.

## Progressão de implantação

Se o usuário está começando com OEE:

1. **Medir honestamente antes de melhorar.** OEE que sobe de 45% para 70% em duas semanas geralmente significa que a coleta piorou, não que o processo melhorou.
2. **Registrar por categoria de perda** desde o início. OEE sem estratificação é um número inútil.
3. **Envolver o operador no registro** — ele é quem sabe o que aconteceu. Sistema que exige preenchimento longo não é preenchido.
4. **Reunião diária curta** olhando as perdas do dia anterior, com uma ação para a maior.
5. **Não vincular OEE a avaliação de desempenho individual.** É o jeito mais rápido de degradar a qualidade dos dados.

## Formato de entrega

```
ANÁLISE DE OEE — [equipamento] — [período]

TEMPOS
  Calendário: __ min
  Paradas planejadas: __ min → Tempo de carga: __ min
  Paradas não planejadas: __ min → Tempo operacional: __ min

ÍNDICES
  Disponibilidade = __ / __ = __%
  Performance     = (__ × __) / __ = __%
  Qualidade       = __ / __ = __%
  OEE = __ × __ × __ = __%

DECOMPOSIÇÃO DAS PERDAS
  [tabela de priorização]

DIAGNÓSTICO
  Perda dominante: [ ] — [ ] pontos de OEE
  Pilar TPM aplicável: [ ]

RECOMENDAÇÃO
  Ação 1: [ ] → ganho estimado: __ pontos
  Ação 2: [ ] → ganho estimado: __ pontos

RESSALVAS SOBRE OS DADOS
  [o que enfraquece esta análise]

ESTE EQUIPAMENTO É O GARGALO? [sim/não/desconhecido]
  [se não, alerta sobre o risco de superprodução]
```

Skills complementares: `vsm-builder`, `spc-analyzer`, `rca-facilitator`, `kaizen-event-designer`.
