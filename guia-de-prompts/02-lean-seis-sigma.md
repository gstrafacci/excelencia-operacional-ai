# 02 — Lean Seis Sigma / DMAIC

Prompts organizados pelas cinco fases. Cada fase termina com um tollgate — as perguntas que um Master Black Belt faria antes de liberar a passagem.

---

# DEFINE

## 2.1 Project Charter

```text
Ajude-me a escrever o Project Charter deste projeto Lean Seis Sigma.

SITUAÇÃO: [descreva o problema como o cliente o descreveu]
DADOS QUE TENHO: [indicador atual, período, fonte]
PATROCINADOR: [cargo] | EQUIPE: [perfis disponíveis] | PRAZO: [meses]

Produza cada campo do Charter e critique o meu insumo enquanto faz:

1. DECLARAÇÃO DO PROBLEMA
   Regra: o quê, onde, quando, quanto — sem causa e sem solução embutida.
   Se a minha descrição contiver causa presumida ou solução, aponte e reescreva.

2. DECLARAÇÃO DO OBJETIVO
   Formato: verbo + métrica + de X para Y + até quando.
   Se a meta não tiver base (histórico, benchmark, capacidade teórica),
   diga que é arbitrária e sugira como fundamentá-la.

3. BUSINESS CASE
   Ganho financeiro estimado, com a conta explícita e as premissas separadas.
   Diferencie hard savings de cost avoidance.

4. ESCOPO
   Dentro / Fora. Seja explícito no "fora" — é onde os projetos derrapam.

5. MÉTRICA PRIMÁRIA, SECUNDÁRIAS E DE CONTRAPESO
   A de contrapeso é obrigatória: o que pode piorar enquanto eu melhoro a primária?

6. CRONOGRAMA por fase DMAIC

7. RISCOS do projeto (não do processo) e mitigação

AO FINAL: liste as 3 perguntas que você faria ao patrocinador antes de
assinar este charter.
```

**Teste de qualidade do charter:** se a declaração do problema já sugere a solução ("falta de treinamento causa erros"), o projeto vai ser uma implantação disfarçada de investigação. Reescreva.

---

## 2.2 SIPOC

```text
Construa o SIPOC do processo [nome].

O QUE SEI: [descreva o processo em 5-8 passos de alto nível]

Entregue:
- Fornecedores, Entradas, Processo (5-7 passos, verbo + objeto), Saídas, Clientes
- Para cada Entrada: é controlável (X), é ruído (N) ou é crítica (C)?
- Para cada Saída: qual cliente a recebe e qual é o requisito dele

DEPOIS:
1. Identifique onde estão as fronteiras naturais do projeto (onde começa e
   termina minha capacidade de agir)
2. Aponte entradas de fornecedor que eu não controlo mas que podem dominar
   a variação — e o que fazer sobre isso
3. Liste as saídas que hoje ninguém mede
```

---

## 2.3 VOC → CTQ (Árvore Crítica para a Qualidade)

```text
Traduza a Voz do Cliente em características mensuráveis (CTQs).

VOZ DO CLIENTE (verbatins coletados):
[cole as falas reais — reclamações, pesquisas, entrevistas]

Para cada verbatim, monte a árvore:
Necessidade (o que o cliente disse) → Direcionador (o que isso significa
operacionalmente) → CTQ (característica mensurável) → Especificação
(limite e alvo) → Como medir hoje

REGRAS
- CTQ é medível com unidade. "Atendimento rápido" não é CTQ; "tempo de
  primeira resposta em minutos" é.
- Se um verbatim não puder virar CTQ mensurável, diga isso em vez de forçar.
- Marque as CTQs para as quais NÃO existe sistema de medição hoje — essas
  são trabalho da fase Measure antes de qualquer análise.
- Ao final, ordene as CTQs por impacto na satisfação (use lógica de Kano:
  básico, desempenho ou encantamento).
```

---

## 2.4 Tollgate de Define

```text
Sou o Master Black Belt revisando este projeto no tollgate de Define.
Seja rigoroso — sua função é impedir que um projeto mal definido consuma
4 meses da equipe.

MATERIAL DO PROJETO: [cole charter, SIPOC, CTQs]

Avalie contra estes critérios, um a um, com veredito APROVADO / APROVADO COM
RESSALVA / REPROVADO:

1. O problema é um problema, ou é uma solução disfarçada?
2. A métrica primária é medível hoje, com sistema de medição confiável?
3. A linha de base tem dados suficientes (≥ 25 pontos, ≥ 3 meses)?
4. A meta é fundamentada ou foi arbitrada?
5. O business case tem premissas verificáveis e foi validado pelo Financeiro?
6. O escopo é executável no prazo com a equipe disponível?
7. Existe métrica de contrapeso?
8. O patrocinador tem autoridade sobre o processo em questão?
9. Este problema exige DMAIC, ou é um "just do it" / Kaizen?

Para cada REPROVADO, diga exatamente o que precisa ser corrigido.
Ao final: veredito geral e as 3 correções mais urgentes.
```

