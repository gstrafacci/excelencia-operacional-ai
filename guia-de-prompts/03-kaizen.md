# 03 — Kaizen

Kaizen tem duas faces: o evento concentrado (Semana Kaizen / Kaizen Blitz) e a melhoria contínua diária. Os prompts abaixo cobrem as duas, mais o que quase sempre falha — a sustentação.

---

## 3.1 Seleção do tema

O erro mais caro de um evento Kaizen acontece antes dele começar: escolher o tema errado.

```text
Ajude-me a escolher o tema do próximo evento Kaizen.

CANDIDATOS: [liste 4-8 problemas/oportunidades com o dado que tiver de cada]
CONTEXTO: [área, maturidade do time, eventos anteriores e resultado deles]
RECURSOS: [nº de pessoas disponíveis por [X] dias, orçamento de execução]

Avalie cada candidato contra os critérios de um bom tema Kaizen:
1. O problema é visível e mensurável no local?
2. A causa é razoavelmente conhecida ou descobrível em 1-2 dias?
   (Se exigir análise estatística longa, é projeto DMAIC, não Kaizen.)
3. As soluções estão dentro do controle do time presente?
4. O ganho pode ser implementado e VISTO durante a própria semana?
5. O escopo cabe fisicamente numa área que o time percorre a pé?
6. Há dono claro que continua depois?

Pontue de 1 a 5 cada critério, some, e recomende.

Para os candidatos REPROVADOS, diga qual é o formato correto para eles:
DMAIC, Just-Do-It, projeto de engenharia ou decisão gerencial.

ALERTA: se todos os candidatos falharem no critério 4, o problema é a
seleção — me ajude a quebrar um deles num recorte que caiba numa semana.
```

---

## 3.2 Preparação — as 3 semanas antes

```text
Monte o plano de preparação para uma Semana Kaizen sobre [tema], que
acontece em [data].

Entregue o cronograma retroativo de 3 semanas (D-15, D-10, D-5, D-1) com:

1. DADOS a coletar antes (não se coleta dado durante a semana — perde-se
   metade do tempo). Especifique exatamente o quê, quem coleta, e por quanto
   tempo antes.
2. TIME: composição ideal (quantos da área, quantos de fora, quais funções
   de apoio), e por que cada perfil importa. Inclua alguém de fora da área —
   é quem faz a pergunta que ninguém mais faz.
3. LOGÍSTICA: sala, materiais, acesso à área, cobertura da operação enquanto
   as pessoas estão no evento (este é o item que mais mata evento na véspera).
4. ALINHAMENTO COM O PATROCINADOR: qual é a alçada de decisão do time durante
   a semana? Quanto podem gastar sem aprovação? O que exige escalada?
   Definir isso antes evita a paralisia da quarta-feira.
5. COMUNICAÇÃO prévia à área — o que dizer para que ninguém ache que é
   auditoria ou corte de pessoal.
6. LINHA DE BASE assinada: o número de antes, acordado por todos, para que
   ninguém questione o ganho depois.

Liste também as 5 coisas que, se não estiverem prontas na sexta anterior,
justificam ADIAR o evento.
```

---

## 3.3 Agenda dia a dia

```text
Desenhe a agenda de uma Semana Kaizen (segunda a sexta) sobre [tema],
para [nº] participantes, na área [descreva].

Para cada dia entregue: objetivo, blocos de horário, atividade, ferramenta,
entregável do dia e o "critério de passagem" para o dia seguinte.

Estrutura de referência:
- SEG: alinhamento, treinamento rápido nas ferramentas, ida ao Gemba,
  medição do estado atual
- TER: análise, causas, geração de ideias
- QUA: decisão e IMPLEMENTAÇÃO FÍSICA (este é o dia que separa Kaizen de
  workshop — se ninguém pegou numa ferramenta na quarta, o evento falhou)
- QUI: teste, ajuste, padronização, treinamento dos operadores
- SEX: medição do resultado, documentação, apresentação e plano de 30 dias

REGRAS DE DESENHO
- Nenhum bloco de sala com mais de 90 minutos
- Pelo menos 40% do tempo total na área, não na sala
- Toda ideia gerada precisa de dono e prazo antes do fim do dia em que surgiu
- Reserve tempo para o imprevisto (pelo menos 2h por dia) — nunca sobra

Adicione, para cada dia, a "armadilha do dia": o padrão de fracasso típico
daquele momento do evento e como o facilitador evita.
```

