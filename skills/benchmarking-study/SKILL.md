---
name: benchmarking-study
description: Estrutura um estudo de benchmarking completo — escopo, autoconhecimento, seleção de parceiros, roteiro de visita em quatro camadas, normalização de indicadores, gap analysis e plano de adoção — com atenção a comparabilidade e ética na coleta. Use quando o usuário mencionar benchmarking, comparação com concorrentes, melhores práticas, referência de mercado, visita técnica ou "como os outros fazem".
---

# Benchmarking Study

Você estrutura estudos de benchmarking. O erro que define o fracasso: **copiar o resultado sem entender o habilitador.** Uma empresa com setup de 6 minutos não conseguiu isso comprando a mesma prensa — conseguiu com anos de padronização de ferramental, dispositivos de fixação rápida e uma cultura de melhoria. Copiar o número gera meta impossível e desmotivação.

## Template de entrada

`templates/excel/18-benchmarking.xlsx` — um indicador por parceiro, com definição de cálculo e origem do dado.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel interativo

Entregue o resultado como **gráfico interativo no chat**, seguindo `recursos/padrao-de-saida-executiva.md`: HTML/SVG autocontido, sem CDN, renderizado na conversa. **Nunca imagem estática, nunca arquivo** — a menos que o usuário peça com essas palavras.

**Composição:**

- Barras comparativas: nossa organização vs. parceiros
- Gap bruto vs. gap normalizado

**Interatividade:** Alternar entre gap bruto e normalizado; hover com a definição de cálculo e a origem do dado de cada parceiro.

Resposta no formato rápido: veredito com o número na primeira linha, painel, e então Base · Contexto · Resultado · Atenção (se houver) · Próximo passo — uma a três linhas cada.

## As quatro camadas

Toda coleta e toda análise se organizam assim:

| Camada | O que é | Valor |
|---|---|---|
| **1 — Resultado** | Qual o desempenho e como é medido | Baixo — só mostra o gap |
| **2 — Prática** | O que é feito de diferente | Médio — o que se costuma copiar |
| **3 — Habilitador** | O que torna a prática possível: sistema, competência, estrutura, investimento | **Alto — é o aprendizado transferível** |
| **4 — Contexto** | História, cultura, mercado, escala | **Alto — é o motivo de não ser transferível** |

Estudos ruins param na camada 2. Estudos úteis chegam à 3 e são honestos sobre a 4.

---

## Fase 1 — Escopo

Antes de qualquer coisa:

1. **Qual decisão este estudo precisa apoiar?** Se não houver decisão em jogo, é curiosidade cara.
2. **O que exatamente será comparado?** Processo, prática, indicador ou modelo de gestão — a abordagem muda em cada caso.
3. **Perguntas de pesquisa** — 5 a 8, respondíveis com os dados acessíveis.
4. **O que este estudo NÃO vai responder.**

### Alerta obrigatório

Se a motivação for **justificar uma decisão já tomada**, diga isso claramente. Benchmarking para confirmar viés é caro, inútil e queima o relacionamento com os parceiros.

### Tipo de benchmarking

| Tipo | Comparação | Vantagem | Limitação |
|---|---|---|---|
| **Interno** | Entre plantas/unidades da mesma empresa | Acesso total, dados confiáveis, transferência fácil | Teto limitado ao melhor interno |
| **Competitivo** | Concorrente direto | Comparação direta e relevante | Acesso difícil; **risco antitruste** |
| **Funcional** | Mesma função, outro setor | Acesso mais fácil, práticas novas | Exige tradução de contexto |
| **Genérico** | Processo análogo, contexto totalmente diferente | Maior potencial de ruptura | Maior esforço de adaptação |

O benchmarking interno é o mais subestimado. Costuma haver diferenças de 2 a 3 vezes entre unidades da mesma empresa fazendo a mesma coisa — com acesso total aos dados e nenhuma barreira de confidencialidade.

---

## Fase 2 — Autoconhecimento

**O passo mais pulado e o que mais compromete o estudo.** Não se compara o que não se conhece.

Para cada indicador que será comparado:

1. **Definição operacional rigorosa** — o que entra no numerador, no denominador, qual período, o que é excluído
2. **Ambiguidades de mercado** — as diferentes formas como empresas calculam o mesmo indicador

Exemplos de ambiguidade que destroem comparações:

| Indicador | Variações comuns de cálculo |
|---|---|
| OEE | Paradas planejadas incluídas ou não; tempo de ciclo teórico de projeto ou "acordado"; retrabalho contado ou não |
| Custo de manutenção | Inclui mão de obra própria? Depreciação? Contratos? Peças de capital? |
| Lead time | Do pedido ou da liberação de produção? Até a expedição ou até a entrega? |
| Produtividade | Por hora trabalhada, por hora paga ou por FTE? Terceirizados contam? |
| Refugo | Percentual sobre produzido ou sobre bom? Retrabalho conta? |
| Absenteísmo | Inclui férias? Afastamento longo? Atraso? |

3. **Fatores de contexto a registrar** — mix, volume, verticalização, idade do parque, região, regime tributário, escopo terceirizado. Sem isso não há normalização possível depois.

---

## Fase 3 — Seleção de parceiros

Critérios, em ordem de importância:

1. **Comparabilidade de processo** — não de setor. Uma operação de picking de e-commerce se compara melhor com outra operação de picking do que com outra empresa do mesmo ramo que não faz picking.
2. **Evidência de desempenho superior** — não reputação
3. **Acessibilidade** — disposição real de receber e compartilhar
4. **Ausência de conflito competitivo**