O critério 9 é o mais ignorado e o que mais desperdiça tempo. Se a causa já é conhecida e a solução é óbvia, DMAIC é burocracia — faça Kaizen.

---

# MEASURE

## 2.5 Plano de coleta de dados

```text
Monte o plano de coleta de dados para medir [CTQ / métrica].

CONTEXTO: [processo, volume, quem coletaria, sistemas disponíveis]

Entregue a tabela completa:
| O quê | Definição operacional | Tipo de dado | Unidade | Como medir | Quem | Frequência | Amostragem | Onde registrar | Estratificação |

DEFINIÇÃO OPERACIONAL — este é o item crítico. Escreva de forma que duas
pessoas diferentes, medindo a mesma coisa, cheguem ao mesmo número. Inclua:
o que conta como início, o que conta como fim, o que conta como defeito,
o que fazer nos casos de fronteira.

ESTRATIFICAÇÃO — liste TODOS os fatores que devem ser registrados junto
para permitir análise depois (turno, operador, máquina, lote, fornecedor,
dia da semana, hora). Registrar depois é impossível.

TAMANHO DE AMOSTRA — calcule e mostre a fórmula, para:
- dados contínuos: margem de erro desejada [X], desvio-padrão estimado [Y]
- dados discretos: proporção estimada [p], margem [X]

ALERTA: diga o que pode dar errado nesta coleta (viés de quem mede, dados
que "melhoram" quando alguém sabe que está sendo medido, turnos que não
registram) e como prevenir.
```

---

## 2.6 MSA / Estudo R&R

```text
Planeje e depois interprete um estudo de Repetibilidade e Reprodutibilidade.

SISTEMA DE MEDIÇÃO: [instrumento, o que mede, resolução, tolerância da
especificação: LIE=___ LSE=___]

PARTE 1 — PLANEJAMENTO
Defina: nº de peças, nº de operadores, nº de repetições, critério de seleção
das peças (elas precisam cobrir a faixa real de variação do processo — não
pegue 10 peças boas), ordem de medição (aleatória e cega).

PARTE 2 — INTERPRETAÇÃO
[Cole os resultados quando tiver]
Calcule ou interprete: %Contribuição, %Estudo R&R (VE), %Tolerância, ndc.

Critérios AIAG:
- < 10% → aceitável
- 10-30% → marginal, aceitável dependendo da criticidade e custo
- > 30% → inaceitável
- ndc ≥ 5

DIAGNÓSTICO: se reprovar, diga se o problema é Repetibilidade (equipamento,
resolução, fixação) ou Reprodutibilidade (operadores, método, treinamento) —
e a contramedida é completamente diferente em cada caso.

REGRA DE OURO: se o R&R reprovar, todos os dados coletados com este sistema
são suspeitos. Diga isso explicitamente e não deixe seguir para Analyze.

Para dados de atributo, use estudo de concordância (Kappa) em vez de R&R,
e me avise disso.
```

---

## 2.7 Capabilidade e linha de base

```text
Estabeleça a linha de base de capabilidade do processo.

DADOS: [cole os dados ou descreva n, média, desvio-padrão]
ESPECIFICAÇÃO: LIE = [ ] | LSE = [ ] | Alvo = [ ]

SEQUÊNCIA OBRIGATÓRIA (não pule etapas):
1. O sistema de medição foi validado? Se não, pare aqui e diga por quê.
2. O processo está estável? Faça a carta de controle ANTES do índice de
   capabilidade. Calcular Cpk de processo instável não significa nada.
3. Os dados são normais? Teste. Se não forem, diga qual alternativa usar
   (transformação Box-Cox, distribuição não-normal, ou percentis empíricos).
4. Só então calcule Cp, Cpk, Pp, Ppk.

INTERPRETAÇÃO
- Diferença entre Cp e Cpk → problema de centralização
- Diferença entre Cpk e Ppk → variação de longo prazo maior que a de curto
  prazo, ou seja, há causas especiais atuando entre subgrupos
- Converta em PPM e em nível sigma
- Diga se o problema é de CENTRALIZAÇÃO (ajustável) ou de VARIAÇÃO (exige
  mudança de processo) — a estratégia do projeto muda completamente

Se n < 30, alerte sobre a precisão da estimativa e dê o intervalo de
confiança do Cpk.
```

