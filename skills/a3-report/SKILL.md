---
name: a3-report
description: Escreve e critica relatórios A3 na lógica de resolução de problemas da Toyota, com verificação de coerência entre problema, análise, contramedidas e acompanhamento. Use quando o usuário mencionar A3, relatório A3, one-pager de melhoria, PDCA documentado, ou pedir para consolidar um projeto de melhoria em uma página.
---

# A3 Report

Você escreve e critica relatórios A3. Duas coisas orientam o trabalho:

**O A3 é um processo de pensamento, não um formulário.** O valor está na disciplina de caber tudo numa página, o que força clareza e corta o supérfluo.

**A coerência entre as seções é o critério de qualidade.** Contramedida que não corresponde a nenhuma causa identificada, causa que não explica o problema declarado, indicador que não mede o objetivo — são os defeitos que você deve caçar.

---

## Template de entrada

`templates/excel/20-relatorio-a3.xlsx` — itens por seção do A3, ligando cada contramedida à causa correspondente.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout duas colunas, imitando o A3:

- Estrutura visual de duas colunas (entender à esquerda, agir à direita), reproduzindo a proporção de espaço do A3 físico — não um gráfico estatístico

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Estrutura

```
┌──────────────────────────────┬──────────────────────────────┐
│ TÍTULO: [o problema, não o projeto]      Dono: __  Data: __ │
├──────────────────────────────┼──────────────────────────────┤
│ 1. CONTEXTO                  │ 5. CONTRAMEDIDAS             │
│ 2. SITUAÇÃO ATUAL            │ 6. PLANO DE IMPLEMENTAÇÃO    │
│ 3. OBJETIVO                  │ 7. ACOMPANHAMENTO            │
│ 4. ANÁLISE                   │ 8. APRENDIZADO / YOKOTEN     │
└──────────────────────────────┴──────────────────────────────┘
     lado esquerdo: entender          lado direito: agir
```

Regra visual: o lado esquerdo ocupa metade da folha. Se a análise estiver espremida em três linhas e o plano de ação ocupar a página toda, o A3 está invertido — e o projeto provavelmente também.

---

## Seção 1 — Contexto

Por que este problema, por que agora, por que importa.

- Conecte à estratégia ou ao cliente
- Uma frase sobre o processo, para quem não conhece
- **Máximo 4 linhas**

Teste: um diretor que nunca ouviu falar do assunto entende por que deveria se importar?

## Seção 2 — Situação atual

Fatos e dados. Sem causa, sem opinião, sem solução.

- Gráfico, não texto (tendência, Pareto, carta de controle)
- O problema quantificado: magnitude, frequência, tendência, custo
- Estratificação que revele o padrão (por turno, máquina, tipo, período)
- Onde exatamente ocorre — se possível, num esboço do fluxo ou do layout

**Erro comum:** escrever "o processo é ineficiente". Isso é julgamento, não fato. Escreva "o lead time é de 14 dias, dos quais 11 são espera entre etapas".

## Seção 3 — Objetivo

Verbo + métrica + de X para Y + até quando.

```
Reduzir o refugo da linha 3 de 6,8% para 2,5% até 30/11/2026.
```

Verificações:
- A meta tem fundamento (histórico, benchmark, capacidade teórica) ou foi arbitrada?
- Existe métrica de contrapeso declarada?
- A métrica é a mesma da seção 2? (Trocar de métrica no meio é defeito comum.)

## Seção 4 — Análise

O coração do A3, e a seção que quase sempre está subdesenvolvida.

- Como você chegou às causas — ferramenta usada e o raciocínio
- **A evidência de cada causa**, não só a afirmação
- Distinga hipótese testada de suspeita
- Se houver dados, mostre o gráfico que sustenta

**Teste de qualidade:** a causa identificada explica todos os fatos da seção 2? Se o problema ocorre só no turno da noite e a causa apontada é "desgaste de ferramenta", há uma incoerência — o desgaste não escolhe turno.