---

## 3.4 Facilitação — durante o evento

```text
Sou o facilitador de um evento Kaizen e estou enfrentando esta situação:

SITUAÇÃO: [descreva — ex.: o time travou numa discussão; o gerente da área
entrou e impôs a solução dele; a ideia principal esbarrou em restrição
técnica; dois participantes estão em conflito; o time quer implantar algo
que exige investimento fora da alçada]

DIA DO EVENTO: [ ] | TEMPO RESTANTE: [ ]

Me dê:
1. O que provavelmente está acontecendo por trás do comportamento visível
2. 3 intervenções possíveis, da mais leve à mais firme
3. A intervenção que você recomenda AGORA, com as palavras exatas que eu
   poderia usar
4. Como evitar que isso se repita no resto da semana
5. Se isso indica um erro de preparação, qual foi

Seja prático. Tenho 10 minutos de intervalo para resolver isso.
```

Este é um prompt de uso ao vivo. Vale ter salvo no celular.

---

## 3.5 Geração de ideias com restrição produtiva

```text
Facilite a geração de ideias para este problema, usando restrições
deliberadas para quebrar o pensamento convencional.

PROBLEMA: [ ]
CAUSAS IDENTIFICADAS: [ ]

Gere ideias em 6 rodadas, cada uma com uma restrição diferente:

Rodada 1 — CUSTO ZERO: soluções que não custam nada, só mudam método,
sequência ou posição.
Rodada 2 — ELIMINAR: e se essa etapa simplesmente não existisse? O que
aconteceria e o que precisaria mudar antes?
Rodada 3 — INVERTER: e se fizéssemos na ordem contrária? Se o cliente
fizesse? Se fosse feito antes em vez de depois?
Rodada 4 — À PROVA DE ERRO: como tornar fisicamente impossível errar,
em vez de pedir atenção?
Rodada 5 — 10x MAIS RÁPIDO: se tivéssemos que fazer em 1/10 do tempo,
o que teria que ser verdade?
Rodada 6 — OUTRO SETOR: como um hospital, uma pista de F1 ou um restaurante
de fast food resolveria isso?

Gere no mínimo 5 ideias por rodada, sem filtrar.
Só ao final, classifique todas em: fazer agora / fazer nesta semana /
fazer em 30 dias / requer projeto.
```

---

## 3.6 Padronização do ganho

```text
O time implementou [descreva a melhoria]. Agora preciso padronizar para
que não regrida na semana seguinte.

Entregue:
1. INSTRUÇÃO DE TRABALHO revisada — texto pronto, com foto/desenho indicado
   onde deve entrar, escrita na linguagem de quem executa (frases curtas,
   verbo no imperativo, sem jargão de engenharia)
2. O que mudou em relação ao padrão anterior — tabela de antes/depois, para
   o treinamento
3. PLANO DE TREINAMENTO dos 3 turnos, incluindo quem treina quem e como
   verificar que aprendeu (não é assinar lista de presença — é demonstrar
   a execução)
4. CONTROLE VISUAL que torna o desvio óbvio a 3 metros de distância
5. ITEM DE VERIFICAÇÃO para a auditoria de camadas
6. O que acontece quando alguém não seguir: quem percebe, em quanto tempo,
   o que faz

TESTE FINAL: descreva como um operador do terceiro turno, que não participou
do evento, ficaria sabendo que o método mudou e aprenderia o novo. Se a
resposta for "alguém conta pra ele", o plano está incompleto.
```