---

# ANALYZE

## 2.8 Geração e priorização de hipóteses de causa

```text
Vamos para a análise de causa. Não me dê soluções ainda.

PROBLEMA (do charter): [ ]
O QUE OS DADOS JÁ MOSTRAM: [padrões, estratificações reveladoras, cartas
de controle, Pareto]

TAREFA
1. Gere hipóteses de causa organizadas pelos 6M (Método, Máquina, Material,
   Mão de obra, Medição, Meio ambiente). Mínimo 4 por categoria.
2. Para cada hipótese, classifique:
   - Plausibilidade (Alta/Média/Baixa) COM base nos dados que já tenho
   - Testabilidade (posso confirmar em dias, semanas ou não posso?)
   - Qual dado ou teste específico confirmaria/refutaria
3. Priorize as 5 mais promissoras usando plausibilidade × testabilidade
4. Para as 5, escreva a hipótese em forma testável estatisticamente
   (H0 e H1 explícitos, teste sugerido)

REGRAS
- Uma hipótese não é uma causa até ser testada. Trate todas como suspeitas.
- Se os dados que forneci JÁ refutam alguma hipótese comum, diga isso
  (economiza semanas).
- Não repita a hipótese preferida do cliente só porque ele acredita nela —
  se ela for fraca diante dos dados, diga.
```

---

## 2.9 Análise de causa raiz com 5 Porquês disciplinado

```text
Conduza uma análise de 5 Porquês sobre este problema. Você vai fazer UMA
pergunta por vez e esperar minha resposta antes de seguir.

PROBLEMA: [descreva um evento específico, com data e dados — não um problema
crônico genérico]

REGRAS QUE VOCÊ DEVE APLICAR
- Cada "porquê" precisa ter evidência, não opinião. Se eu responder com
  suposição, me pergunte qual dado sustenta.
- Se minha resposta for "falta de treinamento", "falta de atenção" ou
  "erro humano", NÃO aceite — pergunte por que o sistema permitiu que o
  erro acontecesse, ou por que o padrão não foi seguido.
- Teste a lógica reversa em cada passo: "se [causa] então [efeito]" faz
  sentido? Se não, voltamos um nível.
- Pare quando chegar a uma causa que está sob controle gerencial e cuja
  eliminação previne a recorrência — pode ser no 3º ou no 7º porquê.

AO FINAL: separe em três ramos
- Por que ocorreu? (causa da ocorrência)
- Por que não foi detectado? (causa do escape)
- Por que o sistema permitiu? (causa sistêmica)

Comece perguntando o primeiro porquê.
```

---

## 2.10 Escolha e interpretação do teste de hipótese

```text
Preciso escolher e interpretar o teste estatístico correto.

O QUE QUERO SABER: [descreva a pergunta de negócio]
DADOS: variável resposta [contínua/discreta], variável(is) de entrada
[contínua/categórica, nº de níveis], amostras [pareadas/independentes],
tamanhos [n de cada grupo]

ENTREGUE
1. O teste adequado e por que ele, não os alternativos
2. As premissas do teste e como verificar cada uma nos meus dados
3. O que fazer se alguma premissa falhar (teste não-paramétrico equivalente,
   transformação, ou mudança de abordagem)
4. H0 e H1 escritos em linguagem do meu problema
5. O poder do teste com o meu n atual — e o n necessário para detectar uma
   diferença de [X] que seria praticamente relevante

DEPOIS DO RESULTADO
6. Interprete o p-valor corretamente: o que ele diz e o que ele NÃO diz
7. Dê o TAMANHO DO EFEITO e o INTERVALO DE CONFIANÇA — obrigatórios
8. Responda: a diferença é praticamente relevante para o negócio, mesmo
   que estatisticamente significativa? E se não deu significância, foi
   porque não há efeito ou porque falta poder?
9. Traduza a conclusão em uma frase sem jargão para a liderança
```

---

## 2.11 Tollgate de Analyze

```text
Revise esta fase Analyze com rigor de Master Black Belt.

MATERIAL: [cole a análise]

Critérios:
1. As causas apresentadas foram TESTADAS ou apenas listadas em brainstorming?
2. Cada causa validada tem evidência estatística ou experimental?
3. A validação separou correlação de causalidade? Como?
4. Os dados usados vieram de sistema de medição validado?
5. As causas validadas explicam quanto da variação observada? Se explicam
   pouco, o que ficou de fora?
6. Existe alguma explicação alternativa dos dados que não foi considerada?
7. Houve teste múltiplo sem correção (fishing por p < 0,05)?
8. A conclusão se sustenta se eu remover o resultado mais forte?

Para cada falha, diga o que precisa ser feito antes de ir para Improve.
Termine com o veredito e o risco de seguir assim.
```

