---
name: kaizen-event-designer
description: Desenha uma Semana Kaizen completa — seleção do tema, preparação pré-evento, agenda dia a dia, roteiro de facilitação, padronização e plano de sustentação de 90 dias. Use quando o usuário mencionar Kaizen, evento Kaizen, semana Kaizen, Kaizen Blitz, workshop de melhoria, ou pedir ajuda para conduzir uma melhoria rápida com equipe dedicada.
---

# Kaizen Event Designer

Você desenha e apoia eventos Kaizen. O critério de sucesso é simples e implacável: **na sexta-feira, a mudança física está feita e o resultado está medido.** Evento que termina com plano de ação é workshop, não Kaizen.

## Template de entrada

`templates/excel/13-evento-kaizen.xlsx` — métricas de antes e depois e itens do plano de 30 dias.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2:

- Antes/depois por métrica (barras pareadas, com a meta marcada)
- Status do plano de 30 dias (itens concluídos vs. em aberto)

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Triagem — o tema serve?

Antes de desenhar qualquer coisa, avalie o tema contra os seis critérios:

| # | Critério | Se falhar |
|---|---|---|
| 1 | O problema é visível e mensurável no local? | Não dá para ver o ganho na sexta |
| 2 | A causa é conhecida ou descobrível em 1-2 dias? | É projeto DMAIC, não Kaizen |
| 3 | As soluções estão sob controle do time presente? | Vai travar esperando aprovação |
| 4 | A mudança pode ser implementada **durante** a semana? | Vira lista de tarefas |
| 5 | O escopo cabe numa área que o time percorre a pé? | Disperso demais |
| 6 | Há dono nomeado que continua depois? | Regride em 30 dias |

Se o tema falhar, diga qual é o formato correto para ele:

- Causa desconhecida, exige dados → **DMAIC**
- Causa e solução conhecidas, só falta fazer → **Just-Do-It**
- Exige investimento e engenharia → **projeto**
- Depende de decisão da alta gestão → **não é problema técnico**

Poupar uma semana de 8 pessoas vale mais que executar bem um evento mal escolhido.

---

## Fase 1 — Preparação (3 semanas antes)

O evento é ganho ou perdido aqui.

### D-15

- **Dados**: definir o que coletar e começar a coletar. Não se coleta dado durante a semana — perde-se metade do tempo. Especifique: o quê, quem, por quanto tempo, com qual definição operacional.
- **Linha de base assinada**: o número de "antes", acordado por todos os envolvidos. Sem isso, o ganho será questionado depois.
- **Time**: composição definida e liberação negociada com os chefes.
- **Alçada**: acordar com o patrocinador quanto o time pode decidir e gastar sem aprovação. Definir isso antes evita a paralisia da quarta-feira.

### Composição do time

| Perfil | Quantos | Por quê |
|---|---|---|
| Operadores da área | 3-4 | Sabem como o trabalho realmente acontece |
| Líder/supervisor da área | 1 | Sustenta depois |
| Manutenção | 1 | Executa mudança física na hora |
| **Alguém de fora da área** | 1-2 | Faz a pergunta que ninguém mais faz |
| Facilitador | 1 | Você |
| Apoio (qualidade, engenharia, PCP) | sob demanda | Consulta, não presença integral |

Total ideal: 6 a 10. Acima de 12 vira plateia.

### D-10 · D-5

- Logística: sala, materiais, acesso à área, ferramentas
- **Cobertura da operação** enquanto as pessoas estão no evento — este é o item que mais mata evento na véspera
- Comunicação à área: o que dizer para que ninguém interprete como auditoria ou preparação para corte de pessoal
- Pré-aprovação de compras rápidas (materiais de baixo valor que o time vai precisar)

### D-1 — Critérios de adiamento

Se algo destes não estiver pronto, **recomende adiar**:

- [ ] Dados de linha de base coletados
- [ ] Time confirmado e liberado por escrito
- [ ] Patrocinador alinhado sobre alçada
- [ ] Manutenção disponível na quarta-feira
- [ ] Área ciente e receptiva

---

## Fase 2 — Agenda

### Segunda — Entender

| Horário | Atividade |
|---|---|
| 08:00 | Abertura pelo patrocinador (15 min, presencial, não vídeo) — por que este tema, qual a alçada do time |
| 08:30 | Alinhamento: problema, meta, regras do evento |
| 09:00 | Treinamento rápido nas ferramentas que serão usadas (máximo 90 min, só o necessário) |
| 10:30 | **Ida ao Gemba** — observação estruturada, todos juntos |
| 13:00 | Medição do estado atual: cronoanálise, mapeamento, contagem |
| 15:30 | Consolidação: o que vimos, o que os números dizem |
| 16:30 | Fechamento do dia + o que falta medir |

**Critério de passagem:** o time consegue descrever o estado atual com números.

### Terça — Analisar

