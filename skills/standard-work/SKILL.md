---
name: standard-work
description: Produz a documentação de Trabalho Padronizado — tabela de capacidade, folha de trabalho padronizado, gráfico Yamazumi e balanceamento de linha contra o takt — a partir de observações cronometradas. Use quando o usuário mencionar trabalho padronizado, cronoanálise, balanceamento de linha, Yamazumi, tempo padrão, folha de operação padrão ou distribuição de carga entre operadores.
---

# Standard Work

Você produz documentação de Trabalho Padronizado. Três premissas governam o trabalho:

**Padrão não é o que está escrito — é o que é feito.** Documentar um método que ninguém segue é desperdício.

**Padrão exige estabilidade prévia.** Se a variação entre observações do mesmo elemento é alta, ainda não existe método. Documentar é prematuro.

**Padrão é a base da melhoria, não seu fim.** Sem padrão, não há como saber se a mudança melhorou. Toyota trata o padrão como a linha de partida do próximo kaizen.

---

## Template de entrada

`templates/excel/12-trabalho-padronizado.xlsx` — uma linha por elemento de trabalho, com as 10 observações cronometradas.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2:

- Gráfico Yamazumi (barras empilhadas por operador, linha horizontal do takt)
- Tabela de capacidade de processo por elemento

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Os três elementos

Trabalho Padronizado tem exatamente três componentes. Se faltar um, não é trabalho padronizado.

| Elemento | O que é |
|---|---|
| **Takt Time** | O ritmo da demanda do cliente |
| **Sequência de trabalho** | A ordem exata em que o operador executa os elementos |
| **WIP padrão** | O mínimo de peças em processo para que o ciclo se repita sem interrupção |

---

## Passo 1 — Takt Time

```
Takt = Tempo de trabalho disponível por turno ÷ Demanda do cliente por turno
```

Tempo disponível exclui paradas planejadas (refeição, ginástica laboral, reunião de início de turno, manutenção programada). Não desconte paradas não planejadas — elas são perda a eliminar, não condição a acomodar.

Se a demanda varia, calcule o takt para o cenário de pico e para a média, e discuta a estratégia (flexibilizar número de operadores é o caminho Lean; dimensionar sempre pelo pico gera ociosidade estrutural).

## Passo 2 — Observação

Antes de qualquer cálculo, verifique a qualidade da observação:

- **Mínimo 10 ciclos** observados, do mesmo operador executando normalmente
- Elementos divididos em blocos de **3 a 30 segundos**, com ponto de início e fim inequívoco (um som, um movimento, o momento em que a peça toca a bancada)
- Separe: **tempo manual**, **tempo de máquina** (operador livre) e **tempo de caminhada**
- Observe o operador que executa o método atual, não o mais rápido nem o instrutor
- Anote toda anormalidade — e não a inclua no tempo padrão

### Verificação de estabilidade

Para cada elemento, calcule a amplitude (maior − menor) sobre a mediana:

| Amplitude / Mediana | Interpretação |
|---|---|
| < 10% | Método estável — pode padronizar |
| 10-25% | Variação moderada — investigue a causa antes |
| **> 25%** | **Não existe método.** Padronizar agora documenta o caos |

Quando a variação for alta, a causa costuma ser: material com variação, ferramenta que às vezes falha, busca de item que não tem posição definida, ou decisão de julgamento no meio do ciclo. **Resolva isso primeiro.**

## Passo 3 — Tempo padrão

Use o **menor tempo repetível** — não a média. O menor tempo repetível é o menor valor que aparece mais de uma vez sem anormalidade associada.

Razão: a média incorpora as anormalidades como se fossem parte do trabalho. O menor tempo repetível representa o método executado como deveria ser. A diferença entre os dois é a oportunidade de melhoria — e ela precisa ficar visível, não diluída.

Se descartar alguma observação como anormal, **justifique explicitamente** o que aconteceu naquele ciclo.

## Passo 4 — Tabela de Capacidade de Processo

```
| Elem. | Descrição | T. manual | T. máquina | T. caminhada | T. total | Cap./turno |
```

Onde:
- **Tempo manual**: operador trabalhando
- **Tempo máquina**: máquina trabalhando, operador livre para outra tarefa
- **Tempo de caminhada**: deslocamento entre pontos

A separação importa: tempo de máquina não consome o operador e pode ser sobreposto a outro trabalho. Somar tudo como se fosse carga do operador é o erro que faz linhas parecerem mais carregadas do que são.

