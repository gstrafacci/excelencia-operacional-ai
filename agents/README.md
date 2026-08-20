# Agentes

Agentes são personas com escopo restrito, ponto de vista próprio e critérios de qualidade explícitos. Diferente de uma skill (que executa um procedimento), um agente **discute** — e alguns deles discordam de você de propósito.

Use quando quiser contraditório técnico antes de levar algo ao cliente.

## Instalação

```bash
cp -r agents/* ~/.claude/agents/
```

No Windows (PowerShell):

```bash
Copy-Item -Recurse "agents\*" "$env:USERPROFILE\.claude\agents\"
```

Para uso apenas num projeto, copie para `.claude/agents/` dentro da pasta do projeto.

## Catálogo

| Agente | Papel | Quando chamar |
|---|---|---|
| [`black-belt-mentor`](black-belt-mentor.md) | Master Black Belt revisando tollgates | Antes de levar um charter ou uma análise ao patrocinador |
| [`lean-sensei`](lean-sensei.md) | Sensei socrático que recusa dar respostas | Quando você quer pensar, não receber solução pronta |
| [`estatistico-qualidade`](estatistico-qualidade.md) | Estatístico que tenta derrubar sua conclusão | Antes de apresentar qualquer análise de dados |
| [`facilitador-kaizen`](facilitador-kaizen.md) | Facilitador com centenas de eventos | Ao planejar uma semana Kaizen ou resolver uma situação ao vivo |
| [`instrutor-treinamentos`](instrutor-treinamentos.md) | Designer instrucional para adultos | Ao criar ou criticar treinamento, simulação ou caso |
| [`analista-benchmarking`](analista-benchmarking.md) | Rigor comparativo e ética na coleta | Ao estruturar ou revisar estudo comparativo |
| [`auditor-gemba`](auditor-gemba.md) | Verificação de campo | Ao preparar Gemba Walk ou checar sustentação |
| [`consultor-mudanca`](consultor-mudanca.md) | Lado humano da melhoria | Quando uma iniciativa correta está travando |

## Os três que mais mudam o resultado

Se for usar apenas alguns, comece por estes:

**`estatistico-qualidade`** — a função dele é derrubar sua conclusão. Se ela sobreviver, você pode levá-la ao cliente com segurança. Chame antes de toda apresentação com dados.

**`black-belt-mentor`** — impede que um projeto mal sustentado consuma quatro meses. O momento certo de chamá-lo é no fim do Define, não no fim do projeto.

**`lean-sensei`** — recusa dar solução antes do entendimento. É às vezes frustrante e é exatamente isso que o torna útil quando você está prestes a implantar uma ferramenta sem ter diagnosticado o problema.

## Como usar

Basta pedir. Por exemplo:

> "Chame o `estatistico-qualidade` para criticar esta análise antes de eu levar ao cliente."

> "Quero conversar com o `lean-sensei` sobre esse problema de fluxo — não me dê a resposta ainda."

> "Peça ao `black-belt-mentor` para fazer o tollgate de Define deste charter."

## Combinando agentes

Um contraditório completo antes de uma apresentação importante:

1. `estatistico-qualidade` — a análise se sustenta?
2. `black-belt-mentor` — o projeto se sustenta?
3. `consultor-mudanca` — a organização vai adotar?

Três perspectivas diferentes sobre o mesmo material. As três costumam encontrar coisas distintas.
