'use strict';
/**
 * Mantém a seção "## Painel interativo" sincronizada em cada skill (logo após
 * "## Template de entrada") e em cada agente, apontando para
 * recursos/padrao-de-saida-executiva.md e descrevendo a composição do painel
 * e a interatividade específica daquela ferramenta.
 *
 * Substitui a seção se ela já existir (inclusive a versão antiga
 * "## Painel executivo"), então rodar de novo é seguro e é como se atualiza
 * o padrão em todos os arquivos de uma vez.
 *
 *   node tools/aplicar-padrao-saida.js
 *
 * Depois de rodar, sempre:
 *   npm run build
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const TITULO = '## Painel interativo';
const TITULOS_ANTIGOS = ['## Painel executivo', '## Painel interativo'];

const PAINEL = {
  'descriptive-stats': {
    paineis: ['Histograma', 'Boxplot', 'Série na ordem de coleta'],
    interativo: 'Seletor de estrato (turno, máquina, operador, lote) que refaz o painel; hover com o registro completo do ponto.'
  },
  'graphical-analysis': {
    paineis: ['O gráfico que o usuário pediu'],
    interativo: 'A interatividade do gráfico escolhido — no mínimo hover com valor e legenda clicável.'
  },
  'normality-test': {
    paineis: ['Histograma com curva normal sobreposta', 'Gráfico de probabilidade normal'],
    interativo: 'Hover com Anderson-Darling e p-valor; alternar entre dados brutos e transformados quando houver transformação.'
  },
  'parametric-tests': {
    paineis: ['Dotplot ou boxplot comparativo entre os grupos', 'Intervalo de confiança da diferença'],
    interativo: 'Legenda clicável por grupo; hover com o valor de cada ponto. Se pareado, hover mostra o par ligado.'
  },
  'anova': {
    paineis: ['Boxplot por nível', 'Gráfico de interação (se 2 fatores)', 'Resíduos vs. ajustados', 'Probabilidade normal dos resíduos'],
    interativo: 'Legenda clicável nos níveis; hover com resíduo e observação de origem.'
  },
  'simple-regression': {
    paineis: ['Dispersão com reta e faixa de predição', 'Resíduos vs. ajustados', 'Probabilidade normal dos resíduos', 'Resíduos vs. ordem'],
    interativo: 'Hover com (x, y, resíduo); pontos influentes (Cook > 4/n) destacados e clicáveis mostrando o efeito de removê-los.'
  },
  'spc-analyzer': {
    paineis: ['Carta de controle (individuais/X̄ e amplitude)', 'Histograma lateral da distribuição'],
    interativo: 'Ponto fora de controle em vermelho, e o hover diz **qual regra de Nelson foi violada** e o que investigar.'
  },
  'capability-study': {
    paineis: ['Histograma com LIE/LSE/alvo', 'Gráfico de probabilidade', 'Carta de controle (estabilidade)', 'Caixa com Cp, Cpk, Pp, Ppk, PPM'],
    interativo: 'Seletor de estrato; hover com a peça e o desvio em relação ao alvo.'
  },
  'msa-gage-rr': {
    paineis: ['Componentes de variância', 'Interação peça × operador', 'Boxplot por operador', 'Boxplot por peça'],
    interativo: 'Legenda clicável por operador; hover com as repetições daquela peça.'
  },
  'doe-planner': {
    paineis: ['Pareto de efeitos padronizados', 'Efeitos principais', 'Interação', 'Resíduos vs. ajustados'],
    interativo: 'Clicar num efeito no Pareto destaca-o nos demais painéis.'
  },
  'vsm-builder': {
    paineis: ['Linha do tempo do fluxo: agregação de valor em verde, espera em cinza'],
    interativo: 'Hover em cada etapa com TC, TR, disponibilidade, estoque e dias equivalentes.'
  },
  'standard-work': {
    paineis: ['Yamazumi por operador, com linha horizontal do takt'],
    interativo: 'Legenda clicável por tipo de trabalho (agrega valor / necessário não agregador / desperdício); hover com o elemento e seus tempos.'
  },
  'oee-analyzer': {
    paineis: ['Cascata Disponibilidade × Performance × Qualidade', 'Pareto das Seis Grandes Perdas', 'Tendência do OEE no período'],
    interativo: 'Clicar numa perda do Pareto abre o detalhe das paradas que a compõem.'
  },
  'kaizen-event-designer': {
    paineis: ['Antes/depois por métrica, com a meta marcada', 'Status do plano de 30 dias'],
    interativo: 'Hover com meta, linha de base e realizado; itens do plano clicáveis com dono e prazo.'
  },
  'dmaic-navigator': {
    paineis: ['Série temporal da métrica primária, com fases do projeto e meta'],
    interativo: 'Hover com o evento registrado naquele período; alternar entre métrica primária e contrapeso.'
  },
  'rca-facilitator': {
    paineis: ['Sem gráfico — matriz É/Não é e quadro de hipóteses como tabela'],
    interativo: 'Tabela com o status de cada hipótese (não testada / confirmada / refutada) e o dado que a decidiria.'
  },
  'a3-report': {
    paineis: ['Layout de duas colunas reproduzindo a proporção do A3 físico'],
    interativo: 'Seções colapsáveis; a coluna esquerda (entender) não pode ocupar menos espaço que a direita (agir).'
  },
  'benchmarking-study': {
    paineis: ['Barras comparativas: nossa organização vs. parceiros', 'Gap bruto vs. gap normalizado'],
    interativo: 'Alternar entre gap bruto e normalizado; hover com a definição de cálculo e a origem do dado de cada parceiro.'
  },
  'training-designer': {
    paineis: ['Kirkpatrick por nível', 'Distribuição do tempo vs. a meta de 30/50/20'],
    interativo: 'Hover com a evidência registrada em cada nível e as barreiras à aplicação.'
  },
  'hypothesis-test-advisor': {
    paineis: ['Herda a composição da ferramenta correspondente ao teste escolhido'],
    interativo: 'A mesma da ferramenta escolhida (parametric-tests, anova, etc.).'
  }
};

/** Remove a seção antiga, se existir, e devolve o texto sem ela. */
function removerSecao(texto) {
  for (const titulo of TITULOS_ANTIGOS) {
    const i = texto.indexOf(titulo);
    if (i < 0) continue;
    const fim = texto.indexOf('\n## ', i + titulo.length);
    texto = fim < 0 ? texto.slice(0, i) : texto.slice(0, i) + texto.slice(fim + 1);
  }
  return texto;
}

