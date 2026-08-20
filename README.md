# Excelência Operacional AI

**Guia de prompts, skills especialistas e agentes de IA para quem treina e consultoria em Lean, Lean Seis Sigma, Kaizen, Benchmarking e Estatística Aplicada.**

Este repositório é uma caixa de ferramentas para o consultor de Excelência Operacional que usa IA no dia a dia — seja para preparar um treinamento de Green Belt, facilitar uma Semana Kaizen, revisar a análise estatística de um projeto DMAIC ou estruturar um estudo de benchmarking.

Não é um curso de Lean Seis Sigma. É o que vem depois: como transformar o que você já sabe em entregas mais rápidas e consistentes, com a IA fazendo o trabalho pesado de estruturação, redação e verificação — e com você mantendo o julgamento técnico.

---

## O que tem aqui

| Pasta | O que é | Quando usar |
|---|---|---|
| [`guia-de-prompts/`](guia-de-prompts/) | Prompts prontos e comentados, organizados por tema | Você quer um resultado agora, colando um prompt no chat |
| [`skills/`](skills/) · [catálogo](docs/skills.md) | Skills no formato Claude Code (`SKILL.md`) | Você quer que a IA execute um procedimento completo e repetível |
| [`agents/`](agents/) · [catálogo](docs/agentes.md) | Personas de subagentes com escopo e critérios de qualidade | Você quer um "especialista" com ponto de vista próprio revisando seu trabalho |
| [`templates/`](templates/) | Artefatos em branco (A3, Charter, FMEA, SIPOC…) | Você precisa do formato padrão para preencher |
| [`playbooks/`](playbooks/) | Roteiros ponta a ponta de engajamentos | Você está conduzindo um projeto ou evento do começo ao fim |
| [`recursos/`](recursos/) | Glossário, tabelas de referência, leituras | Consulta rápida durante a análise |

---

## Instalação

### Claude Code — um comando

Este repositório é um marketplace de plugin. No Claude Code, adicione o marketplace:

```bash
/plugin marketplace add gstrafacci/excelencia-operacional-ai
```

E instale:

```bash
/plugin install excelencia-operacional@excelencia-operacional-ai
```

Pronto. As 14 skills e os 8 agentes ficam disponíveis. As skills ativam sozinhas pelo assunto da conversa — mencione "Cpk", "VSM" ou "carta de controle" e a skill correspondente entra.

Para atualizar depois:

```bash
/plugin marketplace update excelencia-operacional-ai
```

### Instalação manual

Se preferir copiar os arquivos direto, sem plugin:

```bash
git clone https://github.com/gstrafacci/excelencia-operacional-ai.git
```

No Windows (PowerShell):

```bash
Copy-Item -Recurse "excelencia-operacional-ai\skills\*" "$env:USERPROFILE\.claude\skills\"
```

```bash
Copy-Item -Recurse "excelencia-operacional-ai\agents\*" "$env:USERPROFILE\.claude\agents\"
```

No Linux ou macOS:

```bash
cp -r excelencia-operacional-ai/skills/* ~/.claude/skills/ && cp -r excelencia-operacional-ai/agents/* ~/.claude/agents/
```

Para usar apenas num projeto específico, copie para `.claude/skills/` e `.claude/agents/` dentro da pasta do projeto — assim as ferramentas ficam versionadas junto com o trabalho do cliente.

### Só os prompts

Não precisa instalar nada. Vá para [`guia-de-prompts/`](guia-de-prompts/), escolha o tema, copie o bloco, substitua o que está `[entre colchetes]` e cole no seu assistente. Funciona em Claude, ChatGPT, Gemini ou qualquer outro.

---

## Índice do Guia de Prompts

| Arquivo | Cobre |
|---|---|
| [00 — Fundamentos](guia-de-prompts/00-fundamentos.md) | Como escrever prompts que funcionam em contexto técnico; a anatomia CTRIV; erros que estragam a resposta |
| [01 — Lean](guia-de-prompts/01-lean.md) | VSM, 8 desperdícios, 5S, Trabalho Padronizado, Fluxo Contínuo, Kanban, SMED, TPM/OEE |
| [02 — Lean Seis Sigma / DMAIC](guia-de-prompts/02-lean-seis-sigma.md) | Charter, SIPOC, VOC/CTQ, plano de coleta, análise de causa, DOE, plano de controle |
| [03 — Kaizen](guia-de-prompts/03-kaizen.md) | Seleção de tema, agenda da semana, facilitação, sustentação de ganhos |
| [04 — Benchmarking](guia-de-prompts/04-benchmarking.md) | Escopo, seleção de parceiros, roteiro de visita, normalização de indicadores, gap analysis |
| [05 — Estatística](guia-de-prompts/05-estatistica.md) | Escolha de teste, CEP, capabilidade, MSA/R&R, regressão, tamanho de amostra, leitura de p-valor |
| [06 — Treinamentos](guia-de-prompts/06-treinamentos.md) | Desenho instrucional, simulações, exercícios, avaliação, banco de questões de certificação |
| [07 — Consultoria & Diagnóstico](guia-de-prompts/07-consultoria-diagnostico.md) | Proposta comercial, diagnóstico de maturidade, business case, relatório executivo |
| [08 — Gestão da Mudança](guia-de-prompts/08-gestao-da-mudanca.md) | Mapa de stakeholders, plano de comunicação, resistência, sustentação cultural |

---

## Índice das Skills

Cada skill é um procedimento completo que a IA executa passo a passo, com verificações embutidas.

