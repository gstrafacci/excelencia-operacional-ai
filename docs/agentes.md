# Agentes

Agentes são personas com escopo restrito, ponto de vista próprio e critérios de qualidade explícitos. Diferente de uma skill (que executa um procedimento), um agente **discute** — e alguns deles discordam de você de propósito. Quando a análise de um agente envolver dado quantitativo, ela também sai no formato de painel executivo — ver [`recursos/padrao-de-saida-executiva.md`](../recursos/padrao-de-saida-executiva.md).

Use quando quiser contraditório técnico antes de levar algo ao cliente.

## Instalação

Vêm junto com as skills, no mesmo plugin:

```bash
/plugin marketplace add gstrafacci/excelencia-operacional-ai
```

```bash
/plugin install excelencia-operacional@excelencia-operacional-ai
```

Detalhes e método manual no [README principal](../README.md#instalação).

## Catálogo

| Agente | Papel | Quando chamar |
|---|---|---|
| [`black-belt-mentor`](../agents/black-belt-mentor.md) | Master Black Belt revisando tollgates | Antes de levar um charter ou uma análise ao patrocinador |
| [`lean-sensei`](../agents/lean-sensei.md) | Sensei socrático que recusa dar respostas | Quando você quer pensar, não receber solução pronta |
| [`estatistico-qualidade`](../agents/estatistico-qualidade.md) | Estatístico que tenta derrubar sua conclusão | Antes de apresentar qualquer análise de dados |
| [`facilitador-kaizen`](../agents/facilitador-kaizen.md) | Facilitador com centenas de eventos | Ao planejar uma semana Kaizen ou resolver uma situação ao vivo |
| [`instrutor-treinamentos`](../agents/instrutor-treinamentos.md) | Designer instrucional para adultos | Ao criar ou criticar treinamento, simulação ou caso |
| [`analista-benchmarking`](../agents/analista-benchmarking.md) | Rigor comparativo e ética na coleta | Ao estruturar ou revisar estudo comparativo |
| [`auditor-gemba`](../agents/auditor-gemba.md) | Verificação de campo | Ao preparar Gemba Walk ou checar sustentação |
| [`consultor-mudanca`](../agents/consultor-mudanca.md) | Lado humano da melhoria | Quando uma iniciativa correta está travando |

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

## Escrevendo os seus

Um arquivo `.md` dentro de `agents/`, com frontmatter YAML onde o `name` é idêntico ao nome do arquivo (sem a extensão):

```yaml
---
name: nome-do-agente
description: Papel do agente. Use quando [situação]. Dispara em "[frase típica]".
---
```

Um agente tem **ponto de vista**, não só competência. Ele deve ter uma convicção central declarada, recusar coisas explicitamente, ter frases prontas para situações típicas e saber quando o próprio método não se aplica. Agente que só responde bem não acrescenta nada além do assistente padrão.
