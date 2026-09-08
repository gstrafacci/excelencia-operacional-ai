'use strict';
/**
 * Gera os templates Excel de entrada de dados para as ferramentas do repositório.
 *
 *   node tools/gerar-templates.js
 *
 * Saída: templates/excel/*.xlsx
 *
 * Cada template tem quatro abas:
 *   Leia-me     — para que serve, como preencher, erros comuns
 *   Contexto    — metadados que a análise exige (especificação, período, etc.)
 *   Dados       — a tabela de entrada, com exemplos preenchidos
 *   Dicionário  — definição de cada coluna
 *
 * O objetivo é padronizar a ENTRADA. Uma planilha preenchida assim pode ser
 * colada ou anexada em qualquer assistente de IA e a ferramenta correspondente
 * consegue trabalhar sem ficar perguntando o que é cada coluna.
 */
const fs = require('fs');
const path = require('path');
const { createWorkbook, S } = require('./lib/xlsx');

const OUT = path.join(__dirname, '..', 'templates', 'excel');

// ------------------------------------------------------- montagem das abas
function abaLeiaMe(t) {
  const rows = [
    [{ v: t.titulo, s: S.TITULO }],
    [{ v: 'Template de entrada de dados — Excelência Operacional AI', s: S.NOTA }],
    [],
    [{ v: 'PARA QUE SERVE', s: S.SECAO }],
    [{ v: t.objetivo }],
    [],
    [{ v: 'FERRAMENTA CORRESPONDENTE', s: S.SECAO }],
    [{ v: 'Skill: ' + t.skill }],
    [{ v: 'Peça ao assistente: "' + t.comoPedir + '"' }],
    [],
    [{ v: 'COMO PREENCHER', s: S.SECAO }]
  ];
  t.comoPreencher.forEach((p, i) => rows.push([{ v: (i + 1) + '. ' + p }]));
  rows.push([], [{ v: 'ERROS QUE INVALIDAM A ANÁLISE', s: S.SECAO }]);
  t.erros.forEach(e => rows.push([{ v: '• ' + e }]));
  rows.push(
    [],
    [{ v: 'CONVENÇÕES', s: S.SECAO }],
    [{ v: 'Células amarelas são para você preencher. As linhas de exemplo estão marcadas como EXEMPLO na primeira coluna — apague-as antes de usar.' }],
    [{ v: 'Use ponto ou vírgula decimal de forma consistente. Não misture.' }],
    [{ v: 'Não deixe linhas em branco no meio dos dados.' }],
    [{ v: 'Não use texto em coluna numérica (nem "n/a", nem "-"). Deixe vazio.' }],
    [],
    [{ v: 'CONFIDENCIALIDADE', s: S.SECAO }],
    [{ v: 'Antes de enviar a um assistente de IA, anonimize: nomes de empresa e pessoas, e escalone custos e volumes por um fator constante (as conclusões estatísticas não mudam). Veja recursos/checklist-confidencialidade.md.' }]
  );
  return { name: 'Leia-me', cols: [110], rows };
}

function abaContexto(t) {
  const rows = [
    [{ v: 'CONTEXTO E METADADOS', s: S.TITULO }],
    [{ v: 'Preencha o que se aplica. Campos marcados como obrigatórios são exigidos pela análise.', s: S.NOTA }],
    [],
    [{ v: 'Campo', s: S.CABECALHO }, { v: 'Valor', s: S.CABECALHO }, { v: 'Observação', s: S.CABECALHO }]
  ];
  const base = [
    ['Processo / produto', '', 'obrigatório'],
    ['Área / linha / unidade', '', ''],
    ['Responsável pela coleta', '', ''],
    ['Período dos dados (de / até)', '', 'obrigatório'],
    ['Sistema de medição validado? (MSA/R&R)', '', 'obrigatório — se não, a análise é provisória'],
    ['%R&R conhecido', '', 'se houver'],
    ['Definição operacional da medida', '', 'obrigatório — início, fim, o que conta']
  ];
  base.concat(t.contexto || []).forEach(c => {
    rows.push([{ v: c[0], s: S.CALCULADO }, { v: '', s: S.ENTRADA }, { v: c[2] || '', s: S.NOTA }]);
  });
  return { name: 'Contexto', cols: [46, 34, 40], rows, freeze: 4 };
}

function abaDados(t) {
  const cab = t.colunas.map(c => ({ v: c.nome + (c.obrigatorio ? ' *' : ''), s: S.CABECALHO }));
  const rows = [cab];
  (t.exemplos || []).forEach(ex => {
    rows.push(ex.map(v => ({ v, s: S.CALCULADO })));
  });
  const n = t.linhasVazias || 150;
  for (let i = 0; i < n; i++) rows.push(t.colunas.map(() => ({ v: '', s: S.ENTRADA })));
  const cols = t.colunas.map(c => c.largura || 18);
  return { name: 'Dados', cols, rows, freeze: 1 };
}

function abaDicionario(t) {
  const rows = [
    [{ v: 'DICIONÁRIO DE COLUNAS', s: S.TITULO }],
    [{ v: 'Colunas marcadas com * na aba Dados são obrigatórias.', s: S.NOTA }],
    [],
    [{ v: 'Coluna', s: S.CABECALHO }, { v: 'Tipo', s: S.CABECALHO },
     { v: 'Obrigatória', s: S.CABECALHO }, { v: 'O que registrar', s: S.CABECALHO }]
  ];
  t.colunas.forEach(c => rows.push([
    { v: c.nome, s: S.CALCULADO }, { v: c.tipo }, { v: c.obrigatorio ? 'sim' : 'não' }, { v: c.desc }
  ]));
  if (t.estratificacao !== false) {
    rows.push(
      [],
      [{ v: 'POR QUE AS COLUNAS DE ESTRATIFICAÇÃO IMPORTAM', s: S.SECAO }],
      [{ v: 'Turno, operador, máquina, lote e data permitem separar o problema por fonte. Registrar depois é impossível — se a coluna ficar vazia agora, essa análise nunca poderá ser feita. É o erro mais caro da fase de medição, porque custa uma nova rodada inteira de coleta.' }]
    );
  }
  return { name: 'Dicionário', cols: [30, 16, 14, 76], rows, freeze: 4 };
}

function gerar(t) {
  const wb = createWorkbook([abaLeiaMe(t), abaContexto(t), abaDados(t), abaDicionario(t)]);
  const dest = path.join(OUT, t.file);
  fs.writeFileSync(dest, wb);
  return { file: t.file, bytes: wb.length };
}

// --------------------------------------------------------- colunas comuns
const C = {
  data: { nome: 'Data', tipo: 'data', obrigatorio: true, desc: 'Data da medição, formato AAAA-MM-DD.', largura: 14 },
  hora: { nome: 'Hora', tipo: 'texto', desc: 'Hora da medição (HH:MM). Útil para detectar padrões intradiários.', largura: 10 },
  turno: { nome: 'Turno', tipo: 'texto', desc: 'Turno em que o dado foi gerado. Diferença entre turnos é um dos achados mais frequentes.', largura: 10 },
  operador: { nome: 'Operador', tipo: 'texto', desc: 'Código do operador, NUNCA o nome. A análise é do sistema, não da pessoa.', largura: 14 },
  maquina: { nome: 'Máquina', tipo: 'texto', desc: 'Equipamento, linha ou posto.', largura: 14 },
  cavidade: { nome: 'Cavidade/Posição', tipo: 'texto', desc: 'Cavidade do molde ou posição no dispositivo, quando aplicável.', largura: 16 },
  lote: { nome: 'Lote MP', tipo: 'texto', desc: 'Lote da matéria-prima. Isola variação vinda do fornecedor.', largura: 14 },
  produto: { nome: 'Produto', tipo: 'texto', desc: 'Código do produto ou modelo.', largura: 16 },
  obs: { nome: 'Observação', tipo: 'texto', desc: 'Qualquer anormalidade do momento: troca de ferramenta, ajuste, parada, evento fora do comum. É o que explica os outliers depois.', largura: 40 }
};

// ============================================================== TEMPLATES
const TEMPLATES = [];

// ---------- ESTATÍSTICA BÁSICA -------------------------------------------
TEMPLATES.push({
  file: '01-estatistica-descritiva.xlsx',
  skill: 'descriptive-stats',
  titulo: 'Análise Estatística Descritiva',
  comoPedir: 'Faça a análise descritiva desta planilha',
  objetivo: 'Caracterizar um conjunto de dados: tendência central, dispersão, forma da distribuição e presença de outliers. É o primeiro passo antes de qualquer teste ou índice — olhar os dados antes de modelá-los.',
  comoPreencher: [
    'Uma linha por observação individual. Não agregue, não resuma, não calcule médias antes.',
    'Preencha a coluna Valor com o dado medido; use a mesma unidade em todas as linhas.',
    'Preencha as colunas de estratificação (turno, operador, máquina, lote) sempre que existirem.',
    'Registre na coluna Observação qualquer anormalidade do momento da medição.',
    'Mantenha a ordem cronológica de coleta — ela permite detectar deriva e tendência.'
  ],
  erros: [
    'Colar médias já calculadas em vez dos dados brutos: perde-se toda a informação de dispersão.',
    'Misturar unidades na mesma coluna (mm e cm, minutos e horas).',
    'Deixar as colunas de estratificação vazias — inviabiliza a análise por fonte de variação.',
    'Remover outliers antes de enviar. Envie tudo; a investigação do outlier costuma ser o achado.'
  ],
  contexto: [['Unidade de medida', '', 'obrigatório'], ['O que você quer descobrir', '', '']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial da observação, na ordem de coleta.', largura: 8 },
    C.data, C.hora,
    { nome: 'Valor', tipo: 'número', obrigatorio: true, desc: 'A medição. Só número, sem unidade e sem texto.', largura: 14 },
    C.turno, C.operador, C.maquina, C.lote, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', '2026-03-02', '08:15', 24.13, 'A', 'OP-01', 'M1', 'L-4471', ''],
    ['EXEMPLO 2', '2026-03-02', '09:40', 24.55, 'A', 'OP-01', 'M1', 'L-4471', 'troca de ferramenta 09:30']
  ]
});