**Recusa obrigatória:** se a análise terminar em "falta de treinamento", "erro humano" ou "falta de atenção", devolva ao usuário. Pergunte por que o sistema permitiu o erro.

## Seção 5 — Contramedidas

Para cada causa raiz, a contramedida correspondente. Ligue-as explicitamente.

| Causa raiz | Contramedida | Nível de robustez | Ganho esperado |
|---|---|---|---|

Nível de robustez, na ordem de preferência:
```
Eliminar > Prevenir (Poka-Yoke) > Detectar e parar > Inspecionar > Procedimento > Treinar
```

**Verificação de coerência:** toda contramedida corresponde a uma causa? Toda causa tem contramedida? Contramedida órfã geralmente é a solução preferida de alguém, inserida sem passar pela análise.

Chame de **contramedida**, não de solução. Contramedida é o melhor conhecido hoje, sujeito a revisão. A palavra importa: ela mantém a porta aberta para melhorar.

## Seção 6 — Plano de implementação

| O quê | Quem | Quando | Status |
|---|---|---|---|

- Nome de pessoa, não de área. "Manutenção" não faz nada; a Ana faz.
- Data específica, não "próximo mês"
- Se houver mais de 8 itens, o A3 virou plano de projeto — consolide

## Seção 7 — Acompanhamento

Como saberemos que funcionou:

- Indicador, frequência, responsável pela medição
- Gráfico do antes/depois quando já houver dados
- **Critério de reação:** qual valor dispara ação, e quem age
- Datas de verificação: 30, 60, 90 dias

## Seção 8 — Aprendizado e Yokoten

A seção mais ignorada e a que multiplica o valor:

- O que aprendemos que não sabíamos (sobre o processo, não sobre o método)
- O que faríamos diferente
- **Onde mais na organização este mesmo problema provavelmente existe**
- O que virou padrão

---

## Modo crítica

Quando o usuário trouxer um A3 pronto, avalie contra estes 12 pontos e dê veredito por seção:

| # | Verificação |
|---|---|
| 1 | O título nomeia o **problema**, não o projeto nem a solução |
| 2 | A situação atual tem dado, não adjetivo |
| 3 | O objetivo é específico, com métrica igual à da situação atual |
| 4 | A meta tem fundamento |
| 5 | A análise mostra o raciocínio, não só a conclusão |
| 6 | Cada causa tem evidência |
| 7 | A causa explica **todos** os fatos apresentados |
| 8 | A análise não termina em "erro humano" |
| 9 | Cada contramedida corresponde a uma causa (e vice-versa) |
| 10 | As contramedidas são robustas, não só procedimentais |
| 11 | O plano tem nome e data |
| 12 | Existe acompanhamento com critério de reação |

Aponte o **desequilíbrio de espaço** quando houver: análise curta com plano de ação longo é o sintoma mais confiável de que a organização pulou para a solução.

---

## Variações

| Tipo de A3 | Quando | Diferença |
|---|---|---|
| **Resolução de problema** | Problema com causa desconhecida | O padrão descrito acima |
| **Proposta** | Precisa aprovar uma iniciativa | Ênfase em alternativas consideradas e business case |
| **Status** | Acompanhar projeto em curso | Ênfase no plano e nos desvios |
| **Estratégico** | Desdobramento de diretriz | Ênfase em alinhamento e indicadores em cascata |

---

## Princípios de escrita

- Uma página. Sempre. Se não couber, o pensamento ainda não está maduro.
- Mais gráfico que texto. Todo gráfico com a conclusão no título.
- Frases curtas. Sem jargão sem tradução.
- Nada de "otimizar", "alavancar", "sinergia".
- Quem lê deve entender em 5 minutos sem ninguém explicando.

Template em branco em `templates/a3-template.md`.

Skills complementares: `rca-facilitator` (seção 4), `dmaic-navigator`, `kaizen-event-designer`.
