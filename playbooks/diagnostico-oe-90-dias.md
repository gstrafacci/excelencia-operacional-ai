# Playbook — Diagnóstico de Excelência Operacional em 90 dias

Roteiro para um engajamento de diagnóstico e priorização: entrar numa operação que você não conhece, entender o que está acontecendo, quantificar as oportunidades e sair com um roadmap que a organização consiga executar.

**Entregável final:** relatório executivo com avaliação de maturidade, oportunidades quantificadas e priorizadas, e roadmap de 12 meses com governança definida.

---

## Fase 1 — Imersão (dias 1-15)

### Objetivo
Entender a operação, o negócio e a política. Nesta fase você escuta muito mais do que fala.

### Antes de entrar

Solicite com antecedência _(e espere receber metade)_:

- Organograma da operação
- Indicadores dos últimos 24 meses: produção, qualidade, custo, entrega, segurança, pessoas
- Layout das instalações
- Portfólio de produtos e volumes
- Estrutura de custos
- Histórico de iniciativas de melhoria e seus resultados
- Reclamações de cliente dos últimos 12 meses

### Roteiro de entrevistas

As perguntas mudam completamente por nível:

| Nível | Perguntas centrais |
|---|---|
| **Diretoria** | Qual a estratégia? O que impede de alcançá-la? O que te tira o sono? O que já tentaram e não funcionou? |
| **Gerência** | Como você sabe se o dia foi bom? O que você faz quando o indicador piora? Quanto do seu tempo é apagar incêndio? |
| **Supervisão** | Como começa o seu turno? O que mais te atrapalha? Quem decide quando algo dá errado? |
| **Operação** | Me explica o que você faz? O que é mais difícil aqui? O que você mudaria se pudesse? |

Perguntas que valem em todos os níveis:
- Qual foi a última melhoria que aconteceu aqui? Quem propôs?
- O que acontece quando alguém traz um problema?
- O que a empresa mede que você acha que não deveria medir?

### Gemba

Reserve pelo menos 40% do tempo desta fase no chão. Observe:

- Fluxo: onde acumula, onde espera, quantas vezes a peça é manuseada
- Trabalho: o ciclo se repete? o operador hesita? procura coisas?
- Padrão: existe? está atualizado? corresponde ao que se faz?
- Gestão visual: dá para saber em três segundos se está normal?
- Anormalidade: o que acontece quando dá errado? em quanto tempo alguém percebe?

**Agente útil:** `auditor-gemba` para preparar o roteiro e interpretar o observado.

### Triangulação

Quando a diretoria diz uma coisa, o indicador diz outra e o operador diz uma terceira, isso é o achado — não um problema. Registre as três versões e investigue a diferença.

---

## Fase 2 — Medição (dias 16-40)

### Objetivo
Substituir impressão por número.

### O que medir

| Dimensão | Medição | Método |
|---|---|---|
| Fluxo | Lead time, %VA, WIP | VSM da família principal — skill `vsm-builder` |
| Disponibilidade | OEE decomposto nas seis perdas | skill `oee-analyzer` |
| Qualidade | Refugo, retrabalho, FTT, reclamações | Pareto + estratificação |
| Estabilidade | Variação dos processos críticos | skill `spc-analyzer` |
| Capabilidade | Cpk das características-chave | skill `capability-study` |
| Confiabilidade dos dados | R&R dos sistemas de medição principais | skill `msa-gage-rr` |
| Trabalho | Balanceamento, conteúdo de trabalho | skill `standard-work` |
| Custo | Custo da má qualidade (COPQ) | Falhas internas + externas + avaliação + prevenção |

### O achado mais comum desta fase

**Os indicadores reportados não correspondem à realidade medida.** Não porque alguém mente — porque as definições operacionais são frouxas, os sistemas de coleta são manuais e o que se mede evolui informalmente ao longo dos anos.

Quando encontrar isso, é um achado central do diagnóstico, e precisa ser comunicado com cuidado. Veja `guia-de-prompts/07`, seção 7.8.

### Microparadas

Se ninguém registra microparadas, faça uma observação de turno completo com cronômetro. Costuma ser o achado mais impactante do diagnóstico inteiro — dez a vinte pontos de OEE invisíveis nos relatórios.

---

## Fase 3 — Análise e maturidade (dias 41-60)

### Avaliação de maturidade

Avalie em 8 dimensões, de 1 a 5, **com a evidência que sustenta cada nota**:

| # | Dimensão | Nota | Evidência |
|---|---|---|---|
| 1 | Liderança e desdobramento de diretrizes | | |
| 2 | Estabilidade básica (4M) | | |
| 3 | Padronização | | |
| 4 | Gestão da rotina e resolução de problemas | | |
| 5 | Fluxo e puxada | | |
| 6 | Qualidade e controle de processo | | |
| 7 | Desenvolvimento de pessoas | | |
| 8 | Melhoria contínua | | |