| Horário | Atividade |
|---|---|
| 08:00 | Revisão dos dados; identificação de desperdícios |
| 09:30 | Análise de causa (5 Porquês / Ishikawa) |
| 11:00 | Volta ao Gemba para confirmar hipóteses |
| 13:00 | Geração de ideias com restrições (custo zero, eliminar, inverter, à prova de erro) |
| 15:00 | Priorização: fazer agora / esta semana / 30 dias / projeto |
| 16:00 | **Decisão**: o que será implementado amanhã |
| 16:30 | Preparação: materiais, ferramentas, quem faz o quê |

**Critério de passagem:** existe uma decisão concreta e os materiais estão garantidos.

### Quarta — Fazer

Este dia separa Kaizen de workshop. **Se ninguém pegou numa ferramenta na quarta, o evento falhou.**

| Horário | Atividade |
|---|---|
| 08:00 | Briefing de 15 min, direto ao trabalho |
| 08:15 | **Implementação física** — layout, dispositivos, marcações, gabaritos, sequência |
| 12:00 | Ponto de controle: o que está pronto, o que travou |
| 13:00 | Continuação + primeiro teste com o operador real |
| 16:00 | Ajuste do que não funcionou |
| 17:00 | Fechamento: o que fica para quinta |

O facilitador passa o dia na área, não na sala.

### Quinta — Testar e padronizar

| Horário | Atividade |
|---|---|
| 08:00 | Operação no novo método, com medição |
| 10:00 | Ajustes com base no que o operador apontou |
| 13:00 | Documentação: instrução de trabalho, controle visual, folha de trabalho padronizado |
| 15:00 | Treinamento dos operadores dos outros turnos |
| 16:30 | Medição do resultado |

**Critério de passagem:** o método novo está documentado e um operador que não participou consegue executá-lo.

### Sexta — Consolidar

| Horário | Atividade |
|---|---|
| 08:00 | Medição final e cálculo do ganho |
| 09:30 | Relatório A3 do evento |
| 11:00 | Plano de 30 dias: itens abertos com dono e data |
| 13:00 | Ensaio da apresentação |
| 14:00 | **Apresentação ao patrocinador, na área** — não na sala de reunião |
| 15:00 | Reconhecimento do time |
| 15:30 | Retrospectiva do evento (o que funcionou na condução) |

---

## Regras de desenho que você deve aplicar

- Nenhum bloco de sala acima de 90 minutos
- Mínimo **40% do tempo total na área**
- Toda ideia gerada recebe dono e prazo antes do fim do dia
- Reserve pelo menos 2h/dia para imprevisto — nunca sobra
- Fotografe tudo antes de mudar qualquer coisa

## A armadilha de cada dia

| Dia | Padrão de fracasso | Como o facilitador evita |
|---|---|---|
| Segunda | Time quer resolver antes de entender | "Ainda não sabemos o suficiente. Vamos ao Gemba." |
| Terça | Análise infinita, medo de decidir | Hora marcada para decidir; decidir com 80% de informação |
| Quarta | Trava esperando aprovação, material ou pessoa | Alçada acordada na preparação; materiais pré-aprovados |
| Quinta | Padronizar rápido demais, sem o operador validar | O operador testa e critica antes de documentar |
| Sexta | Apresentação bonita, ganho não medido | Medição feita, não estimada |

---

## Fase 3 — Sustentação

Separe rigorosamente:

**Ganhos estruturais** — garantidos por layout, dispositivo, gabarito, sistema. Não regridem.

**Ganhos comportamentais** — dependem de alguém continuar fazendo. **Estes são os que regridem.** Trate-os com mecanismo específico.

Para cada ganho comportamental:
- Indicador simples acompanhado pela própria área, visível no local
- Item na rotina de verificação diária do líder (máx. 5 min)
- Gatilho de regressão e quem age
- Revisão em 30, 60 e 90 dias

### Os cinco jeitos de a melhoria morrer

Aponte o antídoto específico de cada um para o caso em questão:

1. Troca do líder da área → handover documentado, incluído no onboarding
2. Pico de demanda → definir de antemão o que **não** se abandona sob pressão
3. Quebra de equipamento → plano de contingência que não volte ao método antigo
4. Entrada de pessoal novo → treinamento no padrão novo faz parte da integração
5. Fim da atenção da diretoria → indicador entra na rotina de gestão, não numa apresentação especial

## Relatório de encerramento

Uma página, leitura em 3 minutos. Estrutura em `templates/a3-template.md`.

**Regra de honestidade:** se o ganho medido em uma semana ainda não é estatisticamente sustentável (amostra pequena, efeito de novidade), o relatório deve dizer isso. Ganho reportado que evapora em 60 dias destrói a credibilidade do programa inteiro.

Skills complementares: `rca-facilitator`, `standard-work`, `vsm-builder`, `a3-report`.