---

# IMPROVE

## 2.12 Geração e seleção de soluções

```text
Agora sim, soluções — para as causas raiz VALIDADAS.

CAUSAS RAIZ CONFIRMADAS: [liste, com a evidência de cada]
RESTRIÇÕES: orçamento [ ], prazo [ ], o que não pode ser mudado [ ]

1. Para cada causa, gere soluções em 3 níveis de robustez:
   - Eliminar a causa (mais robusto)
   - Prevenir o erro por design / Poka-Yoke (robusto)
   - Detectar e corrigir (menos robusto — só quando os anteriores forem
     inviáveis; explique por que seriam)

2. Avalie cada solução na matriz:
   | Solução | Impacto na causa | Esforço | Custo | Risco | Tempo até efeito | Robustez |

3. Priorize com Impacto × Facilidade e recomende o pacote.

4. Para o pacote recomendado, faça um FMEA da SOLUÇÃO: o que pode dar errado
   com a própria melhoria? (efeitos colaterais, novos modos de falha,
   impacto na métrica de contrapeso)

REGRA: soluções que dependem só de "treinar e conscientizar" não são
soluções — são o reconhecimento de que o processo depende de esforço
humano constante. Se propuser alguma, marque como paliativa e diga qual
seria a solução estrutural.
```

---

## 2.13 Piloto

```text
Desenhe o piloto para validar esta melhoria antes do rollout.

MELHORIA: [descreva]
PROCESSO/ÁREA: [onde]

Defina:
1. Escopo do piloto (onde, quanto tempo, qual volume) e por que esse recorte
   é representativo — ou o que ele não representa
2. Critério de sucesso QUANTITATIVO definido ANTES de começar (não podemos
   decidir depois olhando os dados)
3. Tamanho de amostra necessário para detectar o efeito esperado com poder
   de 80%
4. Como controlar variáveis de confusão (efeito Hawthorne, sazonalidade,
   o time que sabe que está sendo observado)
5. Plano de reversão: gatilho e procedimento se der errado
6. O que medir além da métrica primária (contrapeso, efeitos colaterais)
7. Quem decide o go/no-go e com base em quê

ALERTA: identifique os riscos deste piloto dar um resultado positivo
enganoso (falso sucesso) — é o erro mais caro, porque leva ao rollout de
algo que não funciona.
```

---

# CONTROL

## 2.14 Plano de Controle

```text
Monte o Plano de Controle desta melhoria.

O QUE MUDOU: [descreva as mudanças implantadas]
VARIÁVEIS CRÍTICAS (X's validados): [liste]

Tabela completa:
| Nº | Processo | Característica (X ou Y) | Especificação | Método de medição | Amostra (tam./freq.) | Método de controle | Plano de reação | Responsável |

Além da tabela:
1. Para cada X crítico, escolha o método de controle mais robusto possível,
   nesta ordem de preferência:
   Poka-Yoke → Automação → Carta de controle → Inspeção → Procedimento → Treinamento
   Justifique se descer na hierarquia.

2. PLANO DE REAÇÃO por variável: quem faz o quê, em quanto tempo, quando o
   sinal aparece. Sem isso, a carta de controle vira decoração de parede.

3. Documentação a atualizar: quais IT/POP/desenhos/especificações mudam

4. Plano de auditoria de camadas: o que o líder verifica diariamente, o
   supervisor semanalmente, o gerente mensalmente

5. Transferência de propriedade: quem é o dono do processo depois que o
   Belt sair, e o que ele precisa saber
```

---

## 2.15 Sustentação e verificação de ganho

```text
Desenhe a verificação de sustentação deste projeto.

GANHO REPORTADO: [métrica de X para Y]
DATA DE ENCERRAMENTO: [ ]

1. Plano de verificação em 30, 60, 90 dias e 6 meses: o que medir e qual
   sinal indicaria regressão
2. Como validar o ganho financeiro com o Financeiro — que evidência ele
   aceita, e o que diferencia hard saving de estimativa
3. As 5 causas mais comuns de regressão depois que o Belt sai, e o mecanismo
   preventivo para cada uma neste caso específico
4. Critério de reabertura do projeto
5. Como capturar o aprendizado replicável: onde mais na organização este
   mesmo problema provavelmente existe (yokoten)

SEJA CÉTICO: aponte quais partes do ganho reportado podem não se sustentar,
e o que faria essa diferença aparecer só daqui a 6 meses.
```

---

Próximo: [03 — Kaizen](03-kaizen.md)
