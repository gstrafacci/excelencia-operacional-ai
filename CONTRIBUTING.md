# Contribuindo

Contribuições são bem-vindas — especialmente prompts testados em campo, com nota sobre o contexto em que funcionaram.

## O que é mais valioso

**Prompts testados.** Um prompt que você usou num projeto real vale mais que dez teoricamente bons. Diga em que contexto funcionou e o que precisou ajustar.

**Correções técnicas.** Fórmula errada, constante incorreta, interpretação equivocada de um critério. Abra uma issue ou um PR direto.

**Casos de uso.** Como você combinou skills, prompts e agentes para resolver um problema específico.

**Adaptações setoriais.** O conteúdo aqui é majoritariamente de manufatura. Adaptações para serviços, saúde, logística ou administrativo são muito bem-vindas.

**Traduções.** Especialmente para espanhol e inglês.

## Padrão de qualidade

Antes de abrir um PR, verifique:

- [ ] O conteúdo é acionável, não genérico
- [ ] Prompts incluem verificação — o que a IA deve checar antes de concluir
- [ ] Afirmações técnicas estão corretas e, quando aplicável, com a fonte
- [ ] Nenhum dado real de cliente, empresa ou pessoa aparece nos exemplos
- [ ] O texto está em português do Brasil, direto, sem jargão de consultoria
- [ ] Links internos funcionam

## Como escrever prompts para este repositório

Siga o padrão dos existentes:

```text
CONTEXTO
[o que o usuário preenche entre colchetes]

TAREFA
[verbo específico, não "analise"]

REFERENCIAL
[qual metodologia guia a resposta]

INSUMOS
[dados reais]

VERIFICAÇÃO
[o que a IA deve checar; o que fazer quando faltar dado]
```

A seção de verificação é o que separa um prompt bom de um genérico. Inclua sempre.

Prompts longos funcionam melhor que curtos neste domínio. Não encurte por estética.

## Como escrever skills

Formato: pasta com `SKILL.md`, frontmatter YAML com `name` e `description`.

A `description` determina quando a skill é ativada. Escreva-a listando os **termos que o usuário usaria** ao falar do assunto, não o que a skill faz internamente:

```yaml
---
name: nome-da-skill
description: O que faz. Use quando o usuário mencionar [termo 1], [termo 2], [termo 3], ou pedir [situação].
---
```

No corpo, inclua sempre:
- A regra ou premissa que governa o procedimento
- A sequência, quando a ordem importar
- Os erros que a skill deve sinalizar sem ser perguntada
- O formato de entrega

## Como escrever agentes

Um agente tem **ponto de vista**, não só competência. Ele deve:
- Ter uma convicção central declarada
- Recusar coisas explicitamente
- Ter frases prontas para situações típicas
- Saber quando o próprio método não se aplica

Agente que só responde bem não acrescenta nada além do assistente padrão.

## Processo

1. Faça um fork
2. Crie um branch descritivo (`prompts/dfss`, `fix/constante-d2`, `skill/vsm-servicos`)
3. Faça a alteração
4. Abra o PR explicando o contexto: onde você usou isso e o que aconteceu

Para mudanças grandes, abra uma issue antes para conversarmos.

## Código de conduta

Discussão técnica é bem-vinda e desejável. Ataque a ideia, nunca a pessoa. Divergência sobre método é normal neste campo — Lean e Seis Sigma têm escolas com visões diferentes, e o repositório se beneficia disso desde que a discussão seja substantiva.

## Licença

Ao contribuir, você concorda que sua contribuição será licenciada sob a [MIT](LICENSE).