TEMPLATES.push({
  file: '02-analise-grafica.xlsx',
  skill: 'graphical-analysis',
  titulo: 'Análise Gráfica (histograma, boxplot, tendência, dotplot)',
  comoPedir: 'Faça a análise gráfica desta planilha e me diga o que os gráficos revelam',
  objetivo: 'Enxergar o comportamento dos dados antes de calcular qualquer coisa. Histograma mostra a forma, boxplot compara grupos, gráfico de tendência revela deriva e mudança de patamar, dotplot funciona com amostras pequenas.',
  comoPreencher: [
    'Uma linha por observação, na ordem cronológica de coleta.',
    'A coluna Grupo é o que separa as caixas do boxplot: turno, máquina, fornecedor, período — o que você quiser comparar.',
    'Se quiser comparar por mais de um critério, use Grupo e Subgrupo.',
    'Mantenha pelo menos 20 observações por grupo para que o boxplot seja informativo.',
    'Não ordene os dados por valor — isso destrói o gráfico de tendência.'
  ],
  erros: [
    'Ordenar a planilha por valor: o gráfico de tendência passa a mostrar uma rampa artificial.',
    'Grupos com 3 ou 4 pontos: o boxplot fica sem significado. Use dotplot nesse caso.',
    'Dados de fontes diferentes empilhados sem coluna de Grupo — o histograma vira bimodal e ninguém entende por quê.'
  ],
  contexto: [['Unidade de medida', '', 'obrigatório'], ['O que você quer comparar', '', 'obrigatório'],
             ['Limites de especificação (LIE / LSE)', '', 'se houver']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial, na ordem de coleta.', largura: 8 },
    C.data,
    { nome: 'Valor', tipo: 'número', obrigatorio: true, desc: 'A medição.', largura: 14 },
    { nome: 'Grupo', tipo: 'texto', obrigatorio: true, desc: 'Critério principal de comparação (turno, máquina, fornecedor...).', largura: 16 },
    { nome: 'Subgrupo', tipo: 'texto', desc: 'Segundo critério, se quiser cruzar duas dimensões.', largura: 16 },
    C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', '2026-03-02', 24.13, 'Turno A', 'M1', ''],
    ['EXEMPLO 2', '2026-03-02', 25.02, 'Turno B', 'M1', '']
  ]
});

TEMPLATES.push({
  file: '03-teste-normalidade.xlsx',
  skill: 'normality-test',
  titulo: 'Teste de Normalidade',
  comoPedir: 'Teste a normalidade destes dados e me diga o que fazer se não forem normais',
  objetivo: 'Verificar se os dados seguem distribuição normal — premissa de vários testes e do cálculo tradicional de capabilidade. Mais importante que o veredito: descobrir POR QUE não são normais, porque a causa determina o tratamento.',
  comoPreencher: [
    'Uma linha por observação. Mínimo de 30 pontos para o teste ser confiável.',
    'Não agrupe nem resuma. O teste precisa dos valores individuais.',
    'Se você suspeita que os dados vêm de duas fontes (duas máquinas, dois turnos), preencha a coluna Fonte — é a causa mais comum de não-normalidade.',
    'Informe na aba Contexto se a característica tem limite físico natural (planeza, rugosidade, concentricidade, tempo até evento): essas grandezas são naturalmente assimétricas e não deveriam ser forçadas à normalidade.'
  ],
  erros: [
    'Concluir "não normal, então transformo" sem investigar a causa. Mistura de populações exige separar, não transformar.',
    'Usar n < 30 e concluir normalidade: o teste não tem poder para detectar desvio nenhum.',
    'Usar n muito grande e rejeitar por desvio irrelevante: com n = 5.000 qualquer assimetria mínima dá p < 0,05. Olhe o gráfico.'
  ],
  contexto: [['Unidade de medida', '', 'obrigatório'],
             ['A característica tem limite físico natural?', '', 'ex.: não pode ser negativa, tem zero natural'],
             ['Para que você precisa da normalidade', '', 'teste de hipótese / capabilidade / carta de controle']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial, na ordem de coleta.', largura: 8 },
    C.data,
    { nome: 'Valor', tipo: 'número', obrigatorio: true, desc: 'A medição.', largura: 14 },
    { nome: 'Fonte', tipo: 'texto', desc: 'Máquina, turno, cavidade ou fornecedor. Se houver mistura de populações, é aqui que ela aparece.', largura: 18 },
    C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', '2026-03-02', 24.13, 'M1', ''],
    ['EXEMPLO 2', '2026-03-02', 24.48, 'M1', '']
  ]
});

TEMPLATES.push({
  file: '04-testes-parametricos.xlsx',
  skill: 'parametric-tests',
  titulo: 'Testes Paramétricos (t de 1 e 2 amostras, pareado, proporções)',
  comoPedir: 'Escolha e execute o teste paramétrico adequado para estes dados',
  objetivo: 'Comparar médias ou proporções entre grupos, ou contra um alvo, com verificação de premissas, tamanho de efeito e intervalo de confiança — não só o p-valor.',
  comoPreencher: [
    'Use formato longo: uma linha por observação, com a coluna Grupo identificando a que amostra ela pertence.',
    'Para teste de 1 amostra, deixe Grupo com um único valor e informe o alvo na aba Contexto.',
    'Para dados PAREADOS (antes/depois na mesma peça, mesmo operador, mesma máquina), preencha a coluna ID do par — é ela que diz ao teste que as observações estão ligadas.',
    'Informe na aba Contexto a diferença mínima que seria praticamente relevante. Sem isso não dá para interpretar o resultado nem calcular poder.'
  ],
  erros: [
    'Não preencher ID do par em dados pareados: o teste perde muito poder e pode não detectar um efeito real.',
    'Definir a diferença relevante depois de ver o resultado. Isso é racionalização, não análise.',
    'Grupos medidos em períodos diferentes sem registrar isso — o efeito do tempo fica confundido com o efeito do grupo.',
    'Reportar só o p-valor. Sem tamanho de efeito e intervalo de confiança, o resultado não sustenta decisão.'
  ],
  contexto: [['Tipo de comparação', '', '1 amostra / 2 independentes / 2 pareadas'],
             ['Valor alvo (se 1 amostra)', '', ''],
             ['Diferença mínima praticamente relevante', '', 'obrigatório'],
             ['Unidade de medida', '', 'obrigatório']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial.', largura: 8 },
    { nome: 'Grupo', tipo: 'texto', obrigatorio: true, desc: 'Nome da amostra: "Antes"/"Depois", "Método A"/"Método B", "Fornecedor 1"/"Fornecedor 2".', largura: 18 },
    { nome: 'Valor', tipo: 'número', obrigatorio: true, desc: 'A medição.', largura: 14 },
    { nome: 'ID do par', tipo: 'texto', desc: 'SÓ para dados pareados: identificador da peça/operador/máquina que aparece nos dois grupos.', largura: 14 },
    C.data, C.turno, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', 'Antes', 42.5, 'PC-001', '2026-03-02', 'A', ''],
    ['EXEMPLO 2', 'Depois', 38.1, 'PC-001', '2026-03-16', 'A', '']
  ]
});