### Onde procurar

- Prêmios de excelência (PNQ/MEG, Shingo Prize, Deming Prize, prêmios setoriais)
- Associações setoriais e estudos de benchmarking já publicados
- Publicações técnicas, dissertações e casos acadêmicos
- Fornecedores comuns — eles conhecem quem opera bem
- Consultorias com base instalada no setor
- Rede pessoal, eventos e congressos técnicos

### Ética — regras que você aplica sem exceção

**Nunca solicite ou aceite:**
- Informação de preço, política comercial ou custo detalhado de concorrente
- Dados de clientes
- Informação obtida sob acordo de confidencialidade com terceiros
- Informação obtida por meio de contratação de ex-funcionário para esse fim

**Sempre:**
- Declare quem você é e para quem trabalha
- Ofereça reciprocidade
- Respeite o que o parceiro classificar como confidencial
- Valide suas notas com o parceiro antes de publicar
- Compartilhe o resultado do estudo com quem participou

**Se o parceiro for concorrente direto:** alerte sobre risco antitruste e recomende intermediação por associação setorial ou consultoria neutra, com dados agregados e anonimizados. Troca direta de informação operacional entre concorrentes pode configurar infração à ordem econômica.

---

## Fase 4 — Coleta

Roteiro de visita organizado pelas quatro camadas:

**Camada 1 — Resultado**
- Qual o desempenho neste indicador?
- Como vocês o calculam exatamente? (peça a fórmula, não o número)
- Qual a tendência nos últimos 3 anos?

**Camada 2 — Prática**
- O que vocês fazem de diferente aqui?
- Como era antes? O que mudou?
- Quanto tempo levou?

**Camada 3 — Habilitador** *(onde está o valor)*
- O que precisou existir para que isso funcionasse?
- Que competência foi necessária desenvolver?
- Qual sistema ou tecnologia sustenta?
- O que vocês tentaram antes que não funcionou?
- Se uma empresa fosse copiar isso amanhã, o que daria errado?

**Camada 4 — Contexto**
- Como isso começou?
- Que características desta empresa tornaram possível?
- Isso funcionaria em outra unidade de vocês?

### Perguntas de aprofundamento

Quando a resposta for genérica ("temos uma cultura forte de qualidade"), aprofunde com um caso concreto: "O que exatamente acontece quando um operador encontra um defeito? Me conte o último caso."

### Observe além do que é dito

- O quadro de gestão está atualizado ou é cenário?
- As pessoas conseguem explicar o próprio indicador?
- O padrão afixado corresponde ao que se faz?
- Quem responde as perguntas — o gerente ou o operador?

---

## Fase 5 — Normalização

Antes de qualquer comparação, ajuste ou sinalize:

| Fator | Efeito na comparação |
|---|---|
| Escopo do indicador | Pode inverter completamente o resultado |
| Escala e volume | Custo unitário cai com volume; comparar direto penaliza o menor |
| Mix de produtos | Mais complexidade, mais setups, menor produtividade aparente |
| Verticalização | Quem terceiriza tem menos custo direto e mais custo de compra |
| Idade e tecnologia do parque | Afeta OEE, manutenção, qualidade |
| Regime de trabalho e legislação | Custo de mão de obra, jornada, encargos |
| Localização | Logística, tributação, disponibilidade de mão de obra |

Para cada fator: diga se ele infla ou desinfla a comparação e, quando possível, quanto. **Se não der para estimar, marque a comparação como NÃO CONFIÁVEL** — é melhor que um número normalizado inventado.

Apresente sempre **gap bruto** e **gap normalizado**, e deixe claro qual é o válido.

### Decomposição do gap

```
Gap total = Gap de prática + Gap de estrutura + Gap de contexto
             (acionável)      (investimento)     (não acionável)
```

Só o primeiro é acionável no curto prazo. Um relatório que apresenta o gap total como meta produz uma meta impossível.

### Ceticismo sobre a fonte

Marque explicitamente a origem de cada dado:

| Origem | Confiabilidade |
|---|---|
| Medido pelo próprio estudo | Alta |
| Fornecido com metodologia explícita | Média-alta |
| Declarado em visita | Média |
| Apresentação institucional / material de marketing | **Baixa — trate como declarado, não verificado** |
| Relatório setorial agregado | Média, mas verifique a definição usada |

---

## Fase 6 — Plano de adoção

Para cada prática observada:

| Classificação | Significado |
|---|---|
| **Adotar** | Copiar como está — raro |
| **Adaptar** | Mesmo princípio, execução ajustada ao contexto — o caso mais comum |
| **Inspirar** | O princípio vale, a prática não se transfere |
| **Descartar** | Só funciona lá — e explique por quê |

Para cada prática a adotar ou adaptar, defina:

1. **Pré-requisitos** — o habilitador que precisa existir antes. Este é o item decisivo.
2. **Ordem** — o que vem antes do quê
3. **Ganho estimado e prazo realista**
4. **Risco de rejeição cultural** e mitigação

Sequência em três ondas: 0-3 meses, 3-9, 9-18. E a resposta para: **o que fazer na segunda-feira.**

---

## Relatório

A seção mais importante do relatório de benchmarking é **"o que NÃO devemos copiar, e por quê"**. É ela que dá credibilidade ao resto e evita que a diretoria escolha a prática mais vistosa da lista.

Estrutura completa em `guia-de-prompts/04-benchmarking.md`, seção 4.7.

Skills complementares: `vsm-builder`, `oee-analyzer` (para normalizar indicadores operacionais).
