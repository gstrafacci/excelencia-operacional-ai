# Matriz de Causa e Efeito (Matriz X-Y)

Ferramenta de priorização da fase Analyze. Cruza as entradas do processo (X) com as saídas que importam ao cliente (Y), ponderadas pela importância de cada saída.

**Processo:** _______________________ · **Data:** __/__/____ · **Equipe:** _______________________

---

## Passo 1 — Pesos das saídas (Y)

Atribua a importância de cada saída para o cliente, de 1 a 10. A soma não precisa dar 100.

| # | Saída (Y) | Cliente | Requisito | **Peso (1-10)** |
|---|---|---|---|---|
| Y1 | | | | |
| Y2 | | | | |
| Y3 | | | | |
| Y4 | | | | |
| Y5 | | | | |

> Se todas as saídas receberem peso 9 ou 10, a matriz não vai priorizar nada. Force a diferenciação: qual delas o cliente sacrificaria primeiro?

---

## Passo 2 — Matriz de relação

Para cada cruzamento entre entrada e saída, atribua a intensidade da relação:

| Nota | Relação |
|---|---|
| **0** | Nenhuma |
| **1** | Fraca |
| **3** | Moderada |
| **9** | Forte |

A escala 0-1-3-9 é intencionalmente não linear — força a distinção entre "influencia um pouco" e "domina o resultado".

| Entrada (X) | Etapa | Y1 (peso __) | Y2 (peso __) | Y3 (peso __) | Y4 (peso __) | Y5 (peso __) | **Total** | **%** |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |

**Cálculo do total:** `Σ (nota do cruzamento × peso da saída)`

---

## Passo 3 — Priorização

Ordene as entradas pelo total e aplique o Pareto:

| Ordem | Entrada (X) | Total | % acumulado | Investigar? |
|---|---|---|---|---|
| 1 | | | | ☐ |
| 2 | | | | ☐ |
| 3 | | | | ☐ |
| 4 | | | | ☐ |
| 5 | | | | ☐ |

**Corte sugerido:** as entradas que somam 80% do total.

---

## Passo 4 — Plano de verificação

> ⚠️ **A matriz reflete a opinião da equipe, não os dados.** Ela prioriza o que investigar, não conclui o que causa. Toda entrada priorizada precisa ser testada.

| Entrada priorizada | Hipótese (H1) | Como verificar | Dado necessário | Prazo | Responsável |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

---

## Verificações antes de usar o resultado

- [ ] A equipe que preencheu inclui quem opera o processo, não só engenharia?
- [ ] Os pesos das saídas foram validados com o cliente (interno ou externo)?
- [ ] As entradas listadas cobrem os 6M, ou ficaram concentradas em máquina e método?
- [ ] Alguma entrada com nota alta já é refutada pelos dados existentes?
- [ ] Alguma entrada importante ficou de fora porque "não temos como medir"? _(Essa é justamente a que costuma importar.)_

---

## Conexão com as demais ferramentas

```
Ishikawa / Brainstorming     →  gera a lista de entradas
        ↓
Matriz de Causa e Efeito     →  prioriza o que investigar   ← você está aqui
        ↓
Teste de hipótese / DOE      →  valida ou refuta
        ↓
FMEA                          →  avalia risco das causas confirmadas
        ↓
Plano de Controle             →  controla os X validados
```

As entradas que sobreviverem ao teste de hipótese são as que entram no Plano de Controle. As que forem refutadas devem ser registradas como tal — saber o que **não** causa o problema também é aprendizado, e evita que a mesma hipótese volte à mesa daqui a seis meses.