TEMPLATES.push({
  file: '05-anova.xlsx',
  skill: 'anova',
  titulo: 'ANOVA (um fator, dois fatores, medidas repetidas)',
  comoPedir: 'Rode a ANOVA destes dados, com diagnóstico de resíduos e comparações múltiplas',
  objetivo: 'Comparar médias de três ou mais grupos e, quando há dois fatores, verificar se eles interagem. A interação costuma ser o achado mais valioso — e é invisível quando se testa um fator por vez.',
  comoPreencher: [
    'Formato longo: uma linha por observação. Nunca uma coluna por grupo.',
    'Fator 1 é obrigatório. Preencha Fator 2 apenas se quiser ANOVA fatorial.',
    'Procure equilibrar o número de observações por grupo (mínimo 5, idealmente 10 ou mais).',
    'Se as medições se repetem no mesmo item, preencha ID do sujeito — isso muda o modelo para medidas repetidas.',
    'Use a coluna Bloco para o que varia e você conhece mas não quer estudar: dia, lote de matéria-prima, turno.'
  ],
  erros: [
    'Formato largo (uma coluna por grupo): a ANOVA precisa de formato longo.',
    'Grupos muito desbalanceados sem justificativa — reduz poder e complica a interpretação.',
    'Ignorar a interação numa ANOVA de dois fatores: se ela for significativa, interpretar os efeitos principais isoladamente leva a conclusão errada.',
    'Pular o diagnóstico de resíduos. Sem ele, os p-valores não são confiáveis.'
  ],
  contexto: [['Nome do Fator 1', '', 'obrigatório'], ['Nome do Fator 2', '', 'se houver'],
             ['Unidade da resposta', '', 'obrigatório'],
             ['Diferença mínima praticamente relevante', '', 'obrigatório']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial.', largura: 8 },
    { nome: 'Fator 1', tipo: 'texto', obrigatorio: true, desc: 'Nível do fator principal (máquina, fornecedor, método, turno).', largura: 16 },
    { nome: 'Fator 2', tipo: 'texto', desc: 'Nível do segundo fator, para ANOVA fatorial. Deixe vazio se for um fator só.', largura: 16 },
    { nome: 'Resposta', tipo: 'número', obrigatorio: true, desc: 'A variável medida (Y).', largura: 14 },
    { nome: 'ID do sujeito', tipo: 'texto', desc: 'Só para medidas repetidas: item medido mais de uma vez.', largura: 14 },
    { nome: 'Bloco', tipo: 'texto', desc: 'Fonte de variação conhecida que você quer remover do erro: dia, lote, turno.', largura: 14 },
    C.data, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', 'Máquina 1', 'Fornecedor A', 24.13, '', 'Dia 1', '2026-03-02', ''],
    ['EXEMPLO 2', 'Máquina 2', 'Fornecedor A', 25.80, '', 'Dia 1', '2026-03-02', '']
  ]
});

TEMPLATES.push({
  file: '06-regressao-simples.xlsx',
  skill: 'simple-regression',
  titulo: 'Regressão Linear Simples',
  comoPedir: 'Faça a regressão de Y em função de X, com diagnóstico de resíduos',
  objetivo: 'Modelar a relação entre uma variável de entrada (X) e uma resposta (Y): quanto Y muda quando X muda, com que precisão, e se o modelo linear é adequado.',
  comoPreencher: [
    'Uma linha por par (X, Y) observado no mesmo item ou no mesmo momento.',
    'Cubra a maior faixa possível de X. Regressão com X concentrado numa faixa estreita não detecta a relação.',
    'Mínimo de 25 a 30 pares. Com menos, o intervalo de confiança dos coeficientes fica largo demais para decidir.',
    'Informe na aba Contexto se os dados vieram de experimento planejado ou de observação — isso determina se é possível falar em causa.',
    'Registre variáveis que possam confundir a relação na coluna Covariável.'
  ],
  erros: [
    'Concluir causalidade a partir de dados observacionais sem discutir as variáveis de confusão.',
    'Extrapolar o modelo além da faixa de X observada.',
    'Reportar R² alto como prova de que o modelo está correto: R² alto com padrão nos resíduos significa modelo errado.',
    'Não olhar o gráfico de dispersão antes de ajustar. Relação curva ajustada com reta produz coeficiente sem sentido.'
  ],
  contexto: [['Nome e unidade de X', '', 'obrigatório'], ['Nome e unidade de Y', '', 'obrigatório'],
             ['Origem dos dados', '', 'experimento planejado / observação'],
             ['Faixa operacional válida de X', '', 'obrigatório — evita extrapolação']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial.', largura: 8 },
    { nome: 'X', tipo: 'número', obrigatorio: true, desc: 'Variável preditora (temperatura, pressão, velocidade, tempo...).', largura: 14 },
    { nome: 'Y', tipo: 'número', obrigatorio: true, desc: 'Variável resposta.', largura: 14 },
    { nome: 'Covariável', tipo: 'texto/número', desc: 'Outra variável que pode influenciar Y e que você registrou. Ajuda a checar confusão.', largura: 16 },
    C.data, C.maquina, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', 185, 24.13, 'lote A', '2026-03-02', 'M1', ''],
    ['EXEMPLO 2', 195, 24.91, 'lote A', '2026-03-02', 'M1', '']
  ]
});

// ---------- CEP E CAPABILIDADE -------------------------------------------
TEMPLATES.push({
  file: '07-carta-de-controle-cep.xlsx',
  skill: 'spc-analyzer',
  titulo: 'Carta de Controle (CEP)',
  comoPedir: 'Escolha a carta adequada, calcule os limites e interprete os sinais',
  objetivo: 'Separar causa comum de causa especial. É a pergunta que determina a estratégia inteira: variação do sistema exige mudar o sistema; evento identificável exige investigar o evento.',
  comoPreencher: [
    'Uma linha por PEÇA medida, não por subgrupo. O agrupamento é feito pela coluna Subgrupo.',
    'O subgrupo deve reunir peças produzidas sob condições tão idênticas quanto possível: mesma máquina, mesmo operador, mesmo turno, em curto intervalo. Este é o conceito central do CEP.',
    'Mantenha a ordem cronológica. A carta de controle é um gráfico no tempo.',
    'Para carta de individuais (I-MR), use um número de subgrupo diferente em cada linha.',
    'Para dados de atributo, preencha Tamanho da amostra e Nº de defeitos/defeituosos em vez de Valor.',
    'Colete pelo menos 20 a 25 subgrupos antes de estabelecer limites.'
  ],
  erros: [
    'Formar subgrupos misturando máquinas ou turnos: os limites ficam largos demais e a carta deixa de detectar qualquer coisa.',
    'Agrupar por conveniência de coleta em vez de por racional técnico.',
    'Desenhar os limites de especificação numa carta de médias. São coisas diferentes: limites de controle vêm dos dados, especificação vem do cliente.',
    'Recalcular os limites a cada sinal — isso apaga o histórico e mascara a instabilidade.'
  ],
  contexto: [['Característica medida', '', 'obrigatório'], ['Unidade', '', 'obrigatório'],
             ['Tipo de dado', '', 'contínuo / defeituosos / defeitos'],
             ['Tamanho do subgrupo', '', 'obrigatório — 1 para I-MR'],
             ['Racional do subgrupo', '', 'obrigatório — como as peças foram agrupadas e por quê'],
             ['LIE / Alvo / LSE', '', 'só para referência; NÃO entram na carta']],
  colunas: [
    { nome: 'Subgrupo', tipo: 'inteiro', obrigatorio: true, desc: 'Número do subgrupo. Peças do mesmo subgrupo repetem o número. Para I-MR, um número por linha.', largura: 12 },
    C.data, C.hora,
    { nome: 'Valor', tipo: 'número', desc: 'A medição (dados contínuos).', largura: 14 },
    { nome: 'Tam. amostra', tipo: 'inteiro', desc: 'Só para atributo: quantas peças foram inspecionadas.', largura: 14 },
    { nome: 'Nº defeitos', tipo: 'inteiro', desc: 'Só para atributo: quantos defeitos ou peças defeituosas.', largura: 12 },
    C.turno, C.operador, C.maquina, C.cavidade, C.lote, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', '2026-03-02', '08:00', 24.13, '', '', 'A', 'OP-01', 'M1', 'cav1', 'L-4471', ''],
    ['EXEMPLO 1', '2026-03-02', '08:00', 24.28, '', '', 'A', 'OP-01', 'M1', 'cav2', 'L-4471', '']
  ]
});

TEMPLATES.push({
  file: '08-estudo-de-capabilidade.xlsx',
  skill: 'capability-study',
  titulo: 'Estudo de Capabilidade (Cp, Cpk, Pp, Ppk)',
  comoPedir: 'Faça o estudo de capabilidade seguindo a sequência correta',
  objetivo: 'Avaliar se o processo atende à especificação — depois de confirmar que o sistema de medição é confiável, que o processo é estável e que a distribuição foi tratada corretamente.',
  comoPreencher: [
    'Uma linha por peça medida, em ordem cronológica.',
    'Preencha a coluna Subgrupo: ela é o que permite separar variação de curto prazo (Cp/Cpk) de longo prazo (Pp/Ppk). A diferença entre as duas é diagnóstico.',
    'Informe LIE, LSE e alvo na aba Contexto. Se a especificação for unilateral, preencha só o lado que existe.',
    'Informe o %R&R do sistema de medição. Sem ele o resultado sai marcado como provisório.',
    'Colete pelo menos 100 peças para decisão de aprovação; 30 é o mínimo para uma estimativa preliminar.'
  ],
  erros: [
    'Calcular Cpk antes de verificar estabilidade: o índice descreve um processo que nunca existiu.',
    'Calcular Cpk com R&R acima de 30%: você está medindo o instrumento, não o processo.',
    'Coletar as peças todas do mesmo lote ou do mesmo turno: não representa a variação real.',
    'Forçar normalidade em característica com limite físico natural (planeza, rugosidade, concentricidade).'
  ],
  contexto: [['Característica medida', '', 'obrigatório'], ['Unidade', '', 'obrigatório'],
             ['LIE (limite inferior)', '', 'obrigatório se houver'],
             ['Alvo', '', ''], ['LSE (limite superior)', '', 'obrigatório se houver'],
             ['Origem da tolerância', '', 'quem definiu e com base em quê'],
             ['Tamanho do subgrupo', '', 'obrigatório']],
  colunas: [
    { nome: 'Subgrupo', tipo: 'inteiro', obrigatorio: true, desc: 'Número do subgrupo racional.', largura: 12 },
    C.data, C.hora,
    { nome: 'Medição', tipo: 'número', obrigatorio: true, desc: 'O valor medido.', largura: 14 },
    C.turno, C.operador, C.maquina, C.cavidade, C.lote, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', '2026-03-02', '08:00', 24.13, 'A', 'OP-01', 'M1', 'cav1', 'L-4471', ''],
    ['EXEMPLO 1', '2026-03-02', '08:00', 24.28, 'A', 'OP-01', 'M1', 'cav2', 'L-4471', '']
  ]
});