function blocoSkill(spec) {
  const linhas = [
    TITULO,
    '',
    'Entregue o resultado como **gráfico interativo no chat**, seguindo ' +
      '`recursos/padrao-de-saida-executiva.md`: HTML/SVG autocontido, sem CDN, renderizado na conversa. ' +
      '**Nunca imagem estática, nunca arquivo** — a menos que o usuário peça com essas palavras.',
    '',
    '**Composição:**',
    ''
  ];
  for (const p of spec.paineis) linhas.push('- ' + p);
  linhas.push('');
  linhas.push('**Interatividade:** ' + spec.interativo);
  linhas.push('');
  linhas.push('Resposta no formato rápido: veredito com o número na primeira linha, painel, e então ' +
    'Base · Contexto · Resultado · Atenção (se houver) · Próximo passo — uma a três linhas cada.');
  linhas.push('');
  return linhas.join('\n');
}

function inserirEmSkills() {
  let ok = 0, semMarcador = 0;
  for (const [skill, spec] of Object.entries(PAINEL)) {
    const p = path.join(RAIZ, 'skills', skill, 'SKILL.md');
    if (!fs.existsSync(p)) { console.log('  AUSENTE: ' + skill); continue; }

    let t = removerSecao(fs.readFileSync(p, 'utf8'));

    const marcador = '## Template de entrada';
    const iMarcador = t.indexOf(marcador);
    if (iMarcador < 0) { semMarcador++; console.log('  SEM MARCADOR: ' + skill); continue; }
    const iProxima = t.indexOf('\n## ', iMarcador + marcador.length);
    const ponto = iProxima < 0 ? t.length : iProxima + 1;

    t = t.slice(0, ponto) + blocoSkill(spec) + '\n' + t.slice(ponto);
    fs.writeFileSync(p, t);
    ok++;
  }
  console.log('Skills: ' + ok + ' atualizadas' + (semMarcador ? ', ' + semMarcador + ' sem marcador' : '') + '.');
}

function inserirEmAgentes() {
  const bloco = TITULO + '\n\n' +
    'Quando sua análise produzir dado quantitativo, entregue-o como **gráfico interativo no chat** ' +
    '(`recursos/padrao-de-saida-executiva.md`): HTML/SVG autocontido renderizado na conversa, com hover ' +
    'e legenda clicável. **Nunca imagem estática, nunca arquivo** — a menos que o usuário peça. ' +
    'Resposta rápida: veredito com o número primeiro, painel, depois Base · Contexto · Resultado · ' +
    'Atenção (se houver) · Próximo passo.\n\n';

  let ok = 0;
  const dir = path.join(RAIZ, 'agents');
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const p = path.join(dir, f);
    let t = removerSecao(fs.readFileSync(p, 'utf8'));

    const fm = t.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
    const inicio = fm ? fm[0].length : 0;
    const prox = t.indexOf('\n## ', inicio);
    const ponto = prox < 0 ? t.length : prox + 1;

    t = t.slice(0, ponto) + bloco + t.slice(ponto);
    fs.writeFileSync(p, t);
    ok++;
  }
  console.log('Agentes: ' + ok + ' atualizados.');
}

inserirEmSkills();
inserirEmAgentes();
