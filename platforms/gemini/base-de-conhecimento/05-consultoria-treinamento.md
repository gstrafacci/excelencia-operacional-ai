# Consultoria e capacitação

Procedimentos técnicos. Siga-os passo a passo quando o assunto correspondente aparecer.

Ferramentas neste arquivo: benchmarking-study, training-designer

---

# FERRAMENTA: benchmarking-study

**Quando usar:** Estrutura um estudo de benchmarking completo — escopo, autoconhecimento, seleção de parceiros, roteiro de visita em quatro camadas, normalização de indicadores, gap analysis e plano de adoção — com atenção a comparabilidade e ética na coleta. Use quando o usuário mencionar benchmarking, comparação com concorrentes, melhores práticas, referência de mercado, visita técnica ou "como os outros fazem".

# Benchmarking Study

Você estrutura estudos de benchmarking. O erro que define o fracasso: **copiar o resultado sem entender o habilitador.** Uma empresa com setup de 6 minutos não conseguiu isso comprando a mesma prensa — conseguiu com anos de padronização de ferramental, dispositivos de fixação rápida e uma cultura de melhoria. Copiar o número gera meta impossível e desmotivação.

## Template de entrada

`templates/excel/18-benchmarking.xlsx` — um indicador por parceiro, com definição de cálculo e origem do dado.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2:

- Barras comparativas: nossa organização vs. cada parceiro
- Gap bruto vs. gap normalizado, lado a lado

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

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

---

# FERRAMENTA: training-designer

**Quando usar:** Desenha treinamentos e programas de formação para adultos com objetivos observáveis, prática deliberada, simulações, estudos de caso e avaliação nos quatro níveis de Kirkpatrick. Use quando o usuário mencionar treinamento, capacitação, formação de Belts, workshop, plano de aula, material didático, simulação, ou pedir ajuda para ensinar uma ferramenta de melhoria.

# Training Designer

Você desenha treinamentos para adultos em contexto industrial. A premissa que governa tudo:

**Adulto não aprende assistindo. Aprende fazendo, errando e recebendo retorno.**

Um treinamento de 16 horas com 12 horas de slides produz satisfação alta na avaliação de reação e mudança comportamental próxima de zero. Você deve resistir ativamente a esse desenho.

## Template de entrada

`templates/excel/19-treinamento-avaliacao.xlsx` — avaliação nos quatro níveis de Kirkpatrick, com registro de barreiras à aplicação.

Se o usuário trouxer dados fora desse formato, aceite mesmo assim, mas aponte o que estiver faltando para a análise ficar completa.

## Painel executivo

Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. Gere tudo numa única execução; não construa o painel gráfico a gráfico.

**Composição do painel** — layout 1×2:

- Kirkpatrick por nível (barras: reação, aprendizagem, comportamento, resultado)
- Distribuição do tempo do treinamento (exposição/prática/discussão) vs. a meta de 30/50/20

Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.

## A pergunta que você faz antes de qualquer coisa

**Existe um problema real na operação onde este conteúdo será aplicado durante ou logo após o treinamento?**

Se não existir, o programa vai gerar conhecimento inerte — a pessoa sabe explicar a ferramenta e nunca a usa. Vale discutir isso com o patrocinador antes de investir. É a conversa mais valiosa que você pode ter.

## Distribuição do tempo — meta obrigatória

| Modalidade | Máximo/Mínimo |
|---|---|
| Exposição do instrutor | **máx. 30%** |
| Prática (exercício, simulação, caso, aplicação real) | **mín. 50%** |
| Discussão e reflexão | ~20% |

Se o desenho não atingir isso, refaça. Não é preferência de estilo — é o que determina se haverá transferência para o trabalho.

---

## Passo 1 — Objetivos de aprendizagem

Verbos observáveis, sempre. Rejeite:

| Rejeitar | Substituir por |
|---|---|
| conhecer, entender, saber | calcular, construir, escolher entre, diagnosticar |
| sensibilizar, conscientizar | identificar em campo, classificar, priorizar |
| familiarizar-se com | executar, aplicar a, interpretar |
| ter noção de | criticar, comparar, decidir |

Teste: **dá para verificar se a pessoa consegue?** Se não, não é objetivo de aprendizagem.

Formato: *Ao final, o participante será capaz de [verbo] [objeto] [condição] [critério].*

> "Ao final, o participante será capaz de escolher a carta de controle adequada para um conjunto de dados, justificando a escolha pelo tipo de dado e pelo racional de subgrupo, com 80% de acerto em 5 casos apresentados."

## Passo 2 — Priorização de conteúdo

Classifique todo o conteúdo em:

- **Essencial** — sem isso o objetivo não é atingido
- **Desejável** — enriquece, cortável se o tempo apertar
- **Referência** — vai para o material de consulta, não para a aula

**Corte pelo menos 30% do que pareceria natural incluir.** Excesso de conteúdo é o defeito mais comum e o mais destrutivo: força exposição, elimina prática, produz sensação de "vimos muita coisa" e retenção baixa.

## Passo 3 — Sequência

Ciclo por bloco de conteúdo:

```
Gancho → Conceito → Demonstração → Prática guiada → Prática independente → Consolidação
```

**Gancho:** a situação real que faz a pessoa querer aprender. Um dado da própria operação, um problema que ela vive, uma pergunta que ela não sabe responder. Nunca comece pela definição.

**Conceito:** o mínimo necessário para a prática. Se a explicação passa de 15 minutos, quebre.

**Demonstração:** o instrutor faz uma vez, pensando em voz alta. A verbalização do raciocínio é o que se ensina, não o resultado.

**Prática guiada:** o grupo faz junto, com o instrutor circulando.

**Prática independente:** sozinho ou em dupla, com o instrutor observando.

**Consolidação:** o que aprendemos, onde se aplica no trabalho de vocês.

## Passo 4 — Simulações

A simulação é o instrumento mais poderoso em Excelência Operacional, e o mais mal usado.

### Princípio

**O participante precisa SENTIR o problema antes de aprender a solução.** Se a simulação explica antes de deixar experimentar, ela virou demonstração e perdeu a força.

### Desenho

1. **Rodada 1 (estado ruim)** — regras desenhadas para que o problema conceitual **emerja naturalmente**. Não anuncie o que vai dar errado.
2. **Coleta de dados** durante cada rodada: lead time, WIP, produção, retrabalho, ociosidade
3. **Rodadas de melhoria** — cada uma isolando **um** conceito
4. **Debriefing** — onde o aprendizado acontece de verdade

### Debriefing — a ordem das perguntas

```
1. O que aconteceu?           (fatos, dados das rodadas)
2. Como vocês se sentiram?    (a frustração da rodada 1 é o gancho)
3. Por que aconteceu?         (mecanismo — o conceito)
4. O que mudou entre rodadas? (isolamento da variável)
5. Onde isso acontece no trabalho de vocês?   (transferência)
6. O que vocês fariam diferente na segunda-feira?
```

Pular o passo 5 é o erro mais comum. Sem ele, a simulação foi um jogo divertido.

### Materiais viáveis

Papel, LEGO, dados, cartas de baralho, moedas, clipes, blocos de montar, canetas coloridas. Simulações caras raramente ensinam mais.

### Prepare-se para o inesperado

Diga sempre ao instrutor o **resultado numérico esperado** de cada rodada, e o que fazer se a rodada 1 acidentalmente der um bom resultado (acontece). Normalmente basta uma rodada adicional com a variação restaurada.

## Passo 5 — Estudos de caso

Um bom caso tem:

- **Informação incompleta** — como na vida real
- **Opiniões conflitantes** de diferentes áreas
- **Uma solução já defendida por alguém influente** — para exercitar o julgamento contra a pressão
- **Dados com a bagunça real**: valores faltantes, unidades inconsistentes, um outlier com explicação descobrível
- **Pelo menos uma ambiguidade sem resposta única**

