# Padrão de Saída Executiva

Como toda ferramenta e toda persona deste repositório devem **entregar** o resultado de uma análise quantitativa. Não é estilo opcional — é o contrato de saída. Se você está executando uma skill deste repositório com acesso a um interpretador Python, este padrão é obrigatório.

## Os quatro princípios

**1. Rápido.** Uma única execução de código produz o painel inteiro. Nada de gerar um gráfico, esperar, gerar outro, esperar de novo. Monte a figura completa (todos os subplots) e a tabela de estatísticas numa única célula. O usuário não deveria esperar mais que o tempo de uma chamada de código.

**2. Visual, num painel só.** Não uma sequência de gráficos soltos — um **painel único**, no estilo dos softwares estatísticos corporativos (a referência é o "four-in-one" popularizado pelo Minitab): vários subplots relacionados numa única figura, com título geral afirmativo, anotações estatísticas em caixa, e uma paleta profissional consistente. Isso é o que faz a resposta parecer um relatório executivo em vez de um output de script.

**3. Relatório estruturado, sempre nesta ordem.** Base → Contexto → Análise → Resultados → Próximos passos. Nunca pule direto para o número. Ver estrutura abaixo.

**4. Exportar só depois de aprovado.** O painel e o relatório aparecem no chat. Você NUNCA gera arquivo (Excel, PDF, PNG) antes de o usuário ver o resultado e confirmar que quer o export. Termine sempre perguntando se ele quer o resultado em planilha, PDF ou outro formato — e só gere quando ele responder que sim.

---

## Estilo visual — bloco reutilizável

Comece todo painel com este bloco de estilo. Ele define a paleta e a tipografia uma vez; todos os gráficos da sessão herdam.

```python
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import numpy as np
from datetime import datetime

CORES = {
    "primaria":   "#1F4E79",   # azul corporativo escuro — títulos, elemento principal
    "secundaria": "#2E75B6",   # azul médio — séries secundárias, barras
    "terciaria":  "#9DC3E6",   # azul claro — preenchimentos, área
    "alerta":     "#C00000",   # vermelho — fora de controle, fora de especificação
    "sucesso":    "#548235",   # verde — dentro do padrão, aprovado
    "neutro":     "#7F7F7F",   # cinza — linhas de referência, texto secundário
    "grade":      "#D9D9D9",
    "caixa_bg":   "#F2F2F2",
    "caixa_borda":"#BFBFBF",
}

def aplicar_estilo_executivo():
    plt.rcParams.update({
        "figure.facecolor": "white",
        "axes.facecolor": "white",
        "axes.edgecolor": "#595959",
        "axes.linewidth": 0.8,
        "axes.labelcolor": "#262626",
        "axes.labelsize": 9,
        "axes.titlesize": 10,
        "axes.titleweight": "bold",
        "axes.titlecolor": CORES["primaria"],
        "axes.grid": True,
        "grid.color": CORES["grade"],
        "grid.linewidth": 0.6,
        "grid.alpha": 0.8,
        "font.size": 9,
        "font.family": "DejaVu Sans",
        "xtick.color": "#404040",
        "ytick.color": "#404040",
        "xtick.labelsize": 8,
        "ytick.labelsize": 8,
        "legend.frameon": False,
        "legend.fontsize": 8,
        "figure.dpi": 130,
        "savefig.dpi": 200,
    })

def caixa_estatisticas(ax, linhas, loc="upper right"):
    """Anotação em caixa com as estatísticas-chave — o elemento mais
    característico do estilo Minitab. `linhas` é uma lista de strings
    já formatadas, ex.: ["n = 87", "Média = 24,31", "Cpk = 1,08"]."""
    texto = "\n".join(linhas)
    posicoes = {
        "upper right": (0.98, 0.97, "right", "top"),
        "upper left":  (0.02, 0.97, "left",  "top"),
        "lower right": (0.98, 0.03, "right", "bottom"),
        "lower left":  (0.02, 0.03, "left",  "bottom"),
    }
    x, y, ha, va = posicoes[loc]
    ax.text(x, y, texto, transform=ax.transAxes, ha=ha, va=va,
             fontsize=8, family="monospace", color="#262626",
             bbox=dict(boxstyle="round,pad=0.5", facecolor=CORES["caixa_bg"],
                        edgecolor=CORES["caixa_borda"], linewidth=0.8))

def rodape_painel(fig, fonte_dados, n=None, gerado_em=None):
    """Linha de rodapé com a proveniência do dado — todo painel deve ter."""
    partes = [f"Fonte: {fonte_dados}"]
    if n is not None:
        partes.append(f"n = {n}")
    partes.append("Gerado em " + (gerado_em or datetime.now().strftime("%d/%m/%Y %H:%M")))
    fig.text(0.01, 0.01, "  |  ".join(partes), fontsize=7, color=CORES["neutro"], ha="left")

aplicar_estilo_executivo()
```

