# 00 — Fundamentos: como escrever prompts em contexto técnico

Antes dos prompts prontos, vale entender por que alguns funcionam e outros produzem texto genérico bonito e inútil. Em Excelência Operacional o risco não é a IA "não responder" — é ela responder com confiança algo que não se sustenta no chão de fábrica.

---

## A anatomia CTRIV

Todo prompt bom neste ofício tem cinco partes. Não precisa da sigla, precisa dos elementos.

**C — Contexto.** Setor, processo, volume, maturidade da organização, o que já foi tentado. Sem isso a IA responde para uma fábrica genérica que não existe.

**T — Tarefa.** O verbo exato. "Analise" é vago. "Liste as 5 causas mais prováveis, ordenadas por probabilidade, com o dado que confirmaria cada uma" é acionável.

**R — Referencial.** Qual metodologia deve guiar a resposta. DMAIC? Lean clássico? TPM? Se você não disser, a IA mistura tudo e produz uma sopa de siglas.

**I — Insumos.** Os dados reais. Números, medições, histórico. Cole a tabela. Diga o tamanho da amostra, o período, como foi medido.

**V — Verificação.** O que a IA deve checar antes de concluir, e o que ela deve dizer quando não tiver base. Esta é a parte que quase todo mundo esquece e é a que mais melhora a resposta.

### Comparação

**Prompt fraco:**

```text
Como reduzir refugo na injeção plástica?
```

Resposta: uma lista genérica de boas práticas que você já conhece.

**Prompt com CTRIV:**

```text
CONTEXTO: Injetora de 250t produzindo carcaça de eletrodoméstico em PP com
carga mineral. Turno único, 3 operadores, molde de 4 cavidades, ciclo 42s.
Refugo médio de 6,8% nos últimos 3 meses (meta: 2%). Já tentaram trocar o
lote de matéria-prima e ajustar temperatura de barril — sem efeito duradouro.

TAREFA: Gere hipóteses de causa raiz priorizadas, e para cada uma indique
qual dado específico eu deveria coletar no Gemba para confirmá-la ou
descartá-la em até 3 dias.

REFERENCIAL: DMAIC, fase Analyze. Use lógica de causa-e-efeito (6M), não
lista de boas práticas.

INSUMOS: Distribuição dos defeitos por tipo nos últimos 90 dias —
rechupe 41%, rebarba 27%, mancha/queimado 18%, dimensional 9%, outros 5%.
Refugo por cavidade: cav1 3,1% / cav2 2,9% / cav3 12,4% / cav4 8,8%.

VERIFICAÇÃO: Antes de concluir, comente o que os dados por cavidade sugerem
sobre a natureza do problema. Se alguma hipótese exigir dado que eu não
forneci, diga explicitamente o que falta em vez de assumir.
```

A diferença: no segundo caso, a assimetria entre cavidades é um sinal forte que muda toda a investigação — e a IA só consegue usar isso se você der o dado.

---

## Sete erros que estragam a resposta

**1. Pedir solução antes do diagnóstico.** "Me dê um plano de ação para reduzir setup" pula a etapa onde está o valor. Peça primeiro a decomposição do setup em interno/externo, com dados.

**2. Omitir o tamanho da amostra.** "A média subiu de 12 para 14" — com n=5 ou n=500? A conclusão é oposta. Sempre informe n.

**3. Aceitar a primeira resposta.** A segunda pergunta é onde mora o valor: "Quais dessas causas você descartaria se eu te dissesse que o problema só ocorre no turno da noite?"

**4. Não pedir o contraditório.** Peça explicitamente: "Agora argumente contra sua própria conclusão. Qual seria a explicação alternativa mais forte?"

**5. Deixar a IA inventar dados.** Se você não deu o número, e ela apresentou um número, ele é ficção. Instrua: "Não estime valores que eu não forneci; marque como `[DADO NECESSÁRIO]`."

**6. Confundir ferramenta com objetivo.** "Faça um Ishikawa" produz um Ishikawa. "Descubra por que o problema ocorre, usando Ishikawa se for a ferramenta adequada" produz entendimento.

**7. Ignorar o sistema de medição.** Antes de qualquer análise de variação, a pergunta é: quanto dessa variação é do processo e quanto é do jeito de medir? Nenhum modelo de IA vai levantar isso sozinho.

---

## Cinco frases que melhoram quase qualquer prompt técnico

Cole ao final do seu prompt conforme a necessidade:

```text
Antes de responder, liste as premissas que você precisou assumir. Se alguma
delas for crítica para a conclusão, me pergunte em vez de assumir.
```

```text
Marque como [DADO NECESSÁRIO] tudo que eu não forneci e que seria preciso
para sustentar a conclusão. Não estime.
```

```text
Separe explicitamente o que é fato (veio dos meus dados), o que é inferência
(sua dedução) e o que é hipótese (precisa ser testada).
```

```text
Agora critique sua própria resposta: qual é o ponto mais frágil dela e o que
me faria mudar de conclusão?
```

```text
Traduza a conclusão técnica para uma frase que o Diretor de Operações
entenda, sem jargão estatístico, dizendo o que ele deve decidir.
```

---

## Modo diálogo vs. modo entrega

Duas formas distintas de trabalhar, e misturar as duas é o que gera frustração.

**Modo diálogo** — você está pensando. Quer contraditório, hipóteses, provocação. Prompts curtos, muitas iterações. Use os agentes (`lean-sensei`, `estatistico-qualidade`) aqui.

**Modo entrega** — você já sabe o que quer e precisa do artefato pronto: A3, charter, apostila, relatório. Prompts longos, muito contexto, uma iteração grande. Use as skills e templates aqui.

Comece sempre em modo diálogo. Entregar rápido uma solução para o problema errado é a falha mais cara em consultoria.

---

## Estrutura de sessão recomendada

Para um problema de verdade, uma sessão produtiva costuma ter esta forma:

1. **Enquadramento** — descreva a situação e peça que a IA reformule o problema com as próprias palavras. Se a reformulação estiver errada, seu contexto está incompleto.
2. **Divergência** — gere hipóteses amplas, sem filtrar.
3. **Priorização** — force a escolha: "Quais 3 investigar primeiro, e por quê?"
4. **Plano de verificação** — qual dado confirma ou refuta cada hipótese.
5. **Contraditório** — chame um agente crítico antes de fechar.
6. **Entrega** — só agora gere o artefato.

Pular direto do passo 1 para o 6 é o padrão mais comum de uso de IA. E é onde ela mais decepciona.

---

## Uma nota sobre confidencialidade

Dados de cliente colados num assistente de IA saem do seu controle. Antes de colar:

- Troque nomes de empresa por "Cliente A"
- Escalone volumes e custos por um fator (mantendo as proporções — a análise não muda)
- Remova nomes de pessoas
- Remova identificação de produto quando for informação competitiva

O checklist completo está em [`recursos/checklist-confidencialidade.md`](../recursos/checklist-confidencialidade.md).

---

Próximo: [01 — Lean](01-lean.md)
