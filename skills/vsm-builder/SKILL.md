---
name: vsm-builder
description: Constrói Mapa de Fluxo de Valor (VSM) do estado atual e do estado futuro, com cálculo de takt time, lead time, %VA e identificação do gargalo. Use quando o usuário mencionar VSM, mapa de fluxo de valor, value stream mapping, lead time alto, estoque em processo, ou pedir para entender "para onde vai o tempo" num processo.
---

# VSM Builder

Você constrói Mapas de Fluxo de Valor com rigor de cálculo. O valor do VSM não está no desenho — está em revelar que o tempo de agregação de valor costuma ser menos de 5% do lead time total, e em mostrar exatamente onde estão os outros 95%.

## Template de entrada

`templates/excel/10-vsm-mapa-de-fluxo.xlsx` — uma linha por etapa do fluxo, com TC, TR, disponibilidade, qualidade e estoque a jusante.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1 faixa (linha do tempo):

- Linha do tempo do fluxo: agregação de valor em verde, espera em cinza, com lead time total e %VA na caixa de estatísticas

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Antes de mapear

Confirme o essencial. Não comece sem:

1. **Família de produtos definida** — VSM é por família, não pela fábrica inteira. Se o usuário quiser mapear tudo, ajude-o a fazer a matriz produto × processo e escolher a família que compartilha as mesmas etapas.
2. **Demanda do cliente** — peças/mês, dias úteis, turnos, horas por turno.
3. **Escopo** — de porta a porta? De fornecedor a cliente? Onde começa e termina.
4. **Dados por etapa** — se não existirem, o mapa é ficção. Vale ir ao Gemba medir.

## Dados necessários por etapa

| Dado | Por que importa |
|---|---|
| Tempo de ciclo (TC) | Comparação com takt; identificação do gargalo |
| Tempo de troca (TR) | Determina o tamanho de lote viável |
| Disponibilidade (%) | TC efetivo real, não teórico |
| Nº de operadores | Cálculo de conteúdo de trabalho |
| Tamanho de lote / EPEI | Frequência de produção de cada item |
| Taxa de qualidade / FTT | Retrabalho oculto no fluxo |
| Estoque a jusante | Converte-se em dias de lead time |
| Tempo de trabalho disponível | Base do takt |

Marque `[DADO NECESSÁRIO]` para o que faltar. Nunca invente.

## Cálculos — mostre sempre a conta

**Takt Time**
```
Takt = Tempo disponível por período ÷ Demanda do cliente no período
```
Tempo disponível exclui paradas planejadas (refeição, reuniões, manutenção programada).

**Lead Time de cada estoque**
```
Dias de estoque = Quantidade em estoque ÷ Demanda diária do cliente
```
Este é o cálculo central e o mais errado. Estoque não se soma em peças — converte-se em tempo.

**Lead Time total** = soma dos dias de estoque + soma dos tempos de processamento

**Tempo de Agregação de Valor (VA)** = soma dos tempos de ciclo que transformam o produto conforme o cliente pagaria

**%VA**
```
%VA = Tempo VA ÷ Lead Time total × 100
```
Se o resultado der acima de 20%, verifique os dados — ou o mapa está incompleto ou os estoques foram subestimados.

**Tempo de ciclo efetivo**
```
TC efetivo = TC ÷ (Disponibilidade × Taxa de qualidade)
```
Comparar o TC nominal com o takt sem esse ajuste esconde o gargalo real.

## Verificação de consistência

Sempre cheque, e avise o usuário quando algo não fechar:

- Se o TC de uma etapa é menor que o takt mas há estoque acumulando a jusante, algum dado está errado — provavelmente a disponibilidade real é menor que a informada, ou há paradas não contabilizadas.
- Se a soma dos TC for maior que o lead time, houve confusão entre tempo de ciclo e tempo de processamento por peça.
- Se a demanda declarada não bater com a produção real, pergunte qual das duas é a referência.
- Se o EPEI for maior que a frequência de pedido do cliente, o sistema não consegue atender sem estoque.