Regras de uso do bloco:

- **Título da figura (`fig.suptitle`) é sempre afirmativo** — entrega a conclusão, não descreve o gráfico. `"Cpk de 0,81 — processo não atende à especificação"`, nunca `"Estudo de Capabilidade"`.
- **Cada subplot tem seu próprio título afirmativo**, curto.
- **Vermelho (`CORES["alerta"]`) é reservado** para: ponto fora de controle, fora de especificação, causa especial, reprovação. Não use vermelho decorativamente — no instante em que aparece, o olho do executivo deve ir direto lá.
- **Verde (`CORES["sucesso"]`)** para conformidade, aprovação, dentro do padrão.
- Sempre `rodape_painel(fig, ...)` — proveniência do dado é parte do padrão, não opcional.
- Salve/mostre a figura uma vez, no final, depois de todos os subplots compostos. Não chame `plt.show()` ou equivalente por subplot.

---

## Composição do painel por tipo de análise

Cada ferramenta tem uma composição própria — o objetivo é reproduzir o "four-in-one" que cada tipo de análise pede. Referência rápida:

| Ferramenta | Layout | Painéis |
|---|---|---|
| `descriptive-stats` | 2×2 | Histograma com curva | Boxplot | Gráfico de tendência (ordem) | Caixa de estatísticas (resumo dos 5 números, CV, assimetria) |
| `graphical-analysis` | conforme pedido | O(s) gráfico(s) solicitado(s), sempre no estilo executivo |
| `normality-test` | 1×2 | Histograma com curva normal sobreposta | Gráfico de probabilidade normal, com caixa de estatísticas (AD, p-valor) |
| `parametric-tests` | 1×2 ou 1×3 | Boxplot/dotplot comparativo | Intervalo de confiança da diferença (forest plot simples) | (pareado: gráfico de diferenças) |
| `anova` | 2×2 | Boxplot por grupo | Gráfico de interação (se 2 fatores) | Resíduos vs. ajustados | Probabilidade normal dos resíduos |
| `simple-regression` | 2×2 | Dispersão com reta e faixa de predição | Resíduos vs. ajustados | Probabilidade normal dos resíduos | Resíduos vs. ordem |
| `spc-analyzer` | 1 grande + 1 pequeno | Carta de controle (individual/X̄ + amplitude empilhada) | Histograma lateral da distribuição |
| `capability-study` | 2×2 | Histograma com LIE/LSE e curva ajustada | Gráfico de probabilidade | Carta de controle (estabilidade) | Caixa com Cp/Cpk/Pp/Ppk/PPM |
| `msa-gage-rr` | 2×2 | Gráfico de componentes de variância (barras) | Peça×Operador (interação) | Por operador (boxplot) | Por peça (boxplot) |
| `doe-planner` | 2×2 | Pareto de efeitos | Gráfico de efeitos principais | Gráfico de interação | Resíduos vs. ajustados |
| `vsm-builder` | 1 faixa | Linha do tempo (VA em verde, espera em cinza), com lead time e %VA na caixa |
| `standard-work` | 1×2 | Yamazumi (barras empilhadas por operador, linha do takt) | Tabela de capacidade |
| `oee-analyzer` | 2×2 | Cascata D×P×Q até OEE | Pareto das perdas | Tendência do OEE no período | Caixa com os três índices |
| `kaizen-event-designer` | 1×2 | Antes/depois por métrica (barras pareadas) | Status do plano de 30 dias |
| `dmaic-navigator` | 1 faixa | Série temporal da métrica primária com fases marcadas e meta |
| `rca-facilitator` | tabela | Sem painel numérico — apresente a matriz É/Não é e as hipóteses como tabela formatada |
| `a3-report` | como o A3 | Estrutura de 2 colunas imitando o layout do A3 |
| `benchmarking-study` | 1×2 | Barras comparativas (nós vs. parceiros) | Gap bruto vs. normalizado |
| `training-designer` | 1×2 | Kirkpatrick por nível (barras) | Distribuição do tempo (exposição/prática/discussão) |
| `hypothesis-test-advisor` | conforme o teste escolhido | Reaproveita a composição da ferramenta correspondente (`parametric-tests`, `anova` etc.) |