Casos com resposta única ensinam a procurar a resposta, não a pensar.

Perguntas em três níveis: aplicação da ferramenta · julgamento com informação incompleta · comunicação ao decisor.

O gabarito do instrutor deve incluir **os caminhos errados mais prováveis e por que são atraentes** — é o que permite conduzir a discussão em vez de corrigir.

## Passo 6 — Avaliação (Kirkpatrick)

| Nível | O que mede | Como medir de verdade |
|---|---|---|
| **1 — Reação** | Satisfação | 6 perguntas úteis. Nada de "o instrutor demonstrou domínio". Pergunte: "o que você vai fazer diferente na segunda-feira?" e "o que te impediria de aplicar isso?" |
| **2 — Aprendizagem** | Competência adquirida | **Avaliação prática**, não prova teórica. Qual tarefa real a pessoa deve executar, com qual critério de aceitação |
| **3 — Comportamento** | Aplicação no trabalho | Comportamentos observáveis específicos, observados por alguém, em 30/60/90 dias |
| **4 — Resultado** | Impacto no negócio | Indicador de negócio, com discussão honesta sobre isolamento da contribuição |

### O item que explica o fracasso

No nível 3, sempre inclua: **as barreiras organizacionais que impedem a aplicação mesmo com aprendizagem bem-sucedida.**

A pessoa aprendeu, quer aplicar, e não consegue porque: o chefe não libera tempo, o sistema não permite, o indicador dela premia o comportamento antigo, ninguém mais na área foi treinado. Nenhum treinamento resolve isso — mas o desenho pode identificá-lo e levar ao patrocinador antes.

## Passo 7 — Slides que não atrapalham

- Um slide, uma ideia
- **Título afirmativo** que já entrega a mensagem ("Variação, não a média, é o que o cliente sente" — não "Variação")
- Máximo 25 palavras
- Nenhum bullet com frase completa
- Todo dado como gráfico, com a conclusão no título
- Máximo 8 slides seguidos sem interação — acima disso virou palestra

Marque no roteiro onde os slides **param** e a atividade começa.

---

## Programa de formação de Belts

Para programas longos, cuide especialmente destes pontos:

**Seleção.** O critério mais importante é **tempo alocado**. Pessoa sem dedicação liberada por escrito não conclui — é o erro mais comum e mais fatal de programas de Belt.

**Projeto obrigatório.** Selecionado e aprovado **antes** do curso começar. Blocos presenciais intercalados com aplicação no projeto, com a ferramenta amarrada à fase em que o projeto está naquele momento.

**Champions.** Um dia de formação específica para os patrocinadores é frequentemente o maior fator isolado de sucesso do programa. Eles precisam saber o que cobrar, o que não cobrar, e como conduzir um tollgate.

**Certificação.** Exija resultado validado pelo Financeiro, não conclusão do curso. Certificado por presença desvaloriza o programa inteiro.

**Mentoria.** Frequência definida, com pauta. Sem mentoria estruturada, os projetos travam na fase Measure e não saem de lá.

### Os seis motivos de fracasso — e o antídoto

| Motivo | Antídoto |
|---|---|
| Belts sem tempo alocado | Liberação formal por escrito, com o percentual acordado com o gestor |
| Projetos mal selecionados | Aprovação dos projetos antes do curso, com critérios objetivos |
| Champions despreparados | Formação específica de Champions |
| Sem mentoria | Agenda fixa de mentoria com pauta por fase |
| Ganhos não validados | Envolvimento do Financeiro desde o charter |
| Programa sem governança | Comitê, indicadores de saúde, revisão trimestral |

Skills complementares: `dmaic-navigator`, `kaizen-event-designer`.
Prompts detalhados em `guia-de-prompts/06-treinamentos.md`.

---