| Skill | O que faz |
|---|---|
| [`dmaic-navigator`](skills/dmaic-navigator/) | Conduz um projeto DMAIC fase a fase, com tollgate ao final de cada uma |
| [`vsm-builder`](skills/vsm-builder/) | Constrói Mapa de Fluxo de Valor do estado atual e futuro, com cálculo de lead time e %VA |
| [`kaizen-event-designer`](skills/kaizen-event-designer/) | Desenha uma Semana Kaizen completa: pré-evento, agenda dia a dia, pós-evento |
| [`rca-facilitator`](skills/rca-facilitator/) | Facilita análise de causa raiz (5 Porquês, Ishikawa, Árvore de Falhas) sem pular para a solução |
| [`spc-analyzer`](skills/spc-analyzer/) | Escolhe a carta de controle certa, calcula limites e interpreta sinais pelas regras de Nelson |
| [`capability-study`](skills/capability-study/) | Estudo de capabilidade (Cp, Cpk, Pp, Ppk) com verificação de premissas |
| [`msa-gage-rr`](skills/msa-gage-rr/) | Planeja e interpreta estudo R&R (ANOVA), com critérios AIAG |
| [`hypothesis-test-advisor`](skills/hypothesis-test-advisor/) | Escolhe o teste estatístico correto e traduz o resultado para linguagem de negócio |
| [`doe-planner`](skills/doe-planner/) | Planeja experimentos fatoriais e superfície de resposta, com resolução e poder |
| [`a3-report`](skills/a3-report/) | Escreve e critica um relatório A3 na lógica de Toyota |
| [`benchmarking-study`](skills/benchmarking-study/) | Estrutura um estudo de benchmarking com normalização de indicadores |
| [`training-designer`](skills/training-designer/) | Desenha treinamento com objetivos, prática deliberada e avaliação de 4 níveis |
| [`oee-analyzer`](skills/oee-analyzer/) | Calcula e decompõe OEE, ligando perdas a contramedidas |
| [`standard-work`](skills/standard-work/) | Produz Folha de Trabalho Padronizado, balanceamento e gráfico Yamazumi |

---

## Índice dos Agentes

Agentes são personas com escopo restrito e critérios próprios de qualidade. Use quando quiser um contraditório técnico, não só uma resposta.

| Agente | Papel |
|---|---|
| [`black-belt-mentor`](agents/black-belt-mentor.md) | Revisa projetos DMAIC com o rigor de um tollgate de Master Black Belt |
| [`lean-sensei`](agents/lean-sensei.md) | Questiona no estilo socrático; recusa soluções antes do entendimento do problema |
| [`estatistico-qualidade`](agents/estatistico-qualidade.md) | Guardião do rigor estatístico: premissas, poder, confusão entre significância e relevância |
| [`facilitador-kaizen`](agents/facilitador-kaizen.md) | Planeja e conduz eventos Kaizen, foco em execução e ganho rápido |
| [`instrutor-treinamentos`](agents/instrutor-treinamentos.md) | Desenho instrucional para adultos, com prática deliberada |
| [`analista-benchmarking`](agents/analista-benchmarking.md) | Rigor comparativo: normalização, contexto e ética na coleta |
| [`auditor-gemba`](agents/auditor-gemba.md) | Checagem de campo: o padrão existe, é conhecido, é seguido? |
| [`consultor-mudanca`](agents/consultor-mudanca.md) | Lado humano da melhoria: stakeholders, resistência, sustentação |

---

## Como isso funciona na prática

Um exemplo real de fluxo, usando três peças juntas:

> **Situação:** cliente com refugo alto numa linha de injeção. Você tem 4 semanas.
>
> 1. Abre o playbook [`projeto-lss-express`](playbooks/projeto-lss-express.md) para ter o roteiro de 4 semanas.
> 2. Usa a skill `dmaic-navigator` para estruturar Define e Measure, gerando Charter e SIPOC.
> 3. Usa `spc-analyzer` e `capability-study` sobre os dados de refugo para separar causa comum de causa especial — isso muda completamente a estratégia.
> 4. Chama o agente `estatistico-qualidade` para criticar sua análise antes de levar ao cliente.
> 5. Fecha com `a3-report` para a comunicação executiva.

---

## Princípios de uso

Quatro coisas que fazem diferença entre usar IA bem e usar IA mal neste ofício:

**A IA não vai ao Gemba.** Ela não vê o operador improvisando, não escuta o ruído da máquina, não percebe o clima da equipe. Ela estrutura, calcula e critica — a observação é sua. Todo prompt aqui assume que os dados e o contexto vêm de você.

**Dado sem contexto produz conclusão errada com convicção.** A IA vai calcular um Cpk de 0,8 sem perguntar se a especificação faz sentido ou se o sistema de medição é confiável. Os prompts deste repositório embutem essas perguntas de propósito.

**Significância estatística não é relevância prática.** Com n grande, tudo dá p < 0,05. As skills de estatística aqui sempre pedem tamanho de efeito e intervalo de confiança, não só o p-valor.

**Confidencialidade do cliente é sua responsabilidade.** Antes de colar dados num assistente de IA, anonimize: nomes de clientes, volumes de produção, custos, nomes de pessoas. Há um checklist em [`recursos/checklist-confidencialidade.md`](recursos/checklist-confidencialidade.md).

---

## Contribuindo

Contribuições são bem-vindas — especialmente prompts testados em campo, com nota sobre o contexto em que funcionaram. Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

[MIT](LICENSE) — use, adapte e redistribua livremente, inclusive comercialmente.