**Identifique a dimensão restritiva** — aquela que limita o avanço das demais. Quase sempre é a 2 (estabilidade) ou a 4 (gestão da rotina). Investir em ferramentas avançadas antes de resolver a restritiva é desperdício, e você deve dizer isso.

**Seja duro.** Notas infladas não ajudam ninguém. Se a maior parte estiver em 1-2, diga e explique por que ferramentas avançadas vão falhar nesse nível.

### Quantificação das oportunidades

Para cada oportunidade identificada:

| Oportunidade | Ganho anual | Tipo | Esforço | Prazo | Prob. de sucesso | Pré-requisito |
|---|---|---|---|---|---|---|
| | R$ | hard / avoidance / capacidade | | | | |

Separe rigorosamente **hard saving**, **cost avoidance** e **ganho de capacidade** — o último só vira dinheiro se houver demanda para ocupá-la, e isso precisa ser dito explicitamente.

---

## Fase 4 — Priorização e roadmap (dias 61-75)

### Balanceamento da carteira

Um portfólio saudável tem três tipos:

| Tipo | Proporção | Função |
|---|---|---|
| Ganhos rápidos (0-3 meses) | ~40% | Gerar credibilidade e financiar o resto |
| Projetos estruturais (3-9 meses) | ~40% | Maior impacto |
| Capacitação e sistema (contínuo) | ~20% | Sustentação de longo prazo |

### Restrição de capacidade

**Não aloque mais projetos do que há pessoas com tempo real disponível.** Iniciar vinte projetos com quatro Belts significa não terminar nenhum. Diga isso com números na apresentação.

Regra prática: um Green Belt com 30% de dedicação conduz **um** projeto por vez. Um Black Belt em tempo integral conduz três a quatro.

### Sequenciamento

Respeite as dependências:

```
Estabilidade básica (4M sob controle)
        ↓
Padronização + gestão da rotina
        ↓
Fluxo, puxada, redução de setup
        ↓
Redução de variação (DOE, controle estatístico)
```

Pular etapas gera ferramentas implantadas que não sustentam. Se a diretoria quiser começar por Seis Sigma numa operação sem estabilidade básica, explique o que vai acontecer.

### Roadmap de 12 meses

| Onda | Período | Iniciativas | Ganho esperado | Pré-requisito |
|---|---|---|---|---|
| 1 | 0-3 meses | | R$ | |
| 2 | 3-6 meses | | R$ | |
| 3 | 6-12 meses | | R$ | |

E a lista igualmente importante: **o que NÃO fazer agora, e por quê.**

---

## Fase 5 — Devolutiva e mobilização (dias 76-90)

### Estrutura do relatório

1. **Sumário executivo** — 1 página que funciona sozinha
2. **Situação encontrada** — fatos e dados, sem juízo de valor
3. **Avaliação de maturidade** — com evidências
4. **Oportunidades quantificadas** — priorizadas
5. **Roadmap de 12 meses**
6. **O que não fazer agora**
7. **Condições para o sucesso** — o que a organização precisa prover
8. **Governança proposta**
9. **Anexos** — metodologia, definições operacionais, limitações

### Devolutiva difícil

Se o achado central for desconfortável — o problema é a própria gestão, os indicadores reportados não são confiáveis, a meta contratada é inatingível — prepare a conversa com cuidado. Roteiro em `guia-de-prompts/07`, seção 7.8, e agente `consultor-mudanca`.

**Princípio:** o objetivo não é ter razão, é que a organização aja. Mas omitir um achado material por conveniência comercial é o começo do fim da sua credibilidade.

### Mobilização

Um diagnóstico que termina em relatório não gerou valor. Feche com:

- **Governança:** comitê, frequência, participantes, pauta
- **Primeiros três projetos** com Belt nomeado, charter esboçado e data de início
- **Indicadores do programa** e quem os acompanha
- **Formação necessária** e quando começa
- **Próximo marco:** data em que vocês se reúnem para avaliar o avanço

E a pergunta que fecha a apresentação: **o que acontece na segunda-feira?**

---

## Erros que arruínam um diagnóstico

| Erro | Consequência |
|---|---|
| Agenda 100% preenchida | Não sobra tempo para o que você não previu — que é onde estão os melhores achados |
| Aceitar os indicadores do cliente sem verificar | Todo o diagnóstico fica sobre base falsa |
| Ficar na sala | Diagnóstico de PowerPoint, sem contato com a operação |
| Notas de maturidade infladas | O roadmap parte de um nível que não existe |
| Roadmap maior que a capacidade de execução | Nada é concluído; o programa perde credibilidade em 6 meses |
| Omitir achado desconfortável | Você perde a autoridade para tudo o que disser depois |
| Terminar em relatório, sem mobilização | O documento vira arquivo |
