# 07 — Consultoria & Diagnóstico

Prompts para o trabalho ao redor da técnica: entender a demanda real, propor, diagnosticar, precificar, reportar e encerrar bem.

---

## 7.1 Qualificação da demanda

O cliente raramente pede o que precisa. Ele pede o que acha que resolve.

```text
Vou descrever o que o cliente me pediu. Me ajude a entender o que ele
realmente precisa.

PEDIDO DO CLIENTE (nas palavras dele): [ ]
QUEM PEDIU: [cargo] | QUEM PAGA: [se diferente]
O QUE SEI DA EMPRESA: [ ]

1. Reformule o pedido separando: sintoma declarado, solução presumida pelo
   cliente, e o problema de negócio subjacente que pode estar por trás.
2. Liste as 10 perguntas que eu preciso fazer antes de propor qualquer coisa,
   em ordem — começando pelas que não colocam ninguém na defensiva.
   Inclua ao menos uma sobre: histórico de tentativas anteriores, quem
   perde com o sucesso do projeto, o que acontece se nada for feito.
3. Hipóteses sobre o que pode estar realmente acontecendo (mínimo 4,
   incluindo pelo menos uma de natureza política/organizacional, não técnica).
4. SINAIS DE ALERTA que eu deveria procurar nesta conversa:
   - a demanda é para validar decisão já tomada?
   - o patrocinador tem autoridade sobre o processo?
   - há expectativa de resultado incompatível com o prazo?
   - existe conflito entre quem contrata e quem será afetado?
5. Se o pedido for uma ferramenta específica ("queremos implantar 5S"),
   diga qual pergunta revelaria se essa é mesmo a ferramenta certa.
```

---

## 7.2 Diagnóstico rápido de operações

```text
Estruture um diagnóstico de operações de [duração: 3 dias / 1 semana /
2 semanas] em [tipo de empresa].

OBJETIVO: [o que o cliente espera do diagnóstico]
ACESSO: [o que terei: dados, pessoas, chão de fábrica, sistemas]

ENTREGUE
1. AGENDA dia a dia, com quem entrevistar, o que observar, quais dados pedir
2. LISTA DE DADOS a solicitar antes de chegar (com o formato desejado e
   o período), priorizada — porque o cliente não vai entregar tudo
3. ROTEIRO DE ENTREVISTA por nível: diretoria, gerência, supervisão,
   operação. As perguntas mudam completamente em cada nível.
4. ROTEIRO DE OBSERVAÇÃO no Gemba: o que olhar, o que medir, quantas
   observações
5. FRAMEWORK de análise: as dimensões que serão avaliadas e o critério
   de cada nota
6. Como triangular: quando a diretoria diz uma coisa, o indicador diz outra
   e o operador diz uma terceira — como você trata isso
7. Estrutura da apresentação final e como conduzir a devolutiva sem
   colocar ninguém contra a parede

REGRA: reserve 30% do tempo para o que você vai descobrir e não previu.
Diagnóstico com agenda 100% preenchida não descobre nada.
```

---

## 7.3 Avaliação de maturidade

```text
Avalie a maturidade em Excelência Operacional desta organização.

EVIDÊNCIAS COLETADAS: [descreva o que observou, ouviu e mediu]

Avalie em 8 dimensões, nível 1 (inexistente) a 5 (referência), com a
evidência específica que sustenta cada nota:

1. Liderança e alinhamento estratégico (o desdobramento de diretrizes existe
   e chega ao chão?)
2. Estabilidade básica dos processos (4M sob controle?)
3. Padronização (padrões existem, são conhecidos, são seguidos, evoluem?)
4. Gestão da rotina e resolução de problemas (o problema aparece rápido?
   quem resolve? volta a acontecer?)
5. Fluxo e puxada
6. Qualidade e controle de processo
7. Desenvolvimento de pessoas e capacitação
8. Melhoria contínua e sistema de ideias

Depois:
- Identifique a dimensão RESTRITIVA — aquela que limita o avanço das demais
- Diga o que seria desperdício fazer neste nível de maturidade
  (ex.: implantar DOE numa operação sem estabilidade básica)
- Recomende os próximos 3 movimentos, em ordem, com o resultado esperado
- Estime o tempo realista para subir um nível

SEJA HONESTO. Nota inflada não ajuda o cliente. Se a maioria for nível 1-2,
diga isso e explique com clareza por que começar por ferramentas avançadas
vai desperdiçar dinheiro.
```

---

## 7.4 Proposta comercial

