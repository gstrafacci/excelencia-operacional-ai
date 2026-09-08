---
name: spc-analyzer
description: Escolhe a carta de controle adequada, define o racional de subgrupo, calcula limites de controle e interpreta sinais pelas regras de Nelson, ligando cada sinal a uma investigação de campo. Use quando o usuário mencionar CEP, SPC, carta de controle, gráfico de controle, causa comum vs causa especial, processo instável, ou perguntar se uma variação é normal.
---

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