TEMPLATES.push({
  file: '09-msa-gage-rr.xlsx',
  skill: 'msa-gage-rr',
  titulo: 'MSA — Estudo de R&R (Gage R&R)',
  comoPedir: 'Interprete este estudo de R&R pelos critérios AIAG',
  objetivo: 'Descobrir quanto da variação observada vem do processo e quanto vem do jeito de medir. É a primeira pergunta de qualquer projeto baseado em dados, e a mais pulada.',
  comoPreencher: [
    'Estrutura padrão: 10 peças × 3 operadores × 3 repetições = 90 linhas.',
    'ESCOLHA DAS PEÇAS: elas devem cobrir a faixa real de variação do processo, incluindo algumas próximas aos limites e algumas fora. Dez peças boas do mesmo lote reprovam qualquer sistema de medição.',
    'A ordem de medição deve ser ALEATÓRIA e CEGA: o operador não sabe qual peça está medindo nem o valor anterior.',
    'Use os operadores que realmente medem na rotina, não os melhores.',
    'Meça nas condições reais de uso, não em laboratório climatizado se a rotina é no chão de fábrica.'
  ],
  erros: [
    'Selecionar peças parecidas entre si: a variação peça-a-peça fica artificialmente baixa e o %R&R sai artificialmente alto.',
    'Medição não cega: o operador tende a repetir o valor que lembra.',
    'Ordem sistemática (peça 1, 2, 3...): confunde efeito de aprendizado com repetibilidade.',
    'Usar R&R para dados de atributo. Nesse caso o estudo é de concordância (Kappa).'
  ],
  contexto: [['Instrumento', '', 'obrigatório'], ['Resolução do instrumento', '', 'obrigatório'],
             ['Característica medida', '', 'obrigatório'], ['Unidade', '', 'obrigatório'],
             ['LIE / LSE (tolerância)', '', 'obrigatório para %Tolerância'],
             ['Nº de peças / operadores / repetições', '', 'obrigatório'],
             ['A ordem foi aleatorizada e cega?', '', 'obrigatório']],
  colunas: [
    { nome: 'Peça', tipo: 'texto', obrigatorio: true, desc: 'Identificação da peça (1 a 10). O operador não deve ver este código.', largura: 10 },
    { nome: 'Operador', tipo: 'texto', obrigatorio: true, desc: 'Código do operador (A, B, C).', largura: 12 },
    { nome: 'Repetição', tipo: 'inteiro', obrigatorio: true, desc: 'Número da repetição (1, 2, 3).', largura: 12 },
    { nome: 'Medição', tipo: 'número', obrigatorio: true, desc: 'O valor medido.', largura: 14 },
    { nome: 'Ordem real', tipo: 'inteiro', desc: 'Posição desta medição na sequência aleatorizada de execução.', largura: 12 },
    C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', 'A', 1, 24.13, 17, ''],
    ['EXEMPLO 1', 'A', 2, 24.15, 43, '']
  ],
  estratificacao: false
});