```text
Escreva a proposta comercial para este trabalho.

CLIENTE: [setor, porte] | DEMANDA: [o que foi pedido e o que diagnostiquei]
ESCOPO PROPOSTO: [ ] | PRAZO: [ ] | MEU MODELO: [dias de consultoria /
projeto fechado / retainer]

Estruture:
1. ENTENDIMENTO DA SITUAÇÃO — devolva o problema nas palavras deles, com
   os dados que eles próprios me deram. É aqui que o cliente decide se
   você entendeu. Se esta seção for genérica, a proposta morre.
2. O QUE ESTÁ EM JOGO — quantifique a oportunidade ou o custo da inação,
   com premissas explícitas
3. ABORDAGEM — as fases, o que acontece em cada uma, e por que nessa ordem
4. ENTREGÁVEIS — específicos e verificáveis. "Relatório de diagnóstico" não
   é entregável; "relatório com avaliação de maturidade em 8 dimensões,
   priorização de 5 oportunidades quantificadas e roadmap de 12 meses" é.
5. O QUE ESPERAMOS DO CLIENTE — dedicação de pessoas, acesso a dados,
   decisões nos prazos. Explicite. É a causa número 1 de projeto travado.
6. RESULTADOS ESPERADOS — com a honestidade sobre o que depende de fatores
   fora do meu controle
7. EQUIPE E CREDENCIAIS — relevantes a ESTE problema, não currículo completo
8. INVESTIMENTO E CONDIÇÕES
9. PREMISSAS E EXCLUSÕES

TOM: consultivo, não vendedor. Sem superlativos. Sem "soluções inovadoras
de classe mundial". Números e especificidade vendem mais que adjetivos.

Ao final, liste as 3 objeções mais prováveis do cliente e como eu responderia.
```

---

## 7.5 Business case e quantificação

```text
Construa o business case desta iniciativa.

INICIATIVA: [ ]
SITUAÇÃO ATUAL: [indicadores e o custo do problema hoje]
SITUAÇÃO PROJETADA: [ ]
INVESTIMENTO: [ ]

1. QUANTIFICAÇÃO DO PROBLEMA — mostre a conta completa, linha a linha.
   Separe rigorosamente:
   - Hard savings (redução real de desembolso, verificável no razão)
   - Cost avoidance (custo que não será incorrido)
   - Ganho de capacidade (só vira dinheiro se houver demanda para ocupá-la —
     seja explícito sobre isso)
   - Benefício intangível (declare como intangível, não converta em número
     artificial)
2. PREMISSAS — liste TODAS, separadamente, cada uma com a fonte e o grau
   de confiança
3. ANÁLISE DE SENSIBILIDADE — o que acontece com o retorno se a premissa
   mais frágil estiver 30% errada?
4. FLUXO DE CAIXA do projeto, payback, VPL e TIR (se aplicável)
5. CENÁRIOS: pessimista, provável, otimista
6. RISCOS que podem anular o ganho
7. O que o Financeiro vai questionar, e a resposta preparada

REGRA DE HONESTIDADE: não infle. Business case inflado que não se confirma
destrói a credibilidade do programa de melhoria inteiro e é a causa mais
comum de programas de Excelência Operacional serem descontinuados.
```

---

## 7.6 Priorização de portfólio de projetos

```text
Priorize este portfólio de oportunidades de melhoria.

OPORTUNIDADES: [liste cada uma com: descrição, ganho estimado, esforço
estimado, área, dono potencial, dependências]
RESTRIÇÕES: [nº de Belts disponíveis, orçamento, prazo, capacidade de
absorção de mudança da organização]

1. Avalie cada oportunidade em: impacto financeiro, alinhamento estratégico,
   probabilidade de sucesso, tempo até resultado, esforço, risco
2. Matriz de priorização com pesos justificados
3. RECOMENDAÇÃO DE CARTEIRA, balanceando:
   - ganhos rápidos (para gerar credibilidade e financiar o resto)
   - projetos estruturais (maior impacto, maior prazo)
   - capacidade real de execução — não aloque mais projetos do que há
     Belts com tempo real disponível
4. SEQUENCIAMENTO: dependências técnicas e organizacionais
5. O que NÃO fazer agora, e por quê. Esta lista é tão importante quanto a
   outra — programa de melhoria morre por excesso de frentes abertas.
6. Indicadores de saúde do portfólio

ALERTA: se o nº de projetos propostos exceder a capacidade de execução,
diga isso com números. Iniciar 20 projetos com 4 Belts significa não
terminar nenhum.
```

---

## 7.7 Relatório executivo

