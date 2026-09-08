'use strict';
/**
 * Insere a seção "## Painel executivo" em cada skill (após "## Template de
 * entrada") e em cada agente (logo no início, após a abertura), apontando
 * para recursos/padrao-de-saida-executiva.md e descrevendo a composição
 * do painel específica daquela ferramenta.
 *
 * Idempotente: se a seção já existir, o arquivo é pulado.
 *
 *   node tools/aplicar-padrao-saida.js
 *
 * Depois de rodar, sempre:
 *   npm run build
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');

const PAINEL = {
  'descriptive-stats': {
    layout: '2×2',
    paineis: [
      'Histograma com curva de densidade sobreposta',
      'Boxplot (ou dotplot se n < 20)',
      'Gráfico de tendência na ordem de coleta',
      'Caixa com resumo dos 5 números, CV e assimetria'
    ]
  },
  'graphical-analysis': {
    layout: 'conforme o gráfico pedido',
    paineis: [
      'O(s) gráfico(s) solicitado(s) pelo usuário, sempre no estilo executivo — nunca solto, sem título afirmativo e sem a caixa de proveniência'
    ]
  },
  'normality-test': {
    layout: '1×2',
    paineis: [
      'Histograma com curva normal sobreposta',
      'Gráfico de probabilidade normal, com caixa de estatísticas (Anderson-Darling, p-valor)'
    ]
  },
  'parametric-tests': {
    layout: '1×2 (ou 1×3 se pareado)',
    paineis: [
      'Boxplot ou dotplot comparativo entre os grupos',
      'Intervalo de confiança da diferença (forest plot simples)',
      'Se pareado: gráfico das diferenças por par'
    ]
  },
  'anova': {
    layout: '2×2',
    paineis: [
      'Boxplot por grupo/nível',
      'Gráfico de interação, se houver 2 fatores',
      'Resíduos vs. valores ajustados',
      'Probabilidade normal dos resíduos'
    ]
  },
  'simple-regression': {
    layout: '2×2',
    paineis: [
      'Dispersão com a reta ajustada e a faixa de predição',
      'Resíduos vs. valores ajustados',
      'Probabilidade normal dos resíduos',
      'Resíduos vs. ordem de coleta'
    ]
  },
  'spc-analyzer': {
    layout: '1 painel grande + 1 pequeno',
    paineis: [
      'Carta de controle (individuais/X̄ e amplitude, empilhadas)',
      'Histograma lateral da distribuição, com os limites de controle marcados'
    ]
  },
  'capability-study': {
    layout: '2×2',
    paineis: [
      'Histograma com LIE/LSE/alvo e curva ajustada',
      'Gráfico de probabilidade',
      'Carta de controle (verificação de estabilidade)',
      'Caixa com Cp, Cpk, Pp, Ppk e PPM esperado'
    ]
  },
  'msa-gage-rr': {
    layout: '2×2',
    paineis: [
      'Componentes de variância (barras: repetibilidade, reprodutibilidade, peça-a-peça)',
      'Interação peça × operador',
      'Boxplot por operador',
      'Boxplot por peça'
    ]
  },
  'doe-planner': {
    layout: '2×2',
    paineis: [
      'Pareto de efeitos padronizados',
      'Gráfico de efeitos principais',
      'Gráfico de interação',
      'Resíduos vs. valores ajustados'
    ]
  },
  'vsm-builder': {
    layout: '1 faixa (linha do tempo)',
    paineis: [
      'Linha do tempo do fluxo: agregação de valor em verde, espera em cinza, com lead time total e %VA na caixa de estatísticas'
    ]
  },
  'standard-work': {
    layout: '1×2',
    paineis: [
      'Gráfico Yamazumi (barras empilhadas por operador, linha horizontal do takt)',
      'Tabela de capacidade de processo por elemento'
    ]
  },
  'oee-analyzer': {
    layout: '2×2',
    paineis: [
      'Cascata Disponibilidade × Performance × Qualidade até o OEE',
      'Pareto das Seis Grandes Perdas',
      'Tendência do OEE no período',
      'Caixa com os três índices e o OEE final'
    ]
  },
  'kaizen-event-designer': {
    layout: '1×2',
    paineis: [
      'Antes/depois por métrica (barras pareadas, com a meta marcada)',
      'Status do plano de 30 dias (itens concluídos vs. em aberto)'
    ]
  },
  'dmaic-navigator': {
    layout: '1 faixa (série temporal)',
    paineis: [
      'Série temporal da métrica primária, com as fases do projeto marcadas e a meta como linha de referência'
    ]
  },
  'rca-facilitator': {
    layout: 'tabela, sem painel numérico',
    paineis: [
      'Sem gráfico — apresente a matriz É/Não é e o quadro de hipóteses como tabelas formatadas, dentro da mesma estrutura de relatório (Base/Contexto/Análise/Resultados/Próximos Passos)'
    ]
  },
  'a3-report': {
    layout: 'duas colunas, imitando o A3',
    paineis: [
      'Estrutura visual de duas colunas (entender à esquerda, agir à direita), reproduzindo a proporção de espaço do A3 físico — não um gráfico estatístico'
    ]
  },
  'benchmarking-study': {
    layout: '1×2',
    paineis: [
      'Barras comparativas: nossa organização vs. cada parceiro',
      'Gap bruto vs. gap normalizado, lado a lado'
    ]
  },
  'training-designer': {
    layout: '1×2',
    paineis: [
      'Kirkpatrick por nível (barras: reação, aprendizagem, comportamento, resultado)',
      'Distribuição do tempo do treinamento (exposição/prática/discussão) vs. a meta de 30/50/20'
    ]
  },
  'hypothesis-test-advisor': {
    layout: 'herda do teste escolhido',
    paineis: [
      'Reaproveite a composição de painel da ferramenta correspondente ao teste selecionado (parametric-tests, anova etc.)'
    ]
  }
};

function inserirEmSkills() {
  let inseridos = 0, pulados = 0, semMarcador = 0;
  for (const [skill, spec] of Object.entries(PAINEL)) {
    const p = path.join(RAIZ, 'skills', skill, 'SKILL.md');
    if (!fs.existsSync(p)) { console.log('  AUSENTE: ' + skill); continue; }
    let t = fs.readFileSync(p, 'utf8');
    if (t.includes('## Painel executivo')) { pulados++; continue; }

    const linhas = [
      '## Painel executivo',
      '',
      'Ao apresentar o resultado desta ferramenta, siga o **Padrão de Saída Executiva** ' +
        '(`recursos/padrao-de-saida-executiva.md`): painel único em Python, estilo profissional, ' +
        'com o relatório estruturado — Base, Contexto, Análise, Resultados, Próximos Passos — na mesma resposta. ' +
        'Gere tudo numa única execução; não construa o painel gráfico a gráfico.',
      '',
      '**Composição do painel** — layout ' + spec.layout + ':',
      ''
    ];
    for (const item of spec.paineis) linhas.push('- ' + item);
    linhas.push('');
    linhas.push('Só gere arquivo de exportação (planilha, PDF ou imagem) depois que o usuário aprovar explicitamente — pergunte ao final, na seção Próximos Passos.');
    linhas.push('');
    const bloco = linhas.join('\n');

    const marcador = '## Template de entrada';
    const iMarcador = t.indexOf(marcador);
    if (iMarcador < 0) { semMarcador++; console.log('  SEM MARCADOR: ' + skill); continue; }
    const iProxima = t.indexOf('\n## ', iMarcador + marcador.length);
    const pontoInsercao = iProxima < 0 ? t.length : iProxima + 1;
    t = t.slice(0, pontoInsercao) + bloco + '\n' + t.slice(pontoInsercao);

    fs.writeFileSync(p, t);
    inseridos++;
  }
  console.log('Skills: ' + inseridos + ' inseridos, ' + pulados + ' já tinham a seção, ' + semMarcador + ' sem marcador.');
}

function inserirEmAgentes() {
  const AG_TEXTO = 'Quando sua análise produzir dado quantitativo, apresente-o seguindo o ' +
    '**Padrão de Saída Executiva** (`recursos/padrao-de-saida-executiva.md`): painel único em ' +
    'Python, estilo profissional, com o relatório estruturado (Base, Contexto, Análise, Resultados, ' +
    'Próximos Passos) na mesma resposta. Exportar para planilha, PDF ou imagem só depois que o ' +
    'usuário aprovar o que está no chat.';

  let inseridos = 0, pulados = 0;
  const dir = path.join(RAIZ, 'agents');
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const p = path.join(dir, f);
    let t = fs.readFileSync(p, 'utf8');
    if (t.includes('Padrão de Saída Executiva')) { pulados++; continue; }

    const fmMatch = t.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
    const inicioCorpo = fmMatch ? fmMatch[0].length : 0;
    const proximoTitulo = t.indexOf('\n## ', inicioCorpo);
    const pontoInsercao = proximoTitulo < 0 ? t.length : proximoTitulo + 1;

    const bloco = '## Painel executivo\n\n' + AG_TEXTO + '\n\n';
    t = t.slice(0, pontoInsercao) + bloco + t.slice(pontoInsercao);
    fs.writeFileSync(p, t);
    inseridos++;
  }
  console.log('Agentes: ' + inseridos + ' inseridos, ' + pulados + ' já tinham a seção.');
}

inserirEmSkills();
inserirEmAgentes();