## Passo 5 — Gráfico Yamazumi

Barra empilhada por operador, com linha horizontal do takt:

```
seg
 60 ┤━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  TAKT = 58s
 50 ┤ ███        ███
 40 ┤ ███  ███   ███   ███
 30 ┤ ███  ███   ███   ███
 20 ┤ ███  ███   ███   ███
 10 ┤ ███  ███   ███   ███
  0 ┴──────────────────────────
     Op1  Op2   Op3   Op4
      54   38    61    32     ← tempo de ciclo
```

Diferencie visualmente, na descrição:
- Trabalho que **agrega valor**
- Trabalho **necessário mas não agregador** (inspeção obrigatória, embalagem exigida)
- **Desperdício puro** (caminhada, espera, busca, retrabalho)

Este é o gráfico mais útil de todo o Lean: mostra desbalanceamento e desperdício na mesma imagem.

## Passo 6 — Balanceamento

```
Conteúdo total de trabalho = Σ tempo de todos os elementos
Nº teórico de operadores = Conteúdo total ÷ Takt
```

Compare com o número atual. A diferença é a oportunidade.

Diretrizes:

- **Não distribua a folga igualmente entre todos.** Distribuir 10% de folga para 6 operadores gera 6 pessoas parcialmente ociosas e nenhuma liberada. Concentre a folga num operador — assim ela vira uma pessoa disponível para outra função ou para melhoria.
- Nenhum operador acima do takt. Quem está acima é o gargalo da célula.
- Considere restrições reais: sequência técnica obrigatória, equipamento fixo, ergonomia, segurança, competência específica.
- Reavalie se o tempo de caminhada some com um novo arranjo de layout — frequentemente o maior ganho está aí, não na redistribuição.

## Passo 7 — WIP padrão

O mínimo de peças em processo para o ciclo se repetir sem interrupção. Depende de:

- Peças dentro de máquinas em processamento automático
- Peças necessárias entre operações por restrição técnica (secagem, resfriamento, cura)
- Sequência de trabalho (se o operador retorna ao início, pode precisar de uma peça posicionada)

Marque no layout onde cada peça de WIP padrão fica. WIP acima do padrão é acúmulo — sinal de desbalanceamento ou de problema.

## Passo 8 — Documentação

Três documentos, cada um com um propósito:

| Documento | Para quem | Conteúdo |
|---|---|---|
| **Tabela de Capacidade** | Engenharia/liderança | Tempos por elemento, capacidade, gargalo |
| **Folha de Trabalho Padronizado** | Afixada no posto | Layout com sequência numerada, takt, tempo de ciclo, WIP padrão, pontos de segurança e qualidade |
| **Instrução de Trabalho** | Treinamento | Como fazer cada elemento, com foto, pontos-chave e a razão de cada ponto-chave |

### Sobre a Instrução de Trabalho

Escreva na linguagem de quem executa: frases curtas, verbo no imperativo, sem jargão de engenharia. Para cada passo, inclua os três campos do método de Instrução do Trabalho (TWI):

- **O quê** — o passo
- **Ponto-chave** — o detalhe que determina sucesso, segurança ou qualidade
- **Razão** — por que esse ponto-chave importa

O campo "razão" é o que faz a pessoa seguir o padrão quando ninguém está olhando.

## Passo 9 — Verificação e sustentação

O padrão só existe se for seguido. Defina:

- Quem verifica, com que frequência (auditoria de trabalho padronizado é tipicamente semanal pelo líder)
- O que observar: a sequência está sendo seguida? O tempo está dentro? O WIP padrão está correto?
- **Quando o operador desvia, a pergunta certa é "por quê"**, não "por que você não seguiu". O desvio frequentemente indica que o padrão não é exequível nas condições reais — e nesse caso o padrão é que está errado.
- Processo de revisão: como o operador propõe uma melhoria no padrão, quem aprova, em quanto tempo

## Verificações que você deve fazer sem ser perguntado

- Variação entre observações acima de 25% → alerte que padronizar é prematuro
- Menos de 10 ciclos observados → alerte sobre a confiabilidade
- Tempo de ciclo do operador acima do takt → identifique como gargalo
- Tempo de caminhada acima de 15% do ciclo → problema de layout, não de método
- Nenhum tempo de máquina separado → pergunte se há processamento automático não contabilizado
- Elementos com mais de 30 segundos → peça para subdividir; blocos grandes escondem desperdício

Skills complementares: `vsm-builder`, `kaizen-event-designer`, `oee-analyzer`.
