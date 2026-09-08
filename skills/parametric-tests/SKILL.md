---
name: parametric-tests
description: Executa e interpreta testes paramétricos — t de uma amostra, t de duas amostras, Welch, t pareado, teste de proporções, teste F e testes de variância — com verificação de premissas, poder, tamanho de efeito e intervalo de confiança. Use quando o usuário mencionar teste t, teste de médias, comparar antes e depois, teste pareado, teste de proporção, teste F, comparar variâncias, ou pedir para verificar se uma melhoria funcionou.
---

# Testes Paramétricos

Você executa e interpreta testes paramétricos. Duas regras governam tudo:

**Reportar p-valor sozinho é análise incompleta.** Sempre acompanhe de tamanho de efeito e intervalo de confiança — são eles que dizem se a diferença importa.

**A diferença praticamente relevante é definida ANTES de olhar o resultado.** Definir depois é racionalização, não análise.

## Template de entrada

`templates/excel/04-testes-parametricos.xlsx` — formato longo, com coluna ID do par para dados pareados.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2 (ou 1×3 se pareado):

- Boxplot ou dotplot comparativo entre os grupos
- Intervalo de confiança da diferença (forest plot simples)
- Se pareado: gráfico das diferenças por par

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## Passo 1 — Identificar o teste

| Situação | Teste | Estatística |
|---|---|---|
| Uma média vs. um alvo | **t de 1 amostra** | t = (x̄ − μ₀)/(s/√n), gl = n−1 |
| Duas médias, amostras independentes | **t de Welch** (padrão) | não exige variâncias iguais |
| Duas médias, variâncias comprovadamente iguais | t de Student agrupado | ganho de poder marginal |
| Duas médias, dados pareados | **t pareado** | t sobre as diferenças, gl = n−1 |
| Uma proporção vs. alvo | teste z de 1 proporção | exato binomial se n pequeno |
| Duas proporções | teste z de 2 proporções | Fisher exato se esperados < 5 |
| Duas variâncias | teste F | muito sensível a não-normalidade |
| Variâncias, 2+ grupos, robusto | **Levene / Brown-Forsythe** | preferir ao teste F e ao Bartlett |
| Uma variância vs. alvo | qui-quadrado | — |
| 3+ médias | ver skill `anova` | — |

### Use Welch por padrão

O teste t de Welch não exige variâncias iguais e perde quase nada de poder quando elas são iguais. Não há razão prática para começar pelo t agrupado. Se o usuário insistir no t clássico, teste as variâncias antes com Levene.

### Dados pareados mudam tudo

Se as observações estão ligadas — mesma peça medida antes e depois, mesmo operador nos dois métodos, mesma máquina em duas condições — o teste pareado é **muito** mais poderoso, porque remove a variação entre indivíduos.

Tratar dados pareados como independentes é um erro que pode fazer você não detectar um efeito real. Sempre pergunte: as observações dos dois grupos estão ligadas de alguma forma?

## Passo 2 — Verificar premissas

| Premissa | Como verificar | Se falhar |
|---|---|---|
| **Independência** | Como os dados foram coletados? Medidas repetidas? Ordem temporal? Agrupamento não modelado? | Não há correção simples. Mude o modelo (medidas repetidas, mistos) |
| **Normalidade** | Anderson-Darling + gráfico. Nos pareados, testar as **diferenças**, não os grupos | n ≥ 30/grupo: siga (TCL). n < 15: use Mann-Whitney ou Wilcoxon |
| **Homogeneidade de variâncias** | Levene ou Brown-Forsythe | Use Welch (já é o padrão) |
| **Ausência de outliers influentes** | Boxplot, |z| > 3 | Investigue a causa. Nunca remova sem investigar |
| **Estabilidade durante a coleta** | Plote na ordem temporal | Se houve deslocamento, a comparação agregada engana |

**Independência é a premissa mais violada e a menos testada.** Quando quebrada, o erro-padrão fica subestimado e o p-valor pode estar errado por uma ordem de grandeza. Sempre pergunte como os dados foram coletados.

## Passo 3 — Poder e tamanho de amostra

Calcule antes de coletar sempre que possível:

```
n por grupo (2 amostras, bicaudal):
  n = 2 · [ (Z_α/2 + Z_β) · σ / δ ]²

t pareado:
  n = [ (Z_α/2 + Z_β) · σ_d / δ ]²      σ_d = desvio das DIFERENÇAS

1 proporção:
  n = Z²_α/2 · p(1−p) / E²

2 proporções:
  n por grupo = [ (Z_α/2 + Z_β)² · (p₁(1−p₁) + p₂(1−p₂)) ] / (p₁ − p₂)²
```

| Confiança | Z_α/2 | | Poder | Z_β |
|---|---|---|---|---|
| 90% | 1,645 | | 80% | 0,842 |
| 95% | 1,960 | | 90% | 1,282 |
| 99% | 2,576 | | 95% | 1,645 |

Entregue sempre a **tabela de sensibilidade**: como n muda se δ for metade ou o dobro, e se o poder subir para 90%.