// ---------- LEAN ----------------------------------------------------------
TEMPLATES.push({
  file: '10-vsm-mapa-de-fluxo.xlsx',
  skill: 'vsm-builder',
  titulo: 'VSM — Mapa de Fluxo de Valor',
  comoPedir: 'Monte o VSM do estado atual e calcule takt, lead time e %VA',
  objetivo: 'Revelar para onde vai o tempo. Em quase toda operação, o tempo que agrega valor é menos de 5% do lead time total — o VSM mostra onde estão os outros 95%.',
  comoPreencher: [
    'Uma linha por ETAPA do processo, na ordem em que o material flui.',
    'Estoque a jusante é a quantidade de peças ENTRE esta etapa e a próxima. É o que vira dias de lead time.',
    'Tempo de ciclo é o intervalo entre a saída de duas peças consecutivas, não o tempo que a peça leva para atravessar a etapa.',
    'Disponibilidade e taxa de qualidade são obrigatórias: sem elas o tempo de ciclo efetivo fica errado e o gargalo real não aparece.',
    'Informe a demanda do cliente e o tempo disponível na aba Contexto — é o que define o takt.'
  ],
  erros: [
    'Confundir tempo de ciclo com lead time da etapa: o cálculo inteiro sai errado.',
    'Registrar estoque em dias em vez de peças: informe em peças e deixe a conversão para a análise.',
    'Mapear a fábrica inteira em vez de uma família de produtos.',
    'Usar disponibilidade nominal (a do catálogo) em vez da real medida.'
  ],
  contexto: [['Família de produtos', '', 'obrigatório'], ['Demanda do cliente (peças/mês)', '', 'obrigatório'],
             ['Dias úteis no mês', '', 'obrigatório'], ['Turnos por dia / horas por turno', '', 'obrigatório'],
             ['Paradas planejadas por turno (min)', '', 'obrigatório'],
             ['Início e fim do escopo mapeado', '', 'obrigatório']],
  colunas: [
    { nome: 'Ordem', tipo: 'inteiro', obrigatorio: true, desc: 'Sequência da etapa no fluxo (1, 2, 3...).', largura: 8 },
    { nome: 'Etapa', tipo: 'texto', obrigatorio: true, desc: 'Nome do processo.', largura: 22 },
    { nome: 'TC (s)', tipo: 'número', obrigatorio: true, desc: 'Tempo de ciclo em segundos.', largura: 10 },
    { nome: 'TR setup (min)', tipo: 'número', desc: 'Tempo de troca / setup em minutos.', largura: 14 },
    { nome: 'Disponibilidade (%)', tipo: 'número', obrigatorio: true, desc: 'Disponibilidade real medida, não a nominal.', largura: 16 },
    { nome: 'Qualidade FTT (%)', tipo: 'número', obrigatorio: true, desc: 'Percentual que passa sem retrabalho.', largura: 16 },
    { nome: 'Nº operadores', tipo: 'número', desc: 'Operadores alocados na etapa.', largura: 12 },
    { nome: 'Tam. lote', tipo: 'número', desc: 'Tamanho do lote de produção.', largura: 12 },
    { nome: 'Estoque a jusante (peças)', tipo: 'número', obrigatorio: true, desc: 'Peças paradas ENTRE esta etapa e a próxima. Vira dias de lead time.', largura: 20 },
    C.obs
  ],
  exemplos: [
    [1, 'EXEMPLO Corte', 42, 35, 88, 97, 1, 500, 1200, ''],
    [2, 'EXEMPLO Usinagem', 55, 90, 76, 94, 2, 500, 3400, 'gargalo aparente']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '11-oee-e-perdas.xlsx',
  skill: 'oee-analyzer',
  titulo: 'OEE e as Seis Grandes Perdas',
  comoPedir: 'Calcule o OEE, decomponha as perdas e ligue cada uma ao pilar de TPM',
  objetivo: 'OEE de 60% não diz nada. Sessenta por cento causado por microparadas exige uma ação completamente diferente de 60% causado por setup. O valor está na decomposição.',
  comoPreencher: [
    'Uma linha por PARADA ou evento, dentro do período analisado.',
    'Classifique cada parada como Planejada ou Não planejada. Paradas planejadas saem do tempo de carga; tratá-las como indisponibilidade distorce tudo.',
    'REGISTRE AS MICROPARADAS. Interrupções de menos de 5 minutos raramente são anotadas e costumam valer 10 a 20 pontos de OEE. Se não houver registro, faça uma observação de turno completo com cronômetro.',
    'Preencha a aba Contexto com tempo de ciclo teórico, peças produzidas e peças boas — são eles que fecham a conta de Performance e Qualidade.',
    'Informe se o equipamento é o gargalo. Maximizar OEE de equipamento que não é gargalo gera superprodução.'
  ],
  erros: [
    'Não registrar microparadas: a maior perda fica invisível e o OEE parece inexplicavelmente baixo.',
    'Contar paradas planejadas como indisponibilidade.',
    'Usar tempo de ciclo teórico "acordado" e frouxo: esconde a perda de velocidade e pode dar Performance acima de 100%.',
    'Não contar retrabalho: a peça consumiu tempo duas vezes, mas a perda some do cálculo.'
  ],
  contexto: [['Equipamento', '', 'obrigatório'], ['Período analisado', '', 'obrigatório'],
             ['Tempo calendário do período (min)', '', 'obrigatório'],
             ['Tempo de ciclo teórico (s/peça)', '', 'obrigatório'],
             ['Peças produzidas no período', '', 'obrigatório'],
             ['Peças boas no período', '', 'obrigatório'],
             ['Este equipamento é o gargalo?', '', 'obrigatório']],
  colunas: [
    C.data, { nome: 'Hora início', tipo: 'texto', desc: 'HH:MM do início da parada.', largura: 12 },
    { nome: 'Duração (min)', tipo: 'número', obrigatorio: true, desc: 'Duração da parada em minutos. Inclua as microparadas.', largura: 14 },
    { nome: 'Tipo', tipo: 'texto', obrigatorio: true, desc: 'Planejada ou Não planejada.', largura: 16 },
    { nome: 'Categoria da perda', tipo: 'texto', obrigatorio: true, desc: 'Quebra / Setup e ajuste / Microparada / Velocidade reduzida / Defeito e retrabalho / Perda de partida / Refeição / Manutenção programada / Sem demanda.', largura: 24 },
    { nome: 'Descrição', tipo: 'texto', desc: 'O que aconteceu.', largura: 34 },
    C.turno, C.operador
  ],
  exemplos: [
    ['2026-03-02', '09:12', 47, 'Não planejada', 'Quebra', 'EXEMPLO rolamento do fuso', 'A', 'OP-01'],
    ['2026-03-02', '11:40', 3, 'Não planejada', 'Microparada', 'EXEMPLO travamento na esteira', 'A', 'OP-01']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '12-trabalho-padronizado.xlsx',
  skill: 'standard-work',
  titulo: 'Trabalho Padronizado e Balanceamento',
  comoPedir: 'Monte a tabela de capacidade, o Yamazumi e analise o balanceamento',
  objetivo: 'Estabelecer o método atual com números: tempo por elemento, carga por operador contra o takt, e onde está o desbalanceamento e o desperdício.',
  comoPreencher: [
    'Uma linha por ELEMENTO de trabalho, com as 10 observações cronometradas nas colunas Obs 1 a Obs 10.',
    'Divida o trabalho em elementos de 3 a 30 segundos, com início e fim inequívocos (um som, um movimento, o momento em que a peça toca a bancada).',
    'Separe tempo manual, tempo de máquina (operador livre) e tempo de caminhada. Somar tudo como carga do operador faz a linha parecer mais carregada do que é.',
    'Observe o operador que executa o método atual, não o mais rápido nem o instrutor.',
    'Classifique cada elemento como agrega valor, necessário mas não agregador, ou desperdício.'
  ],
  erros: [
    'Menos de 10 observações por elemento: a estimativa fica instável.',
    'Elementos longos demais (acima de 30 s): escondem desperdício dentro deles.',
    'Usar a média em vez do menor tempo repetível: a média incorpora as anormalidades como se fossem parte do trabalho.',
    'Padronizar quando a amplitude entre observações passa de 25% da mediana. Nesse caso ainda não existe método — documentar agora registra o caos.'
  ],
  contexto: [['Operação / célula', '', 'obrigatório'], ['Takt time (s)', '', 'obrigatório'],
             ['Demanda do cliente por turno', '', 'obrigatório'],
             ['Tempo disponível por turno (min)', '', 'obrigatório'],
             ['Nº atual de operadores', '', 'obrigatório']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', obrigatorio: true, desc: 'Sequência do elemento.', largura: 8 },
    { nome: 'Elemento', tipo: 'texto', obrigatorio: true, desc: 'Descrição do elemento de trabalho.', largura: 30 },
    { nome: 'Operador', tipo: 'texto', obrigatorio: true, desc: 'Quem executa este elemento.', largura: 12 },
    { nome: 'Tipo', tipo: 'texto', obrigatorio: true, desc: 'Manual / Máquina / Caminhada.', largura: 12 },
    { nome: 'Valor', tipo: 'texto', desc: 'AV (agrega valor) / NNA (necessário não agregador) / D (desperdício).', largura: 10 },
    { nome: 'Obs 1', tipo: 'número', obrigatorio: true, desc: 'Tempo cronometrado, em segundos.', largura: 9 },
    { nome: 'Obs 2', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 3', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 4', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 5', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 6', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 7', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 8', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 9', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    { nome: 'Obs 10', tipo: 'número', desc: 'Tempo cronometrado.', largura: 9 },
    C.obs
  ],
  exemplos: [
    [1, 'EXEMPLO Pegar peça do contenedor', 'OP-1', 'Manual', 'NNA', 3.2, 3.4, 3.1, 3.6, 3.3, 3.2, 3.5, 3.3, 3.1, 3.4, ''],
    [2, 'EXEMPLO Posicionar no dispositivo', 'OP-1', 'Manual', 'AV', 5.1, 5.4, 5.0, 7.8, 5.2, 5.3, 5.1, 5.5, 5.2, 5.0, 'obs 4: peça emperrou']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '13-evento-kaizen.xlsx',
  skill: 'kaizen-event-designer',
  titulo: 'Evento Kaizen — linha de base e plano',
  comoPedir: 'Avalie se este tema serve para Kaizen e monte a agenda da semana',
  objetivo: 'Registrar a linha de base antes do evento (o número de "antes" acordado por todos) e acompanhar os itens de ação com dono e prazo. Sem linha de base assinada, o ganho será questionado depois e ninguém conseguirá provar nada.',
  comoPreencher: [
    'Na aba Dados, registre as métricas de antes e depois, uma linha por métrica.',
    'A linha de base deve ser coletada nas 2 a 3 semanas ANTES do evento. Não se coleta dado durante a semana — perde-se metade do tempo.',
    'Inclua obrigatoriamente uma métrica de contrapeso: o que pode piorar enquanto você melhora a principal.',
    'Marque cada ganho como Estrutural (garantido por layout, dispositivo, gabarito) ou Comportamental (depende de alguém continuar fazendo). Os comportamentais são os que regridem.',
    'Preencha os itens de ação do plano de 30 dias com nome de pessoa, não de área.'
  ],
  erros: [
    'Linha de base estimada em vez de medida.',
    'Ausência de métrica de contrapeso: a melhoria pode estar empurrando o problema para outro lugar.',
    'Itens de ação com dono "Manutenção" em vez de uma pessoa.',
    'Reportar ganho de uma semana como se fosse sustentável. Amostra pequena e efeito de novidade ainda estão presentes.'
  ],
  contexto: [['Tema do evento', '', 'obrigatório'], ['Área', '', 'obrigatório'],
             ['Data do evento', '', 'obrigatório'], ['Facilitador', '', ''],
             ['Patrocinador', '', 'obrigatório'],
             ['Alçada de decisão do time (R$)', '', 'obrigatório — evita a paralisia da quarta-feira'],
             ['Período da linha de base', '', 'obrigatório']],
  colunas: [
    { nome: 'Tipo', tipo: 'texto', obrigatorio: true, desc: 'Métrica ou Ação.', largura: 10 },
    { nome: 'Item', tipo: 'texto', obrigatorio: true, desc: 'Nome da métrica ou descrição da ação.', largura: 34 },
    { nome: 'Papel', tipo: 'texto', desc: 'Para métricas: Primária / Secundária / Contrapeso.', largura: 14 },
    { nome: 'Antes', tipo: 'número', desc: 'Valor da linha de base.', largura: 12 },
    { nome: 'Depois', tipo: 'número', desc: 'Valor medido ao final.', largura: 12 },
    { nome: 'Unidade', tipo: 'texto', desc: 'Unidade da métrica.', largura: 12 },
    { nome: 'Natureza do ganho', tipo: 'texto', desc: 'Estrutural ou Comportamental. Os comportamentais exigem mecanismo de sustentação.', largura: 20 },
    { nome: 'Dono', tipo: 'texto', desc: 'Nome da pessoa responsável.', largura: 16 },
    { nome: 'Prazo', tipo: 'data', desc: 'Data de conclusão acordada.', largura: 12 },
    C.obs
  ],
  exemplos: [
    ['Métrica', 'EXEMPLO Tempo de setup', 'Primária', 92, 34, 'min', 'Estrutural', 'Ana', '', ''],
    ['Ação', 'EXEMPLO Fixar gabarito de altura', '', '', '', '', '', 'Carlos', '2026-04-10', '']
  ],
  estratificacao: false
});

// ---------- DMAIC E ANÁLISE DE PROBLEMA ----------------------------------
TEMPLATES.push({
  file: '14-projeto-dmaic.xlsx',
  skill: 'dmaic-navigator',
  titulo: 'Projeto DMAIC — linha de base e acompanhamento',
  comoPedir: 'Estruture este projeto DMAIC e faça o tollgate da fase atual',
  objetivo: 'Registrar a série histórica da métrica primária e das secundárias ao longo do projeto, com marcação das fases, para que o ganho seja demonstrável e não apenas afirmado.',
  comoPreencher: [
    'Uma linha por período de medição (dia, semana ou mês), em ordem cronológica.',
    'Registre pelo menos 25 pontos e 3 meses de histórico ANTES do início do projeto. Sem isso não há linha de base defensável.',
    'Marque a fase do projeto em cada linha: Linha de base, Define, Measure, Analyze, Improve, Control.',
    'A métrica de contrapeso é obrigatória e deve ser registrada em todos os períodos.',
    'Anote na coluna Evento qualquer mudança que possa ter afetado o indicador: troca de fornecedor, novo equipamento, mudança de mix, sazonalidade.'
  ],
  erros: [
    'Linha de base curta demais: sem 25 pontos não dá para separar tendência de ruído.',
    'Não registrar a métrica de contrapeso: o projeto pode "melhorar" empurrando o problema para outro lugar.',
    'Não registrar eventos externos: o ganho pode ser atribuído ao projeto quando veio de outra coisa.',
    'Trocar a definição da métrica no meio do projeto.'
  ],
  contexto: [['Título do projeto', '', 'obrigatório'], ['Métrica primária', '', 'obrigatório'],
             ['Unidade', '', 'obrigatório'], ['Linha de base', '', 'obrigatório'],
             ['Meta', '', 'obrigatório'], ['Fundamento da meta', '', 'histórico / benchmark / capacidade teórica'],
             ['Métrica de contrapeso', '', 'obrigatório'], ['Patrocinador', '', 'obrigatório']],
  colunas: [
    { nome: 'Período', tipo: 'texto', obrigatorio: true, desc: 'Data ou identificação do período (2026-03, semana 12...).', largura: 14 },
    { nome: 'Fase', tipo: 'texto', obrigatorio: true, desc: 'Linha de base / Define / Measure / Analyze / Improve / Control.', largura: 14 },
    { nome: 'Métrica primária', tipo: 'número', obrigatorio: true, desc: 'Valor da métrica principal no período.', largura: 16 },
    { nome: 'Secundária 1', tipo: 'número', desc: 'Outra métrica acompanhada.', largura: 14 },
    { nome: 'Secundária 2', tipo: 'número', desc: 'Outra métrica acompanhada.', largura: 14 },
    { nome: 'Contrapeso', tipo: 'número', obrigatorio: true, desc: 'A métrica que não pode piorar.', largura: 14 },
    { nome: 'Volume', tipo: 'número', desc: 'Produção do período. Normaliza a comparação.', largura: 12 },
    { nome: 'Evento', tipo: 'texto', desc: 'Mudanças externas que possam explicar variação: fornecedor, equipamento, mix, sazonalidade.', largura: 34 }
  ],
  exemplos: [
    ['2026-01', 'Linha de base', 6.8, 2.1, 88, 42, 12400, ''],
    ['2026-02', 'Linha de base', 7.1, 2.3, 87, 41, 11900, 'EXEMPLO troca de lote de MP']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '15-analise-de-causa-raiz.xlsx',
  skill: 'rca-facilitator',
  titulo: 'Análise de Causa Raiz — É / Não é e hipóteses',
  comoPedir: 'Conduza a análise de causa raiz destes dados',
  objetivo: 'Definir o problema com precisão pela técnica É/Não É e registrar as hipóteses de causa com a evidência que as confirma ou refuta. Uma hipótese não é causa até ser testada.',
  comoPreencher: [
    'Comece pela aba Dados, tipo "É/Não é": para cada dimensão (o quê, onde, quando, quanto, quem), registre onde o problema ocorre E onde poderia ocorrer mas não ocorre.',
    'A coluna Diferença é onde está o valor: se ocorre na cavidade 3 e não na 1, a causa está no que difere entre elas.',
    'Depois registre as hipóteses, uma por linha, com a categoria 6M e o dado que a confirmaria ou refutaria.',
    'Marque o status de cada hipótese: Não testada, Confirmada ou Refutada. Registrar o que foi refutado evita que a hipótese volte à mesa em seis meses.',
    'Separe as causas nos três ramos: ocorrência, detecção (por que escapou) e sistêmica (por que o sistema permitiu).'
  ],
  erros: [
    'Parar em "erro humano" ou "falta de treinamento": são pontos de parada preguiçosos. Pergunte por que o sistema permitiu o erro.',
    'Tratar o diagrama de Ishikawa como conclusão. Ele é uma lista de suspeitos, não um veredito.',
    'Não preencher a coluna Não É: metade da informação diagnóstica está nela.',
    'Pular para a solução antes de confirmar a causa.'
  ],
  contexto: [['Problema (o quê, onde, quando, quanto)', '', 'obrigatório'],
             ['É problema novo ou sempre existiu?', '', 'obrigatório'],
             ['Se novo: o que mudou?', '', 'resolve boa parte dos casos sozinho'],
             ['Data da primeira ocorrência', '', '']],
  colunas: [
    { nome: 'Tipo', tipo: 'texto', obrigatorio: true, desc: 'É/Não é  ou  Hipótese.', largura: 12 },
    { nome: 'Dimensão / Categoria', tipo: 'texto', obrigatorio: true, desc: 'Para É/Não é: O quê, Onde, Quando, Quanto, Quem. Para hipótese: Método, Máquina, Material, Mão de obra, Medição, Meio ambiente.', largura: 22 },
    { nome: 'É / Hipótese', tipo: 'texto', obrigatorio: true, desc: 'Onde o problema ocorre, ou o enunciado da hipótese.', largura: 34 },
    { nome: 'Não é', tipo: 'texto', desc: 'Onde poderia ocorrer e não ocorre. Só para linhas do tipo É/Não é.', largura: 34 },
    { nome: 'Diferença / Evidência', tipo: 'texto', desc: 'O que difere entre o É e o Não é — ou o dado que sustenta a hipótese.', largura: 34 },
    { nome: 'Ramo', tipo: 'texto', desc: 'Ocorrência / Detecção / Sistêmica.', largura: 14 },
    { nome: 'Status', tipo: 'texto', desc: 'Não testada / Confirmada / Refutada.', largura: 14 },
    { nome: 'Como testar', tipo: 'texto', desc: 'Qual dado ou teste específico confirma ou refuta, e em quanto tempo.', largura: 34 }
  ],
  exemplos: [
    ['É/Não é', 'Onde', 'EXEMPLO cavidades 3 e 4', 'cavidades 1 e 2', 'refrigeração do lado direito do molde', '', '', ''],
    ['Hipótese', 'Máquina', 'EXEMPLO canal de refrigeração obstruído nas cav 3-4', '', 'assimetria por cavidade', 'Ocorrência', 'Não testada', 'medir temperatura de cada cavidade em 1 turno']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '16-doe-planejamento-experimentos.xlsx',
  skill: 'doe-planner',
  titulo: 'DOE — Matriz de Experimentos',
  comoPedir: 'Planeje o experimento e depois analise os resultados desta matriz',
  objetivo: 'Registrar a matriz de corridas e os resultados. A vantagem do DOE sobre testar um fator por vez é estimar interações — e interação costuma ser onde está o conhecimento do processo.',
  comoPreencher: [
    'Uma linha por CORRIDA experimental.',
    'A coluna Ordem de execução deve ser ALEATÓRIA e diferente da ordem padrão. Aleatorização protege contra fatores não controlados que variam no tempo (temperatura ambiente, desgaste, aquecimento).',
    'Registre os níveis REAIS atingidos, não os planejados. Se você programou 180 °C e o forno estabilizou em 176, registre 176.',
    'Inclua pontos centrais (3 a 5 corridas na média dos níveis) para detectar curvatura.',
    'Use a coluna Bloco para o que varia e você conhece: dia, lote de matéria-prima, operador.'
  ],
  erros: [
    'Executar na ordem padrão por conveniência: o efeito fica confundido com deriva temporal.',
    'Níveis muito próximos: se o efeito for menor que o ruído da medição, o experimento não detecta nada.',
    'Não incluir pontos centrais: curvatura passa despercebida e o ótimo previsto sai errado.',
    'Pular a corrida de confirmação no ponto ótimo previsto.'
  ],
  contexto: [['Resposta (Y) e unidade', '', 'obrigatório'],
             ['Variabilidade conhecida de Y (sigma)', '', 'necessária para calcular poder'],
             ['Tipo de desenho', '', 'fatorial completo / fracionado / superfície de resposta'],
             ['Resolução do desenho', '', 'obrigatório se fracionado'],
             ['Fator A — nome e níveis', '', 'obrigatório'], ['Fator B — nome e níveis', '', ''],
             ['Fator C — nome e níveis', '', ''], ['Fator D — nome e níveis', '', ''],
             ['Fatores mantidos fixos', '', 'o resultado só vale nessas condições']],
  colunas: [
    { nome: 'Corrida', tipo: 'inteiro', obrigatorio: true, desc: 'Número padrão da corrida na matriz.', largura: 10 },
    { nome: 'Ordem execução', tipo: 'inteiro', obrigatorio: true, desc: 'Ordem ALEATÓRIA em que a corrida foi de fato executada.', largura: 14 },
    { nome: 'Bloco', tipo: 'texto', desc: 'Dia, lote ou operador — variação conhecida que se quer remover do erro.', largura: 12 },
    { nome: 'Fator A', tipo: 'número/texto', obrigatorio: true, desc: 'Nível real atingido, não o planejado.', largura: 12 },
    { nome: 'Fator B', tipo: 'número/texto', desc: 'Nível real atingido.', largura: 12 },
    { nome: 'Fator C', tipo: 'número/texto', desc: 'Nível real atingido.', largura: 12 },
    { nome: 'Fator D', tipo: 'número/texto', desc: 'Nível real atingido.', largura: 12 },
    { nome: 'Ponto central', tipo: 'texto', desc: 'Marque "sim" nas corridas de ponto central.', largura: 12 },
    { nome: 'Resposta Y', tipo: 'número', obrigatorio: true, desc: 'Resultado medido.', largura: 12 },
    { nome: 'Resposta Y2', tipo: 'número', desc: 'Segunda resposta, se houver mais de uma.', largura: 12 },
    C.obs
  ],
  exemplos: [
    [1, 7, 'Dia 1', 180, 12, 'baixo', '', 'não', 24.1, '', ''],
    [2, 3, 'Dia 1', 200, 12, 'baixo', '', 'não', 27.8, '', 'EXEMPLO']
  ],
  estratificacao: false
});

// ---------- CONSULTORIA E APOIO ------------------------------------------
TEMPLATES.push({
  file: '17-hipoteses-selecao-de-teste.xlsx',
  skill: 'hypothesis-test-advisor',
  titulo: 'Seleção de Teste de Hipótese',
  comoPedir: 'Escolha o teste estatístico adequado para estes dados e interprete o resultado',
  objetivo: 'Levar os dados no formato que permite escolher o teste correto — o que depende da pergunta de negócio, do tipo de resposta, do número de grupos e de as amostras serem ou não pareadas.',
  comoPreencher: [
    'Formato longo: uma linha por observação, com a coluna Grupo identificando a amostra.',
    'Se a resposta for de atributo (passa/não passa, conforme/não conforme), use as colunas Nº de eventos e Tamanho da amostra em vez de Valor.',
    'Preencha ID do par quando as observações forem pareadas.',
    'Informe na aba Contexto a pergunta de negócio e a diferença mínima praticamente relevante. Sem isso o p-valor não é interpretável.'
  ],
  erros: [
    'Não declarar se os dados são pareados: muda o teste e o poder.',
    'Escolher a métrica depois de olhar os dados.',
    'Rodar vários testes até um dar p < 0,05 sem informar quantos foram feitos.',
    'Tratar significância estatística como relevância prática.'
  ],
  contexto: [['Pergunta de negócio', '', 'obrigatório'],
             ['Tipo da resposta', '', 'contínua / proporção / contagem'],
             ['Amostras', '', 'independentes / pareadas'],
             ['Diferença mínima praticamente relevante', '', 'obrigatório'],
             ['Quantos testes você já rodou nestes dados?', '', 'importa para correção de múltiplas comparações']],
  colunas: [
    { nome: 'Nº', tipo: 'inteiro', desc: 'Sequencial.', largura: 8 },
    { nome: 'Grupo', tipo: 'texto', obrigatorio: true, desc: 'Identificação da amostra.', largura: 18 },
    { nome: 'Valor', tipo: 'número', desc: 'Para resposta contínua.', largura: 14 },
    { nome: 'Nº eventos', tipo: 'inteiro', desc: 'Para atributo: quantos defeituosos/sucessos.', largura: 12 },
    { nome: 'Tam. amostra', tipo: 'inteiro', desc: 'Para atributo: quantos foram inspecionados.', largura: 14 },
    { nome: 'ID do par', tipo: 'texto', desc: 'Só para dados pareados.', largura: 12 },
    C.data, C.obs
  ],
  exemplos: [
    ['EXEMPLO 1', 'Fornecedor A', 24.13, '', '', '', '2026-03-02', ''],
    ['EXEMPLO 2', 'Fornecedor B', 25.90, '', '', '', '2026-03-02', '']
  ]
});

TEMPLATES.push({
  file: '18-benchmarking.xlsx',
  skill: 'benchmarking-study',
  titulo: 'Estudo de Benchmarking',
  comoPedir: 'Normalize estes indicadores e faça a análise de gap',
  objetivo: 'Comparar indicadores entre organizações com a normalização que a comparação exige. O erro que define o fracasso é copiar o resultado sem entender o habilitador.',
  comoPreencher: [
    'Uma linha por INDICADOR e por parceiro. A primeira linha de cada indicador deve ser a sua organização.',
    'Preencha a DEFINIÇÃO DE CÁLCULO de cada parceiro. Empresas diferentes calculam OEE, custo de manutenção e lead time de formas diferentes — sem isso a comparação é entre coisas distintas com o mesmo nome.',
    'Marque a origem do dado. Número de apresentação institucional é declarado, não verificado.',
    'Registre os fatores de contexto: escala, mix, verticalização, idade do parque, região. São eles que permitem normalizar.',
    'Nunca identifique o parceiro pelo nome real se houver acordo de confidencialidade. Use "Parceiro A".'
  ],
  erros: [
    'Comparar indicadores com definições diferentes: pode inverter completamente a conclusão.',
    'Apresentar o gap bruto como meta: ele inclui a parcela que vem de contexto, que não é acionável.',
    'Tratar dado de material de marketing como verificado.',
    'Solicitar preço, custo detalhado ou dado de cliente de concorrente — além de antiético, pode configurar risco antitruste.'
  ],
  contexto: [['Objeto do estudo', '', 'obrigatório'],
             ['Tipo de benchmarking', '', 'interno / competitivo / funcional / genérico'],
             ['Decisão que o estudo apoia', '', 'obrigatório'],
             ['Período de referência', '', 'obrigatório']],
  colunas: [
    { nome: 'Indicador', tipo: 'texto', obrigatorio: true, desc: 'Nome do indicador comparado.', largura: 24 },
    { nome: 'Parceiro', tipo: 'texto', obrigatorio: true, desc: '"Nossa organização" ou "Parceiro A". Nunca o nome real sob confidencialidade.', largura: 18 },
    { nome: 'Valor', tipo: 'número', obrigatorio: true, desc: 'Valor do indicador.', largura: 12 },
    { nome: 'Unidade', tipo: 'texto', obrigatorio: true, desc: 'Unidade de medida.', largura: 12 },
    { nome: 'Definição de cálculo', tipo: 'texto', obrigatorio: true, desc: 'O que entra no numerador e no denominador, qual período, o que é excluído. Item mais importante da planilha.', largura: 46 },
    { nome: 'Origem do dado', tipo: 'texto', obrigatorio: true, desc: 'Medido / Fornecido com metodologia / Declarado em visita / Material institucional / Relatório setorial.', largura: 24 },
    { nome: 'Escala (volume/ano)', tipo: 'número', desc: 'Fator de contexto para normalização.', largura: 16 },
    { nome: 'Verticalização', tipo: 'texto', desc: 'O que é feito internamente vs. terceirizado.', largura: 20 },
    { nome: 'Idade do parque', tipo: 'texto', desc: 'Fator de contexto.', largura: 14 },
    { nome: 'Outros fatores', tipo: 'texto', desc: 'Mix, região, legislação, regime de trabalho.', largura: 30 }
  ],
  exemplos: [
    ['EXEMPLO OEE', 'Nossa organização', 62, '%', 'paradas planejadas fora do tempo de carga; TC teórico de projeto', 'Medido', 120000, 'usinagem interna', '12 anos', ''],
    ['EXEMPLO OEE', 'Parceiro A', 85, '%', 'a confirmar', 'Declarado em visita', 400000, 'a confirmar', '4 anos', '']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '19-treinamento-avaliacao.xlsx',
  skill: 'training-designer',
  titulo: 'Treinamento — Planejamento e Avaliação',
  comoPedir: 'Analise a eficácia deste treinamento nos quatro níveis de Kirkpatrick',
  objetivo: 'Registrar objetivos, participantes e avaliação nos quatro níveis — em especial os níveis 3 (comportamento) e 4 (resultado), que quase ninguém mede e que são os que dizem se o treinamento serviu para alguma coisa.',
  comoPreencher: [
    'Uma linha por participante e por item avaliado.',
    'No nível 2, registre avaliação PRÁTICA (a pessoa executou a tarefa) e não prova teórica.',
    'No nível 3, registre o comportamento observável específico e quem observou, em 30/60/90 dias.',
    'Registre obrigatoriamente as BARREIRAS: o que impediu a aplicação mesmo com aprendizagem bem-sucedida. É o que mais explica treinamento que "não funcionou".',
    'Anonimize os participantes por código.'
  ],
  erros: [
    'Medir só reação e aprendizagem: são os níveis que não predizem mudança no trabalho.',
    'Usar prova teórica como evidência de competência.',
    'Não registrar barreiras organizacionais: o treinamento leva a culpa por um problema de sistema.',
    'Registrar nomes de participantes junto com notas — dado pessoal sensível.'
  ],
  contexto: [['Treinamento', '', 'obrigatório'], ['Público-alvo', '', 'obrigatório'],
             ['Carga horária', '', 'obrigatório'], ['Data', '', 'obrigatório'],
             ['Problema real onde será aplicado', '', 'obrigatório — sem isso vira conhecimento inerte'],
             ['Indicador de negócio afetado', '', 'para o nível 4']],
  colunas: [
    { nome: 'Participante', tipo: 'texto', obrigatorio: true, desc: 'Código do participante, nunca o nome.', largura: 14 },
    { nome: 'Nível', tipo: 'inteiro', obrigatorio: true, desc: '1 Reação / 2 Aprendizagem / 3 Comportamento / 4 Resultado.', largura: 10 },
    { nome: 'Item avaliado', tipo: 'texto', obrigatorio: true, desc: 'Objetivo de aprendizagem ou comportamento observável.', largura: 34 },
    { nome: 'Resultado', tipo: 'número', desc: 'Nota, percentual ou valor medido.', largura: 12 },
    { nome: 'Evidência', tipo: 'texto', desc: 'Como foi verificado. Para nível 2, a tarefa executada. Para nível 3, quem observou e quando.', largura: 34 },
    { nome: 'Prazo da medição', tipo: 'texto', desc: 'Imediato / 30 dias / 60 dias / 90 dias.', largura: 14 },
    { nome: 'Barreira à aplicação', tipo: 'texto', desc: 'O que impediu aplicar mesmo tendo aprendido. Vai para o patrocinador.', largura: 40 }
  ],
  exemplos: [
    ['P-01', 2, 'EXEMPLO Escolher a carta de controle adequada', 80, 'resolveu 4 de 5 casos', 'Imediato', ''],
    ['P-01', 3, 'EXEMPLO Usa carta de controle na rotina', 0, 'observação do supervisor', '30 dias', 'sem acesso ao software']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '20-relatorio-a3.xlsx',
  skill: 'a3-report',
  titulo: 'A3 — Dados de apoio',
  comoPedir: 'Escreva o A3 com base nestes dados e critique a coerência entre as seções',
  objetivo: 'Reunir os dados que sustentam cada seção do A3, garantindo que a análise tenha evidência e que cada contramedida rastreie até uma causa validada.',
  comoPreencher: [
    'Uma linha por item, classificado pela seção do A3 a que pertence.',
    'Para cada causa, preencha a coluna Evidência. Causa sem evidência é suspeita, não conclusão.',
    'Para cada contramedida, preencha a coluna Causa relacionada. Contramedida órfã geralmente é a ideia preferida de alguém, inserida sem passar pela análise.',
    'Classifique a robustez de cada contramedida: Eliminar, Prevenir (Poka-Yoke), Detectar e parar, Inspecionar, Procedimento, Treinar.',
    'Preencha os três ramos da causa: ocorrência, detecção e sistêmica.'
  ],
  erros: [
    'Contramedida sem causa correspondente, ou causa sem contramedida.',
    'Análise que termina em "erro humano".',
    'Todas as contramedidas no nível "Treinar" — isso é reconhecer que o processo continua dependendo de alguém não errar.',
    'Situação atual com adjetivo em vez de dado ("o processo é ineficiente").'
  ],
  contexto: [['Título (o PROBLEMA, não o projeto)', '', 'obrigatório'], ['Dono', '', 'obrigatório'],
             ['Área', '', 'obrigatório'],
             ['Objetivo (verbo + métrica + de X para Y + até quando)', '', 'obrigatório'],
             ['Métrica de contrapeso', '', 'obrigatório']],
  colunas: [
    { nome: 'Seção', tipo: 'texto', obrigatorio: true, desc: 'Situação atual / Causa / Contramedida / Ação / Acompanhamento / Yokoten.', largura: 18 },
    { nome: 'Item', tipo: 'texto', obrigatorio: true, desc: 'Descrição do dado, causa, contramedida ou ação.', largura: 40 },
    { nome: 'Valor', tipo: 'número', desc: 'Dado quantitativo, quando houver.', largura: 12 },
    { nome: 'Unidade', tipo: 'texto', desc: 'Unidade do valor.', largura: 12 },
    { nome: 'Evidência', tipo: 'texto', desc: 'Para causas: o dado ou teste que a sustenta.', largura: 36 },
    { nome: 'Ramo', tipo: 'texto', desc: 'Para causas: Ocorrência / Detecção / Sistêmica.', largura: 14 },
    { nome: 'Causa relacionada', tipo: 'texto', desc: 'Para contramedidas: qual causa ela ataca.', largura: 26 },
    { nome: 'Robustez', tipo: 'texto', desc: 'Eliminar / Prevenir / Detectar e parar / Inspecionar / Procedimento / Treinar.', largura: 18 },
    { nome: 'Dono', tipo: 'texto', desc: 'Nome da pessoa.', largura: 14 },
    { nome: 'Prazo', tipo: 'data', desc: 'Data acordada.', largura: 12 }
  ],
  exemplos: [
    ['Situação atual', 'EXEMPLO Refugo médio da linha 3', 6.8, '%', 'relatório de produção jan-mar', '', '', '', '', ''],
    ['Causa', 'EXEMPLO Refrigeração obstruída nas cav 3-4', '', '', 'teste t: p=0,003; cav 3-4 vs 1-2', 'Ocorrência', '', '', '', '']
  ],
  estratificacao: false
});

TEMPLATES.push({
  file: '21-plano-de-coleta-de-dados.xlsx',
  skill: 'dmaic-navigator',
  titulo: 'Plano de Coleta de Dados (genérico)',
  comoPedir: 'Revise este plano de coleta e aponte o que pode dar errado',
  objetivo: 'Planejar a coleta antes de começar. A definição operacional e a lista de estratificação são os dois itens que, quando falham, custam uma rodada inteira de coleta.',
  comoPreencher: [
    'Uma linha por item a ser medido.',
    'A DEFINIÇÃO OPERACIONAL é o campo crítico: escreva de forma que duas pessoas medindo a mesma coisa cheguem ao mesmo número. Inclua o que conta como início, como fim, como defeito e o que fazer nos casos de fronteira.',
    'Teste a definição antes de começar: peça a duas pessoas que meçam 10 itens independentemente e compare.',
    'Liste na coluna Estratificação tudo que deve ser registrado junto. Registrar depois é impossível.',
    'Calcule o tamanho de amostra antes, não depois.'
  ],
  erros: [
    'Definição operacional vaga: os dados chegam inconsistentes e não há como corrigir depois.',
    'Esquecer uma variável de estratificação — custa uma nova rodada completa de coleta.',
    'Formulário longo demais: não será preenchido corretamente. Máximo 15 segundos por registro.',
    'Não verificar a coleta nos primeiros dias. Descobrir no dia 30 que um campo ficou vazio é evitável.'
  ],
  contexto: [['Projeto', '', 'obrigatório'], ['Fase', '', 'Measure / Analyze / Improve / Control'],
             ['Período de coleta', '', 'obrigatório'], ['Responsável', '', 'obrigatório']],
  colunas: [
    { nome: 'O quê', tipo: 'texto', obrigatorio: true, desc: 'O que será medido.', largura: 24 },
    { nome: 'Definição operacional', tipo: 'texto', obrigatorio: true, desc: 'Início, fim, o que conta como defeito, casos de fronteira. Campo mais importante.', largura: 50 },
    { nome: 'Tipo de dado', tipo: 'texto', obrigatorio: true, desc: 'Contínuo / discreto / atributo.', largura: 14 },
    { nome: 'Unidade', tipo: 'texto', obrigatorio: true, desc: 'Unidade de medida.', largura: 12 },
    { nome: 'Como medir', tipo: 'texto', obrigatorio: true, desc: 'Instrumento e método.', largura: 26 },
    { nome: 'Quem', tipo: 'texto', obrigatorio: true, desc: 'Responsável pela coleta.', largura: 14 },
    { nome: 'Frequência', tipo: 'texto', obrigatorio: true, desc: 'De quanto em quanto tempo.', largura: 14 },
    { nome: 'Tam. amostra', tipo: 'texto', obrigatorio: true, desc: 'Quantos por vez, e o cálculo que sustenta esse número.', largura: 16 },
    { nome: 'Estratificação', tipo: 'texto', obrigatorio: true, desc: 'Tudo que deve ser registrado junto: turno, operador, máquina, lote, fornecedor, hora.', largura: 40 },
    { nome: 'Onde registrar', tipo: 'texto', desc: 'Formulário, sistema ou planilha.', largura: 20 }
  ],
  exemplos: [
    ['EXEMPLO Diâmetro externo', 'medido a 10 mm da face frontal, com a peça a 20 °C, após 2 h de resfriamento', 'Contínuo', 'mm', 'micrômetro 0,001 mm', 'OP do posto', '5 peças/hora', '125 (n para IC ±0,01)', 'turno, operador, máquina, cavidade, lote MP', 'formulário FQ-12']
  ],
  estratificacao: false
});

// ============================================================== execução
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const nomes = new Set();
let total = 0;
console.log('Gerando templates Excel em templates/excel/\n');
for (const t of TEMPLATES) {
  if (nomes.has(t.file)) throw new Error('Nome de arquivo duplicado: ' + t.file);
  nomes.add(t.file);
  const r = gerar(t);
  total += r.bytes;
  console.log('  ' + r.file.padEnd(42) + String(r.bytes).padStart(7) + ' bytes   [' + t.skill + ']');
}
console.log('\n' + TEMPLATES.length + ' templates, ' + Math.round(total / 1024) + ' KB no total.');
