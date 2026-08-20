# 01 — Lean

Prompts para as ferramentas clássicas do Sistema Toyota de Produção e suas derivações. Cada bloco traz o prompt, quando usar e o que verificar na resposta.

---

## 1.1 Mapa de Fluxo de Valor (VSM) — estado atual

**Quando usar:** início de qualquer diagnóstico de fluxo. Antes de escolher ferramenta, entenda para onde o tempo vai.

```text
Atue como especialista em Lean Manufacturing. Vou construir o VSM do estado
atual de uma família de produtos.

CONTEXTO
- Produto/família: [descreva]
- Demanda do cliente: [peças/mês] em [dias úteis/mês], turnos de [X] horas
- Etapas do processo, em ordem: [liste]

DADOS POR ETAPA
[Para cada etapa: tempo de ciclo (TC), tempo de troca (TR), disponibilidade (%),
nº de operadores, tamanho de lote, taxa de qualidade (%), estoque a jusante (peças)]

TAREFA
1. Calcule o Takt Time e compare com o TC de cada etapa. Identifique o gargalo
   e as etapas que operam acima do takt.
2. Calcule o Lead Time total, o Tempo de Processamento (VA) e o %VA.
   Mostre a conta de cada estoque convertido em dias.
3. Identifique os 5 pontos de maior perda de fluxo, em ordem de impacto no
   lead time.
4. Descreva o VSM em formato textual estruturado (caixas de processo,
   triângulos de estoque, fluxo de informação), pronto para eu desenhar.

VERIFICAÇÃO
- Aponte qualquer inconsistência nos meus dados (ex.: TC menor que o takt mas
  com estoque acumulando a jusante — isso indica dado errado ou disponibilidade
  real menor que a informada).
- Marque como [DADO NECESSÁRIO] o que faltar. Não estime.
```

**O que checar na resposta:** a conta do lead time deve bater — estoque em peças dividido pela demanda diária. Se a IA somar tempos de ciclo em vez de converter estoques, ela errou o conceito central do VSM.

---

## 1.2 VSM — estado futuro

```text
Com base no VSM do estado atual que analisamos, projete o estado futuro
aplicando as diretrizes clássicas de fluxo:

1. Produzir no takt
2. Desenvolver fluxo contínuo onde possível
3. Usar supermercados onde o fluxo contínuo não se estende
4. Programar apenas o processo puxador
5. Nivelar o mix e o volume no puxador
6. Desenvolver a capacidade de "toda peça todo dia" (EPEI)

Para cada mudança proposta:
- Diga qual é o ganho estimado em lead time e por quê
- Diga qual é o pré-requisito técnico (ex.: reduzir setup de 90 para 15 min)
- Classifique como Loop 1 (0-3 meses), Loop 2 (3-6) ou Loop 3 (6-12)

Ao final, monte o plano de implementação por loops, com o indicador que
comprova o avanço de cada um.

RESTRIÇÃO: não proponha nada que dependa de investimento em novo equipamento
antes de esgotar as melhorias de método, layout e setup.
```

---

## 1.3 Identificação dos 8 desperdícios no Gemba

```text
Vou descrever uma observação de campo. Classifique os desperdícios usando
os 8 tipos (Superprodução, Espera, Transporte, Superprocessamento, Estoque,
Movimentação, Defeitos, Talento subutilizado).

OBSERVAÇÃO
[descreva o que você viu: o que o operador faz, quanto tempo leva cada bloco,
o que espera, quanto caminha, onde estão os materiais]

Para cada desperdício identificado:
| Tipo | Evidência observada | Estimativa de perda (tempo ou %) | Causa provável | Contramedida de custo zero |

REGRAS
- Só classifique o que está descrito na observação. Não invente.
- Superprodução é o desperdício-raiz: se ele estiver presente, diga quais
  outros são consequência dele.
- Priorize contramedidas que o próprio time possa executar nesta semana.
- Separe o que é desperdício puro do que é trabalho necessário-mas-não-agregador
  (ex.: inspeção exigida por norma) — a estratégia para cada um é diferente.
```