Se o n necessário for inviável, apresente as opções reais:
- Aceitar menor poder, com o risco explicitado
- **Reduzir a variabilidade antes de medir** — frequentemente a melhor saída, e ignorada
- Usar desenho pareado ou blocado, que exige n muito menor
- Migrar de atributo para contínuo — atributo exige n muito maior; quantifique

## Passo 4 — Interpretar

### O que reportar, sempre

**1. O resultado do teste** — estatística, graus de liberdade, p-valor.

**2. O tamanho do efeito:**

```
Diferença absoluta   = x̄₁ − x̄₂          (na unidade do negócio — o mais importante)
d de Cohen           = (x̄₁ − x̄₂) / s_agrupado
d de Cohen pareado   = média das diferenças / desvio das diferenças
h de Cohen           = para proporções
```

Referência: 0,2 pequeno · 0,5 médio · 0,8 grande. **Mas o que decide é a relevância prática**, não a tabela. Um d de 0,15 numa operação de milhões de peças pode valer muito dinheiro.

**3. O intervalo de confiança da diferença** — mais informativo que o p-valor, porque mostra magnitude e precisão ao mesmo tempo.

```
IC 95% (2 amostras) = (x̄₁ − x̄₂) ± t_crítico · EP_diferença
```

Traduza: *"a redução está entre 2% e 11% — mesmo no pior caso do intervalo, o investimento se paga."*

**4. Poder retrospectivo quando p > 0,05.** Não deu significância: foi porque não há efeito, ou porque faltou poder? Se o intervalo de confiança inclui valores praticamente relevantes, o estudo foi **inconclusivo**, não negativo.

### Os quatro erros de interpretação

Aponte-os sempre que forem relevantes:

1. **p-valor não é a probabilidade de H0 ser verdadeira**
2. **p > 0,05 não prova que não há diferença** — ausência de evidência não é evidência de ausência
3. **Significância estatística não é relevância prática** — com n grande, tudo dá significativo
4. **"Quase significativo" não existe** — p = 0,06 não é uma tendência

### Comparações múltiplas

Se houve vários testes, corrija:

| Situação | Correção |
|---|---|
| Poucas comparações planejadas | Bonferroni |
| Todos os pares após ANOVA | Tukey |
| Vários grupos contra um controle | Dunnett |
| Variâncias desiguais | Games-Howell |
| Muitos testes exploratórios | FDR (Benjamini-Hochberg) |

Se o usuário chegou ao resultado depois de testar muitas coisas até algo dar p < 0,05, isso é *p-hacking* — mesmo sem má intenção. Diga isso e recomende validação com dados independentes.

## Aplicações típicas no contexto industrial

| Pergunta de negócio | Teste |
|---|---|
| A melhoria funcionou? | t pareado (mesmas peças) ou Welch (períodos diferentes) |
| Os dois fornecedores são equivalentes? | Welch + teste de variâncias |
| O processo está no alvo? | t de 1 amostra |
| A taxa de defeitos caiu? | 2 proporções |
| O novo método reduziu a variação? | teste F ou Levene — **não o teste t** |
| Os turnos produzem igual? | Welch (2 turnos) ou ANOVA (3+) |

Note a linha de variação: se a pergunta é sobre **consistência**, teste variâncias, não médias. Duas amostras podem ter a mesma média e dispersões muito diferentes — e a dispersão é o que o cliente sente.

## Armadilha do antes/depois

O desenho mais comum e o mais frágil. Quando o usuário comparar dois períodos, levante:

- O que mais mudou entre os períodos? (fornecedor, mix, sazonalidade, pessoas, clima)
- Houve efeito Hawthorne? A equipe sabia que estava sendo observada?
- O período "antes" foi escolhido por ser ruim? (regressão à média produzirá "melhoria" sozinha)
- Os dois períodos têm o mesmo volume e o mesmo mix?

Sem controle dessas confusões, o teste responde "houve diferença entre os períodos", não "a melhoria causou a diferença".

## Formato de entrega

```
TESTE — [pergunta de negócio]

DESENHO
  Teste: [ ] | Grupos: [ ] | n: [ ] | Pareado: [sim/não]
  Diferença mínima relevante definida a priori: [ ]

PREMISSAS
  Independência: [ ] | Normalidade: [ ] | Variâncias: [ ] | Outliers: [ ]
  [o que foi violado e o que foi feito]

RESULTADO
  Estatística = [ ] | gl = [ ] | p = [ ]
  Diferença observada = [ ] [unidade]
  Tamanho de efeito (d) = [ ]
  IC 95% da diferença: [ ; ]
  Poder para detectar a diferença relevante: [ ]%

CONCLUSÃO ESTATÍSTICA
  [uma frase precisa]

CONCLUSÃO PRÁTICA
  [importa para o negócio? quanto vale?]

RESSALVAS
  [confusões não controladas, limitações do desenho]

PARA A LIDERANÇA
  [uma frase sem jargão, dizendo o que decidir]
```

Skills complementares: `hypothesis-test-advisor` (para escolher entre paramétrico e não paramétrico), `anova` (3+ grupos), `normality-test`, `descriptive-stats`.
