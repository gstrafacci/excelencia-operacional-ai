# Playbook — Projeto Lean Seis Sigma Express (4 semanas)

Para quando o cliente tem um problema com dados, prazo curto e não há tempo para um DMAIC de quatro meses. Este roteiro comprime o ciclo sem abandonar o rigor — o que se corta é escopo, não método.

**Quando este playbook serve:**
- Problema delimitado a um processo, uma linha, uma família
- Dados históricos existem ou podem ser coletados em uma semana
- Há um patrocinador com autoridade e disponibilidade
- A causa não é óbvia (senão faça Kaizen)

**Quando não serve:**
- Problema atravessando várias áreas com donos diferentes
- Necessidade de DOE com corridas longas
- Sistema de medição precisa ser desenvolvido do zero
- Meta exige mudança estrutural com investimento

---

## Semana 0 — Antes de começar

| Dia | O que fazer | Ferramenta |
|---|---|---|
| −5 | Qualificar a demanda: o que o cliente pediu vs. o que ele precisa | `guia-de-prompts/07`, seção 7.1 |
| −4 | Solicitar dados históricos com a lista específica | — |
| −3 | Confirmar patrocinador, equipe e dedicação por escrito | — |
| −2 | Verificar se há sistema de medição confiável | skill `msa-gage-rr` |
| −1 | Decidir: DMAIC express, Kaizen ou outro formato | skill `dmaic-navigator` |

> **Regra de parada:** se não houver dados e não for possível coletá-los na semana 1, este playbook não se aplica. Proponha um diagnóstico de duas semanas antes.

---

## Semana 1 — Define + Measure

### Segunda a terça — Define

**Entregáveis:** Charter, SIPOC, métricas definidas.

```
Manhã de segunda   → Reunião com patrocinador: problema, meta, escopo, alçada
Tarde de segunda   → Gemba: ver o processo, falar com quem opera
Segunda à noite    → Redação do charter com apoio de IA
Manhã de terça     → Validação do charter com o dono do processo
Tarde de terça     → SIPOC + definição operacional das métricas
```

**Ferramentas:**
- Template `project-charter.md`
- Skill `dmaic-navigator`
- Agente `black-belt-mentor` para criticar o charter antes de fechar

**Tollgate rápido:** o problema é um problema (não solução disfarçada)? A meta tem fundamento? Há métrica de contrapeso?

### Quarta a sexta — Measure

**Entregáveis:** MSA, linha de base, capabilidade, dados estratificados.

```
Quarta   → MSA / estudo de concordância. Se reprovar, o projeto muda de rumo.
Quinta   → Consolidação dos dados históricos + estratificação
Sexta    → Carta de controle → estabilidade → capabilidade
```

**Ferramentas:** skills `msa-gage-rr`, `spc-analyzer`, `capability-study`; template `plano-de-coleta-de-dados.md`

> ⚠️ **Ponto de decisão crítico.** Se o R&R reprovar, pare o cronograma. Melhorar o sistema de medição vira o projeto. Isso não é fracasso — é o achado mais valioso possível, porque significa que todas as decisões anteriores foram tomadas sobre ruído.

**Perguntas de fechamento da semana 1:**
- O processo está estável ou há causas especiais?
- A estratificação revela algum padrão (turno, máquina, lote, período)?
- O problema é de centralização ou de variação?

Muitas vezes a resposta ao problema aparece aqui, na estratificação, e as três semanas seguintes ficam muito mais fáceis.

---

## Semana 2 — Analyze

**Entregáveis:** causas raiz validadas com evidência.

```
Segunda  → Análise exploratória profunda dos dados estratificados
Terça    → Sessão de causas com a equipe (Ishikawa + Matriz Causa-Efeito)
Quarta   → Gemba: confirmar ou refutar as hipóteses prioritárias no campo
Quinta   → Testes estatísticos das hipóteses testáveis
Sexta    → Consolidação + contraditório
```

**Ferramentas:**
- Skill `rca-facilitator`
- Skill `hypothesis-test-advisor`
- Template `matriz-causa-efeito.md`
- **Agente `estatistico-qualidade` na sexta** — a função dele é derrubar sua conclusão

**Disciplina inegociável:** nenhuma causa entra no relatório sem evidência. Ishikawa é lista de suspeitos, não veredito.

**Tollgate:** as causas foram testadas ou só listadas? Cada uma tem evidência? Elas explicam todos os fatos da semana 1?

---

## Semana 3 — Improve

**Entregáveis:** solução implementada e testada em piloto.

```
Segunda  → Geração de soluções por nível de robustez + priorização
Terça    → FMEA da solução + definição do piloto (critério de sucesso ANTES)
Quarta   → Implementação física do piloto
Quinta   → Piloto rodando, com medição
Sexta    → Análise do piloto: o ganho é real e é relevante?
```

**Ferramentas:** template `fmea.md`; skill `hypothesis-test-advisor` para validar o ganho

**Hierarquia de soluções** — prefira sempre nesta ordem:
```
Eliminar a causa > Poka-Yoke > Detectar e parar > Inspecionar > Procedimento > Treinar
```

Solução baseada apenas em treinamento não é solução. Se for a única viável, declare-a como paliativa no relatório.

**Cuidado com o falso sucesso:** o piloto foi observado, a equipe sabia, a atenção estava alta. Parte do ganho pode ser efeito Hawthorne. Diga isso no relatório e planeje a reverificação em 30 dias.

---

## Semana 4 — Control + entrega

**Entregáveis:** plano de controle, documentação, A3, apresentação, transferência.

```
Segunda  → Plano de controle + plano de reação por variável
Terça    → Atualização de IT/POP + controle visual + treinamento dos turnos
Quarta   → Auditoria de camadas definida + dono do processo nomeado e treinado
Quinta   → A3 + validação do ganho com o Financeiro
Sexta    → Apresentação ao patrocinador + acordo de acompanhamento
```

**Ferramentas:** templates `plano-de-controle.md` e `a3-template.md`; skill `a3-report`; agente `auditor-gemba` para desenhar a verificação

**Antes da apresentação, passe por três contraditórios:**
1. `estatistico-qualidade` — a análise se sustenta?
2. `black-belt-mentor` — o projeto se sustenta?
3. `consultor-mudanca` — a organização vai adotar?

---

## Acompanhamento pós-projeto

| Marco | O que verificar | Quem |
|---|---|---|
| 30 dias | Indicador manteve? Plano de reação foi acionado alguma vez? | Belt + dono |
| 60 dias | Auditoria de camadas está acontecendo? | Dono |
| 90 dias | Ganho confirmado pelo Financeiro? Yokoten iniciado? | Belt + Financeiro |
| 6 meses | Sustentação estrutural ou regressão? | Patrocinador |

**Critério de reabertura:** definido no plano de controle, com gatilho numérico.

---

## O que este playbook sacrifica

Seja honesto com o cliente sobre isto:

| O que se perde | Consequência | Mitigação |
|---|---|---|
| Coleta de dados prospectiva longa | Depende de dados históricos, cuja qualidade você não controlou | Verificar completude e estratificação antes de aceitar o prazo |
| DOE completo | Não caracteriza interações entre fatores | Se a variação for o problema principal, proponha extensão |
| Piloto longo | Efeito de novidade não se dissipou | Reverificação obrigatória em 30 dias |
| Amadurecimento da equipe | Menos desenvolvimento de competência interna | Combinar com um projeto Green Belt paralelo, mais longo |

Um projeto de quatro semanas bem executado vale mais que um de quatro meses arrastado. Mas ele não substitui a formação de capacidade interna — e isso deve ficar claro na proposta.