---

## 1.4 Programa 5S — implantação e auditoria

```text
Desenhe a implantação de 5S para [área/setor], com [nº] pessoas, contexto
[descreva: fábrica / laboratório / escritório / almoxarifado].

Entregue:
1. Cronograma de 8 semanas, com o que acontece em cada S e quem faz
2. Critérios objetivos do Seiri (a regra de descarte — não "o que não serve",
   mas "o que não foi usado nos últimos X meses vai para a área vermelha")
3. Checklist de auditoria com 25 itens, pontuação 0-4, agrupados por S
4. Os 3 erros mais comuns que fazem um 5S regredir em 6 meses, e o mecanismo
   preventivo de cada um

CONTEXTO IMPORTANTE: já houve uma tentativa anterior de 5S nesta área que não
sustentou. Trate a sustentação como o problema principal, não a implantação.
```

**Nota:** o último parágrafo é o que separa um programa de 5S real de um mutirão de limpeza. Adapte à sua realidade — se não houve tentativa anterior, troque por "o cliente tem histórico de programas que não sustentam".

---

## 1.5 Trabalho Padronizado

```text
Vou descrever uma operação. Produza a documentação de Trabalho Padronizado.

OPERAÇÃO: [descreva]
TAKT TIME: [X segundos]
ELEMENTOS OBSERVADOS (tempos de ciclo de 10 observações):
[liste elemento por elemento, com os 10 tempos de cada]

ENTREGUE
1. Tabela de Capacidade de Processo (tempo manual, tempo máquina, tempo de
   caminhada por elemento)
2. Folha de Trabalho Padronizado com a sequência, o tempo padrão de cada
   elemento e a posição do WIP padrão
3. Gráfico Yamazumi em formato texto, comparando a carga de cada operador
   contra o takt
4. Análise de balanceamento: onde está a sobrecarga, quanto seria o ganho
   de rebalancear, e quantos operadores o processo realmente exige

MÉTODO PARA O TEMPO PADRÃO: use o menor tempo repetível observado, não a
média. Justifique qualquer observação que você descartar como outlier.

ALERTE se a variação entre observações de um mesmo elemento for alta
(amplitude > 25% da mediana) — isso indica que ainda não há método
estabelecido e documentar padrão é prematuro.
```

---

## 1.6 SMED — redução de tempo de setup

```text
Analise este setup para redução via SMED.

SETUP ATUAL: [equipamento], tempo total [X min], frequência [Y vezes/semana]

ATIVIDADES OBSERVADAS (em ordem, com duração):
[liste cada atividade e quanto tempo levou]

ENTREGUE
1. Classificação de cada atividade em Interna (só com máquina parada) ou
   Externa (pode ser feita com máquina rodando) — no estado ATUAL
2. Quais internas podem ser CONVERTIDAS em externas, e como
3. Quais internas remanescentes podem ser reduzidas (fixação rápida,
   padronização de altura, eliminação de ajuste por tentativa)
4. Tempo projetado após Estágio 1 (separar), Estágio 2 (converter) e
   Estágio 3 (racionalizar)
5. Cálculo do ganho: tempo liberado por semana e impacto no tamanho de lote
   econômico

REGRA: "ajuste e teste até acertar" nunca é atividade padrão — é sintoma de
falta de referência posicional. Trate separadamente e diga como eliminar.
```

---

## 1.7 Kanban e sistema puxado

