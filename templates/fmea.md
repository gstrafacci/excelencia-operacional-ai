# FMEA — Análise de Modos de Falha e Efeitos

**Tipo:** ☐ Processo (PFMEA) ☐ Produto (DFMEA) ☐ Sistema ☐ **Da solução** _(o que pode dar errado com a própria melhoria)_

**Processo/Produto:** _______________________ · **Equipe:** _______________________
**Data:** __/__/____ · **Revisão:** ___ · **Próxima revisão:** __/__/____

---

## Matriz

| # | Etapa / Função | Modo de falha potencial | Efeito potencial | **S** | Causa potencial | **O** | Controle atual de prevenção | Controle atual de detecção | **D** | **RPN** | Ação recomendada | Dono | Prazo | S | O | D | RPN novo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | | | | | | | | | |
| 2 | | | | | | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | | | | | | |
| 4 | | | | | | | | | | | | | | | | | |
| 5 | | | | | | | | | | | | | | | | | |

`RPN = S × O × D`

---

## Escalas

### Severidade (S) — gravidade do EFEITO

| Nota | Critério |
|---|---|
| 10 | Risco de segurança ou não conformidade regulatória, sem aviso |
| 9 | Risco de segurança ou regulatória, com aviso |
| 8 | Perda da função primária — produto inoperante |
| 7 | Degradação da função primária |
| 6 | Perda de função secundária |
| 5 | Degradação de função secundária |
| 4 | Aparência ou ruído — percebido pela maioria dos clientes |
| 3 | Aparência ou ruído — percebido por muitos |
| 2 | Aparência ou ruído — percebido por poucos |
| 1 | Sem efeito perceptível |

### Ocorrência (O) — frequência da CAUSA

| Nota | Critério | Taxa aproximada |
|---|---|---|
| 10 | Muito alta — inevitável | ≥ 1 em 10 |
| 9 | | 1 em 20 |
| 8 | Alta — falhas frequentes | 1 em 50 |
| 7 | | 1 em 100 |
| 6 | Moderada — falhas ocasionais | 1 em 500 |
| 5 | | 1 em 2.000 |
| 4 | | 1 em 10.000 |
| 3 | Baixa — poucas falhas | 1 em 100.000 |
| 2 | | 1 em 1.000.000 |
| 1 | Remota — improvável | < 1 em 1.500.000 |

### Detecção (D) — capacidade de DETECTAR antes do cliente

| Nota | Critério |
|---|---|
| 10 | Nenhum controle; ou o controle não detecta |
| 9 | Detecção muito remota; inspeção visual aleatória |
| 8 | Inspeção visual 100% |
| 7 | Inspeção visual dupla |
| 6 | Controle por carta / medição por amostragem |
| 5 | Medição 100% após o processo |
| 4 | Detecção no posto, com medição |
| 3 | Detecção no posto, com dispositivo automático |
| 2 | Dispositivo de detecção que impede a passagem da peça |
| 1 | **Poka-Yoke — a falha não pode ocorrer** |

---

## Critérios de priorização

Não priorize apenas pelo RPN. A ordem correta:

1. **Severidade 9 ou 10** — ação obrigatória, independentemente de O e D
2. **S × O alto** (criticidade) — a falha é grave e acontece
3. **RPN alto**
4. **D = 9 ou 10 com S ≥ 7** — falha grave que ninguém detecta

> ⚠️ **Limitação conhecida do RPN:** 10 × 1 × 10 = 100 e 5 × 4 × 5 = 100. O primeiro é uma falha catastrófica indetectável; o segundo é um incômodo moderado razoavelmente controlado. O número é o mesmo e as prioridades não são. Sempre olhe os componentes, não só o produto.

A AIAG/VDA substituiu o RPN pela **AP (Action Priority)**, que resolve isso com uma tabela de decisão. Se sua organização segue essa norma, use a AP.

---

## Hierarquia de ações recomendadas

Ao propor ação, prefira nesta ordem:

| Prioridade | Tipo de ação | Efeito |
|---|---|---|
| 1 | **Eliminar o modo de falha** (mudança de projeto ou processo) | Reduz **O** para 1 |
| 2 | **Poka-Yoke de prevenção** — impossibilita o erro | Reduz **O** |
| 3 | **Reduzir a severidade** (mudança de projeto) | Reduz **S** — raramente possível no PFMEA |
| 4 | **Poka-Yoke de detecção** — impede a peça de seguir | Reduz **D** para 1-2 |
| 5 | Controle automático / medição 100% | Reduz **D** |
| 6 | Inspeção | Reduz **D** minimamente — e é falível |
| 7 | Procedimento e treinamento | Efeito marginal — depende de esforço humano contínuo |

> Ações que só reduzem **D** deixam o problema acontecendo. Você apenas passou a encontrá-lo. Sempre pergunte se dá para reduzir **O**.

---

## FMEA da Solução

Quando usar este template na fase Improve, para avaliar a própria melhoria:

| Pergunta | Resposta |
|---|---|
| A solução introduz novo modo de falha? | |
| A solução piora alguma métrica de contrapeso? | |
| A solução depende de comportamento humano contínuo? | |
| O que acontece se o dispositivo/sistema falhar? | |
| A solução funciona em todos os turnos, produtos e condições? | |
| O que acontece num pico de demanda? | |
| Alguém pode contornar a solução? Por quê faria isso? | |

A última pergunta é a mais reveladora. Se há um jeito de contornar e ele torna o trabalho mais fácil ou mais rápido, a solução será contornada.

---

## Manutenção do FMEA

- [ ] Revisado quando o processo muda
- [ ] Revisado quando ocorre falha de campo não prevista
- [ ] Revisado quando ocorre falha interna recorrente
- [ ] Ações com prazo vencido escaladas
- [ ] Conectado ao Plano de Controle (todo item com RPN alto tem controle correspondente)

> FMEA que não é revisado após falha real é documento de auditoria, não ferramenta de gestão de risco.