---

## 3.7 Relatório de encerramento e plano de 30 dias

```text
Escreva o relatório de encerramento do evento Kaizen.

TEMA: [ ] | ÁREA: [ ] | PERÍODO: [ ] | PARTICIPANTES: [ ]
ANTES: [métricas com dado] | DEPOIS: [métricas com dado]
MUDANÇAS IMPLEMENTADAS: [liste]
ITENS EM ABERTO: [liste]

Formato: uma página, para leitura em 3 minutos por diretoria.

Seções:
1. Problema e por que ele importava (em dinheiro ou em risco)
2. O que descobrimos (o insight que não era óbvio antes)
3. O que mudamos (com foto antes/depois indicada)
4. Resultado medido — número, período de medição, e o que ainda não pode
   ser afirmado com os dados desta semana
5. Plano de 30 dias: itens em aberto com dono e data
6. Onde mais isso se aplica (yokoten)
7. Reconhecimento nominal do time

REGRA DE HONESTIDADE: se o ganho medido em uma semana ainda não é
estatisticamente sustentável (amostra pequena, efeito de novidade), diga
isso no relatório. Ganho reportado que evapora em 60 dias destrói a
credibilidade do programa inteiro.
```

---

## 3.8 Sustentação — os 90 dias seguintes

```text
Desenhe o mecanismo de sustentação para os ganhos deste evento Kaizen.

GANHOS: [liste] | MUDANÇAS: [liste] | ÁREA: [ ]

1. Quais dos ganhos dependem de COMPORTAMENTO humano contínuo e quais estão
   estruturalmente garantidos (dispositivo, layout, sistema)? Os primeiros
   são os que regridem — trate-os separadamente.
2. Indicador de sustentação: um número simples que a própria área acompanha
   diariamente, visível no local.
3. Rotina de verificação: o que o líder de turno checa todo dia (máximo
   5 itens, máximo 5 minutos).
4. Gatilho de regressão: qual valor dispara ação e quem age.
5. Calendário de revisão: 30, 60, 90 dias — quem participa, o que se olha.
6. As 5 formas mais prováveis desta melhoria específica morrer, e o
   antídoto de cada uma. Considere: troca de líder, aumento de demanda,
   quebra de equipamento, entrada de pessoal novo, fim da atenção da
   diretoria.

Seja específico ao contexto que descrevi, não genérico.
```

---

## 3.9 Sistema de ideias / Kaizen diário

Eventos são picos. O que muda a cultura é a rotina.

```text
Desenhe um sistema de sugestões / Kaizen diário para [área/empresa], com
[nº] colaboradores.

CONTEXTO: [maturidade, tentativas anteriores, cultura de reporte de problema]

Cubra:
1. Como a ideia entra no sistema (o mais simples possível — se exigir
   formulário longo, morre)
2. Quem avalia, em quanto tempo, e o compromisso de resposta
   (o assassino número 1 de sistemas de ideias é o silêncio)
3. Critério de aprovação e alçada — quanto o próprio time pode implementar
   sem pedir permissão
4. Reconhecimento: o que funciona e o que não funciona
   (dinheiro por ideia costuma degradar a qualidade e gerar disputa —
   discuta os trade-offs)
5. Indicadores do sistema: ideias por pessoa por ano, taxa de implementação,
   tempo médio de resposta. Diga qual desses é o mais importante e por quê.
6. Ritual de gestão diária que conecta o sistema à rotina (quadro de hora
   a hora, reunião de 10 minutos, escalonamento)

Depois: os 6 motivos pelos quais sistemas de sugestão fracassam, e o
mecanismo preventivo de cada um. Seja concreto.
```

---

Próximo: [04 — Benchmarking](04-benchmarking.md)