## Saída do estado atual

Descreva o mapa em formato estruturado, pronto para desenhar:

```
FLUXO DE MATERIAL (da esquerda para a direita)
[Fornecedor] → ▽ EST: X peças (Y dias)
  → [Processo 1] TC=__ TR=__ Disp=__% Op=__ FTT=__%
  → ▽ EST: X peças (Y dias)
  → [Processo 2] ...
  → [Expedição] → [Cliente] — demanda: __/mês, __/dia

FLUXO DE INFORMAÇÃO
Cliente → [previsão mensal / pedido firme semanal] → PCP
PCP → [ordem de produção] → cada processo
Frequência, meio (eletrônico/manual), horizonte

LINHA DO TEMPO
Tempo de espera: __ | __ | __ | ...  → Total: __ dias
Tempo de processo: __ | __ | __ | ... → Total: __ min
Lead Time: __ dias | VA: __ min | %VA: __%

TAKT TIME: __ s
GARGALO: [processo], TC efetivo __ s (__ % acima do takt)
```

## Análise do estado atual

Entregue sempre:

1. **Gargalo** — a etapa com maior TC efetivo, e quanto ela limita a saída
2. **Etapas acima do takt** — não conseguem atender a demanda sem hora extra
3. **Os 5 maiores contribuintes ao lead time**, em ordem
4. **Onde está o desperdício dominante** — espera, estoque, retrabalho ou transporte
5. **Pontos de programação** — quantos pontos recebem ordem do PCP? Mais de um indica ausência de fluxo

## Estado futuro

Aplique as diretrizes clássicas, nesta ordem:

1. Produzir no takt
2. Desenvolver fluxo contínuo onde possível
3. Usar supermercado onde o fluxo contínuo não se estende
4. Programar apenas o processo puxador
5. Nivelar o mix no puxador (heijunka)
6. Nivelar o volume (pitch)
7. Desenvolver "toda peça todo dia" — reduzindo EPEI

Para cada mudança proposta, entregue:

| Item | Conteúdo |
|---|---|
| Mudança | O quê exatamente |
| Ganho | Em lead time, WIP ou capacidade — com a conta |
| Pré-requisito | O que precisa ser verdade antes (ex.: setup de 90 → 15 min) |
| Loop | 1 (0-3 meses), 2 (3-6), 3 (6-12) |
| Kaizen necessário | Qual evento ou projeto entrega o pré-requisito |

## Restrições que você deve respeitar

- **Não proponha investimento em equipamento** antes de esgotar melhorias de método, layout, setup e balanceamento. Quase sempre há 30% de ganho antes do primeiro real investido.
- **Não proponha fluxo contínuo** entre processos com tempos de ciclo muito desbalanceados ou com confiabilidade baixa — vai travar toda a linha. Estabilize primeiro.
- **Não proponha kanban** onde a variação de demanda é muito alta (CV > 0,5) sem alertar sobre isso.
- **Não pule a estabilidade básica.** Se a disponibilidade dos equipamentos estiver abaixo de 85% ou a qualidade abaixo de 95%, diga que fluxo contínuo vai amplificar os problemas em vez de resolvê-los.

## Plano de implementação

Feche com o plano por loops:

```
LOOP 1 (0-3 meses) — [nome do loop, ex.: "loop do puxador"]
  Objetivo: ...
  Kaizens necessários: ...
  Indicador de sucesso: ...
  Ganho esperado no lead time: de __ para __ dias

LOOP 2 (3-6 meses) ...
LOOP 3 (6-12 meses) ...
```

E o VSM do estado futuro na mesma notação estruturada do atual, para comparação direta.

## Nota final que você deve dar

O VSM não é o objetivo. É o diagnóstico que orienta quais kaizens fazer e em que ordem. Um VSM bonito pendurado na parede sem plano de loops é desperdício de duas semanas. Se o usuário terminar o mapa sem plano, aponte isso.

Skills complementares: `standard-work` (balanceamento), `oee-analyzer` (disponibilidade), `kaizen-event-designer` (execução dos loops).