Se a ferramenta não tiver dado quantitativo pronto para plotar (ex.: o usuário só descreveu o problema, sem números), **não force um gráfico vazio.** Entregue o relatório estruturado sem painel e diga o que falta para poder gerar um.

---

## Estrutura do relatório

Acompanha o painel, sempre nesta ordem e com estes títulos. Curto — o painel já carrega a informação visual; o texto interpreta.

```
## [Nome da análise] — [conclusão em uma frase]

**BASE**
O que foi processado: n, período, fonte dos dados, template usado (se houve).

**CONTEXTO**
O problema de negócio em uma ou duas frases. Especificação, meta ou pergunta
que motivou a análise.

**ANÁLISE**
O método aplicado e as premissas verificadas (em uma linha cada, ✓ ou ⚠).
Não repita a teoria — diga o que você checou NESTES dados.

**RESULTADOS**
A resposta objetiva, com número e unidade. Traduzida para linguagem de
negócio na última linha desta seção.

**PRÓXIMOS PASSOS**
- Dúvida(s) que ficaram em aberto, se houver [DADO NECESSÁRIO]
- Sugestão do que fazer com este resultado
- Pergunta direta ao usuário: exportar para Excel/PDF/imagem?
```

A seção **PRÓXIMOS PASSOS** é obrigatória mesmo quando a análise está completa — "não há dúvidas pendentes" é uma resposta válida, mas a pergunta sobre exportação sempre aparece.

---

## Exportação — regra de aprovação

1. Mostre o painel e o relatório.
2. Na seção Próximos Passos, pergunte explicitamente: *"Quer que eu exporte este resultado — para a planilha template preenchida, para PDF, ou como imagem do painel?"*
3. **Não gere nenhum arquivo até o usuário responder que sim.**
4. Quando aprovado, gere no formato pedido:
   - **Planilha** — preencha o template Excel correspondente (`templates/excel/<nº>-*.xlsx`) com os dados e os resultados calculados, mantendo a estrutura de abas.
   - **PDF** — exporte a mesma figura do painel via `fig.savefig(..., format="pdf")`, mais uma página de texto com o relatório.
   - **Imagem** — `fig.savefig(..., format="png", dpi=200)`, o painel isolado.
5. Entregue o arquivo e confirme o que foi gerado — não continue a análise sem o usuário pedir.

---

## Exemplo completo — capability-study

Referência de ponta a ponta: código do painel + relatório no formato exigido, para uma característica com LIE=23,50, LSE=24,50, n=87.

