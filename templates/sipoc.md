# SIPOC

**Processo:** _______________________ · **Dono:** _______ · **Data:** __/__/____

**Início do processo:** _______________________
**Fim do processo:** _______________________

---

## Mapa SIPOC

| Suppliers (Fornecedores) | Inputs (Entradas) | Process (Processo) | Outputs (Saídas) | Customers (Clientes) |
|---|---|---|---|---|
| | | **1.** _[verbo + objeto]_ | | |
| | | **2.** | | |
| | | **3.** | | |
| | | **4.** | | |
| | | **5.** | | |
| | | **6.** | | |
| | | **7.** | | |

> O processo tem 5 a 7 passos de **alto nível**. Se você precisou de 15, está mapeando o fluxo, não fazendo SIPOC.

---

## Classificação das Entradas

| Entrada | Fornecedor | Tipo | Controlável? | Medida hoje? | Especificação |
|---|---|---|---|---|---|
| | | ☐ C ☐ X ☐ N | ☐ sim ☐ não | ☐ sim ☐ não | |
| | | ☐ C ☐ X ☐ N | | | |
| | | ☐ C ☐ X ☐ N | | | |
| | | ☐ C ☐ X ☐ N | | | |

**Legenda:**
- **C — Crítica:** afeta diretamente a saída; precisa ser controlada
- **X — Controlável:** ajustável pela operação; candidata a fator de experimento
- **N — Ruído:** não controlável na prática (clima, variação de lote de fornecedor); candidata a blocagem ou a projeto robusto

> ⚠️ Entradas classificadas como **N mas que dominam a variação** são o achado mais importante deste exercício. Se uma entrada de fornecedor que você não controla explica a maior parte do problema, o projeto muda de natureza — vira gestão de fornecedor, não melhoria interna.

---

## Requisitos das Saídas

| Saída | Cliente | Requisito (CTQ) | Como é medido hoje | Atende? |
|---|---|---|---|---|
| | | | | ☐ sim ☐ não ☐ não medido |
| | | | | |
| | | | | |
| | | | | |

> **Saídas que ninguém mede** são o segundo achado mais importante. Liste-as separadamente:
>
> - 
> - 

---

## Fronteiras do Projeto

**O que está dentro da minha capacidade de agir:**

<br>

**O que está fora, mas afeta o resultado _(e como será tratado)_:**

| Item fora do controle | Impacto | Quem controla | Estratégia |
|---|---|---|---|
| | | | |

---

## Perguntas de verificação

- [ ] Cada passo do processo começa com um verbo?
- [ ] O início e o fim estão explicitamente definidos?
- [ ] Cada saída tem um cliente identificado?
- [ ] Cada cliente tem um requisito declarado?
- [ ] As entradas foram classificadas em C/X/N?
- [ ] Foram identificadas as entradas críticas que não são medidas?
- [ ] Foram identificadas as saídas que não são medidas?
- [ ] As fronteiras do projeto correspondem à autoridade do patrocinador?