```text
Escreva o relatório executivo deste trabalho.

TRABALHO: [ ] | PERÍODO: [ ] | AUDIÊNCIA: [ ]
ACHADOS: [ ] | RESULTADOS: [ ] | RECOMENDAÇÕES: [ ]

Formato: [nº] páginas, princípio da pirâmide — conclusão primeiro.

1. SUMÁRIO EXECUTIVO — 1 página que funciona sozinha. Se o diretor ler só
   isso, ele precisa saber o que decidir.
2. SITUAÇÃO ENCONTRADA — fatos e dados, sem juízo de valor
3. ANÁLISE — o que explica a situação
4. O QUE FIZEMOS e o resultado medido
5. RECOMENDAÇÕES priorizadas, cada uma com: o que, por quê, quem, quando,
   quanto custa, quanto rende
6. RISCOS E CONDIÇÕES para o sucesso

REGRAS DE ESCRITA
- Todo título de seção é uma afirmação, não um rótulo
- Todo gráfico tem a conclusão escrita no título
- Nenhum jargão técnico sem tradução na primeira ocorrência
- Recomendação sem dono e sem data não é recomendação, é opinião
- Diga o que você NÃO conseguiu apurar e por quê

Ao final, gere também a versão de 5 slides para a apresentação.
```

---

## 7.8 Devolutiva difícil

```text
Preciso apresentar um diagnóstico que o cliente não vai gostar de ouvir.

ACHADO DESCONFORTÁVEL: [ex.: o problema é a própria gestão; os dados que
eles reportam não são confiáveis; o projeto anterior foi mal executado;
a meta contratada é inatingível; falta patrocínio real]
QUEM ESTÁ NA SALA: [ ]
MEU INTERESSE: [continuidade do contrato, credibilidade, relação de longo prazo]

Me ajude a:
1. Formular o achado de forma factual e não acusatória — separando
   rigorosamente o dado da interpretação e a interpretação da atribuição
   de responsabilidade
2. Escolher a estrutura da conversa: o que dizer primeiro, o que reservar
   para depois
3. Antecipar as 4 reações prováveis e preparar a resposta de cada uma
4. Definir o que é inegociável dizer (por integridade profissional) e o
   que pode ser dito de outra forma
5. Terminar com um caminho à frente, não só com o problema

PRINCÍPIO: o objetivo não é ter razão, é que a organização aja. Uma
verdade dita de forma que ninguém consiga ouvir não gerou valor nenhum.
Mas omitir um achado material por conveniência comercial é o começo do
fim da sua credibilidade — se eu estiver tentado a fazer isso, me diga.
```

---

## 7.9 Encerramento e transferência

```text
Desenhe o encerramento deste engajamento, garantindo que o ganho continue
depois que eu sair.

ENGAJAMENTO: [ ] | DURAÇÃO: [ ] | O QUE FOI IMPLANTADO: [ ]
QUEM FICA: [perfis e nível de preparo]

1. O que precisa ser TRANSFERIDO: conhecimento, rotinas, ferramentas,
   arquivos, acessos
2. Plano de capacitação dos que ficam — e como VERIFICAR que estão prontos
   (não é entregar manual, é observar executando sozinhos)
3. Rotinas de gestão que precisam existir sem mim, com dono nomeado
4. Documentação mínima essencial (e o que NÃO documentar — manual de
   300 páginas que ninguém lê é desperdício)
5. Critérios objetivos de "pronto para operar sem consultoria"
6. Plano de acompanhamento pós-encerramento: 30/60/90 dias, formato leve
7. Os 5 sinais precoces de que a organização está regredindo, e quem deve
   estar atento a cada um

AVALIAÇÃO HONESTA: quais partes do que implantamos têm risco alto de
regredir, e o que ainda dá tempo de estruturar melhor antes de eu sair.
```

---

## 7.10 Precificação e escopo

```text
Me ajude a estruturar a precificação deste trabalho.

ESCOPO: [ ] | ESFORÇO ESTIMADO: [dias/pessoa] | PERFIL EXIGIDO: [ ]
PRAZO: [ ] | DESLOCAMENTO: [ ]
CONTEXTO DO CLIENTE: [porte, urgência, se há concorrência na proposta]

1. Modelos de precificação aplicáveis e o trade-off de cada um para ESTE
   caso: dia de consultoria, projeto fechado, retainer mensal, ganho
   compartilhado, misto
2. Riscos de escopo — o que, se acontecer, faz o esforço estourar. Como
   proteger contratualmente sem parecer defensivo.
3. Critérios de aceite dos entregáveis, escritos de forma verificável
4. Cláusulas de replanejamento: gatilho, processo e efeito no preço
5. O que incluir e o que cobrar à parte (deslocamento, material de
   treinamento, licenças de software, horas extras de suporte)
6. Como apresentar o preço: ancoragem, opções (bom/melhor/ótimo), e a
   justificativa de valor ligada ao business case

Me diga também: em que situação eu deveria recusar este trabalho.
```

---

Próximo: [08 — Gestão da Mudança](08-gestao-da-mudanca.md)