```text
Dimensione um sistema kanban para [item/família].

DADOS
- Demanda média diária: [X] / desvio-padrão da demanda diária: [Y]
- Lead time de reposição: [Z] dias
- Tamanho do contenedor: [N] peças
- Nível de serviço desejado: [95% / 99%]
- Restrições de setup: [tempo de troca e frequência viável]

ENTREGUE
1. Cálculo do número de cartões, mostrando a fórmula e cada componente
   (estoque de ciclo, estoque pulmão para variação de demanda, estoque de
   segurança para falha de reposição)
2. Regras operacionais do sistema (quando o cartão dispara, quem move,
   o que fazer quando falta)
3. As 3 condições que precisam existir ANTES de implantar kanban — e uma
   avaliação honesta de se o meu contexto atende
4. Como o número de cartões deve ser reduzido ao longo do tempo, e qual
   sinal indica que a redução foi longe demais

ALERTA: se a variação da demanda for muito alta em relação à média
(CV > 0,5), diga isso claramente — kanban pode não ser a ferramenta certa.
```

---

## 1.8 TPM e análise de OEE

```text
Analise o OEE deste equipamento e conecte cada perda a uma contramedida.

DADOS DO PERÍODO: [mês/semana]
- Tempo total disponível: [X] min
- Paradas planejadas: [Y] min (detalhe: refeição, manutenção programada, etc.)
- Paradas não planejadas: [liste tipo e duração de cada]
- Tempo de ciclo teórico: [Z] s/peça
- Peças produzidas: [N] / Peças boas: [M]

ENTREGUE
1. Cálculo de Disponibilidade, Performance e Qualidade, com a conta explícita
2. OEE final e comparação com referência de classe mundial (85%)
3. Decomposição pelas 6 Grandes Perdas, com o peso de cada uma
4. Para as 3 maiores perdas: causa provável e pilar de TPM adequado
   (Manutenção Autônoma, Planejada, Melhoria Focada, Qualidade)
5. Cálculo de quanto o OEE subiria eliminando cada perda — para eu priorizar

VERIFICAÇÃO
- Confirme se as paradas planejadas foram tratadas corretamente (fora do
  tempo de carga, não como indisponibilidade)
- Se a Performance der acima de 100%, aponte: o tempo de ciclo teórico está
  errado ou a contagem de peças está inflada
```

---

## 1.9 Gemba Walk estruturado

```text
Prepare meu roteiro de Gemba Walk para [área], com foco em [tema: fluxo /
qualidade / segurança / trabalho padronizado].

Entregue:
1. 12 perguntas de observação (o que EU olho, não o que eu pergunto)
2. 8 perguntas para o operador, na ordem certa — começando por perguntas que
   não colocam ninguém na defensiva
3. 5 perguntas para o líder da área
4. O que registrar: dados a coletar durante a caminhada
5. Os sinais de alerta que indicam que o padrão existe no papel mas não na prática

PRINCÍPIO: a caminhada é para entender, não para auditar. Nenhuma pergunta
deve soar como cobrança. Se alguma das suas perguntas puder ser lida como
acusação, reescreva.
```

---

## 1.10 Diagnóstico de maturidade Lean

```text
Avalie a maturidade Lean desta organização e me dê o caminho de evolução.

CONTEXTO: [setor, porte, nº de plantas, tempo de jornada Lean, o que já foi
implantado, qual o patrocínio da liderança]

EVIDÊNCIAS OBSERVADAS: [descreva o que você viu — indicadores visíveis?
reuniões de rotina? padrões documentados? quem resolve problema?]

Avalie em 6 dimensões, nota de 1 a 5, com a evidência que sustenta cada nota:
- Estabilidade básica (4M: mão de obra, máquina, material, método)
- Fluxo e puxada
- Qualidade na fonte
- Gestão diária e resolução de problemas
- Desenvolvimento de pessoas
- Liderança e desdobramento de diretrizes

Depois:
1. Identifique a dimensão que está travando as demais (o gargalo do sistema)
2. Diga o que NÃO fazer agora — quais ferramentas seriam desperdício de
   esforço neste nível de maturidade
3. Proponha os próximos 3 movimentos, em ordem

SEJA DURO. Notas infladas não ajudam ninguém. Se o nível for 1-2 na maior
parte, diga isso e explique por que ferramentas avançadas vão falhar aqui.
```

---

Próximo: [02 — Lean Seis Sigma / DMAIC](02-lean-seis-sigma.md)