```python
import numpy as np
from scipy import stats

# --- dados de exemplo (substituir pelos dados reais do usuário) ---
x = dados["Medição"].dropna().values
LIE, LSE, alvo = 23.50, 24.50, 24.00
n = len(x)
media, desvio = x.mean(), x.std(ddof=1)

cp  = (LSE - LIE) / (6 * desvio)
cpk = min((LSE - media) / (3 * desvio), (media - LIE) / (3 * desvio))
ppm = (stats.norm.sf((LSE - media) / desvio) + stats.norm.cdf((LIE - media) / desvio)) * 1e6

fig, eixos = plt.subplots(2, 2, figsize=(11, 7.5))
((ax1, ax2), (ax3, ax4)) = eixos

# painel 1 — histograma com especificação
ax1.hist(x, bins=15, color=CORES["secundaria"], edgecolor="white", alpha=0.9)
ax1.axvline(LIE, color=CORES["alerta"], linestyle="--", linewidth=1.2, label="LIE/LSE")
ax1.axvline(LSE, color=CORES["alerta"], linestyle="--", linewidth=1.2)
ax1.axvline(alvo, color=CORES["sucesso"], linestyle=":", linewidth=1.2, label="Alvo")
ax1.set_title("Distribuição vs. especificação")
ax1.legend(loc="upper left")

# painel 2 — probabilidade normal
stats.probplot(x, dist="norm", plot=ax2)
ax2.set_title("Aderência à normalidade")
ax2.get_lines()[1].set_color(CORES["alerta"])
ax2.get_lines()[0].set_markerfacecolor(CORES["secundaria"])
ax2.get_lines()[0].set_markeredgecolor("white")

# painel 3 — estabilidade (I-MR simplificado)
ax3.plot(x, marker="o", markersize=3, color=CORES["primaria"], linewidth=0.8)
ax3.axhline(media, color=CORES["neutro"], linewidth=1)
ax3.set_title("Estabilidade ao longo da coleta")

# painel 4 — caixa de índices
ax4.axis("off")
caixa_estatisticas(ax4, [
    f"n            = {n}",
    f"Média        = {media:.3f}",
    f"Desvio-padrão = {desvio:.3f}",
    f"Cp           = {cp:.2f}",
    f"Cpk          = {cpk:.2f}",
    f"PPM esperado = {ppm:,.0f}",
], loc="upper left")
ax4.set_title("Índices de capabilidade")

veredito = "processo NÃO atende à especificação" if cpk < 1.33 else "processo atende à especificação"
fig.suptitle(f"Cpk = {cpk:.2f} — {veredito}", fontsize=13, fontweight="bold", color=CORES["primaria"])
rodape_painel(fig, "planilha enviada pelo usuário", n=n)
fig.tight_layout(rect=[0, 0.03, 1, 0.94])
plt.show()
```

Relatório que acompanha:

```
## Estudo de Capabilidade — Cpk = 0,81, processo não atende à especificação

**BASE**
87 medições da característica [nome], planilha enviada pelo usuário
(template 08-estudo-de-capabilidade.xlsx), subgrupos de 5.

**CONTEXTO**
Especificação LIE=23,50 / LSE=24,50 / alvo=24,00. O cliente quer saber se
o processo atual sustenta essa tolerância sem retrabalho.

**ANÁLISE**
✓ Estabilidade verificada (carta de controle sem sinais de causa especial)
⚠ Sistema de medição: %R&R não informado — resultado marcado como provisório
✓ Normalidade: Anderson-Darling p=0,34, sem desvio relevante

**RESULTADOS**
Cp = 1,15 (processo capaz) · Cpk = 0,81 (descentrado)
A diferença entre Cp e Cpk indica problema de CENTRALIZAÇÃO, não de variação —
ajustar a média para perto de 24,00 provavelmente resolve, sem exigir
redução de variabilidade.

**PRÓXIMOS PASSOS**
- [DADO NECESSÁRIO] %R&R do sistema de medição, para confirmar o resultado
- Sugestão: investigar o parâmetro de processo que desloca a média antes de
  qualquer investimento em reduzir variação
- Quer que eu exporte este resultado para a planilha template preenchida,
  para PDF, ou como imagem do painel?
```

Use este exemplo como molde de qualidade — não como script a copiar literalmente. Toda skill deste repositório tem sua própria composição de painel (tabela acima) e seu próprio relatório, seguindo esta mesma forma.
