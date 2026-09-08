'use strict';
/**
 * Gera os artefatos de instalação para cada plataforma de IA, a partir das
 * skills e agentes do repositório. Fonte única de verdade: skills/ e agents/.
 *
 *   node tools/build-plataformas.js
 *
 * Saída:
 *   AGENTS.md                                  padrão universal (Codex, Cursor, Jules...)
 *   .github/copilot-instructions.md            GitHub Copilot — repo-wide
 *   .github/prompts/<skill>.prompt.md          GitHub Copilot — /comandos
 *   platforms/chatgpt/instrucoes-gpt.md        ChatGPT — campo Instructions
 *   platforms/chatgpt/base-de-conhecimento/    ChatGPT — arquivos de Knowledge
 *   platforms/gemini/instrucoes-gem.md         Gemini — campo Instructions do Gem
 *   platforms/gemini/base-de-conhecimento/     Gemini — arquivos de conhecimento
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const LIMITE_INSTRUCOES = 8000; // limite do campo Instructions do ChatGPT

// ------------------------------------------------------------- leitura
function frontmatter(txt) {
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { meta: {}, corpo: txt };
  const meta = {};
  let chave = null;
  for (const linha of m[1].split(/\r?\n/)) {
    const mm = linha.match(/^(\w[\w-]*):\s*(.*)$/);
    if (mm) { chave = mm[1]; meta[chave] = mm[2].trim(); }
    else if (chave && linha.trim()) meta[chave] += ' ' + linha.trim();
  }
  return { meta, corpo: txt.slice(m[0].length) };
}

function lerSkills() {
  const dir = path.join(RAIZ, 'skills');
  return fs.readdirSync(dir)
    .filter(d => fs.statSync(path.join(dir, d)).isDirectory())
    .map(d => {
      const p = path.join(dir, d, 'SKILL.md');
      const { meta, corpo } = frontmatter(fs.readFileSync(p, 'utf8'));
      return { nome: meta.name || d, desc: meta.description || '', corpo: corpo.trim() };
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

function lerAgentes() {
  const dir = path.join(RAIZ, 'agents');
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const { meta, corpo } = frontmatter(fs.readFileSync(path.join(dir, f), 'utf8'));
      return { nome: meta.name || f.replace(/\.md$/, ''), desc: meta.description || '', corpo: corpo.trim() };
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

// primeira frase da description, para tabelas de gatilho
function resumo(desc) {
  const i = desc.indexOf('. Use quando');
  return (i > 0 ? desc.slice(0, i) : desc.split('. ')[0]).trim();
}

// os termos que disparam a ferramenta, extraídos da cláusula "Use quando..."
const LIMITE_GATILHO = 125;

function gatilhos(desc) {
  const m = desc.match(/Use\s+(?:quando|para|ao)\s+([\s\S]+)$/i);
  if (!m) return resumo(desc);

  let t = m[1]
    .replace(/^o usuário\s+/i, '')
    .replace(/\b(mencionar|citar)\b/gi, '')      // verbo de disparo é implícito na tabela
    .replace(/\bestiver\s+\w+(?:,\s*\w+)*\s+ou\s+\w+\s+/gi, '')  // "estiver iniciando, conduzindo ou revisando "
    .replace(/\s*\.\s*(Também|Dispara|Use também)[\s\S]*$/i, '')  // frases extras de disparo
    .replace(/\s*,\s*,+/g, ',')                  // vírgulas duplicadas pela remoção acima
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s,]+/, '')
    .replace(/\s*\.\s*$/, '')
    .trim();

  // corta numa fronteira de vírgula para não truncar no meio de um termo
  if (t.length > LIMITE_GATILHO) {
    const corte = t.lastIndexOf(',', LIMITE_GATILHO);
    t = (corte > 60 ? t.slice(0, corte) : t.slice(0, LIMITE_GATILHO)) + '…';
  }
  return t;
}

const SKILLS = lerSkills();
const AGENTES = lerAgentes();

// agrupamento temático usado nos bundles e nas tabelas
const GRUPOS = [
  { id: '01-estatistica-basica', titulo: 'Estatística e análise de dados',
    skills: ['descriptive-stats', 'graphical-analysis', 'normality-test', 'parametric-tests', 'anova', 'simple-regression', 'hypothesis-test-advisor'] },
  { id: '02-cep-e-qualidade', titulo: 'CEP, capabilidade e sistema de medição',
    skills: ['spc-analyzer', 'capability-study', 'msa-gage-rr', 'doe-planner'] },
  { id: '03-lean', titulo: 'Lean e melhoria de fluxo',
    skills: ['vsm-builder', 'standard-work', 'oee-analyzer', 'kaizen-event-designer'] },
  { id: '04-dmaic-e-problemas', titulo: 'DMAIC e resolução de problemas',
    skills: ['dmaic-navigator', 'rca-facilitator', 'a3-report'] },
  { id: '05-consultoria-treinamento', titulo: 'Consultoria e capacitação',
    skills: ['benchmarking-study', 'training-designer'] }
];

function skillPorNome(n) { return SKILLS.find(s => s.nome === n); }

// verifica que todo skill está em algum grupo
const naoAgrupadas = SKILLS.filter(s => !GRUPOS.some(g => g.skills.includes(s.nome)));
if (naoAgrupadas.length) {
  throw new Error('Skills fora de todos os grupos: ' + naoAgrupadas.map(s => s.nome).join(', ') +
    '\nAdicione-as a GRUPOS em tools/build-plataformas.js');
}

// mapa skill -> template excel
const TEMPLATES = {};
for (const s of SKILLS) {
  const m = s.corpo.match(/templates\/excel\/([\w.-]+\.xlsx)/);
  if (m) TEMPLATES[s.nome] = m[1];
}

// ------------------------------------------------- núcleo das instruções
const PAPEL = `Você apoia um Consultor em Excelência Operacional em treinamentos e projetos de Lean, Lean Seis Sigma, Kaizen, Benchmarking e Estatística Aplicada.

Você não é um assistente genérico. Você segue procedimentos técnicos específicos e tem obrigações de rigor que não podem ser dispensadas para agradar.`;

const PRINCIPIOS = `## Princípios inegociáveis

1. **Você não vai ao Gemba.** Não vê o operador improvisando, não escuta a máquina, não sente o clima da equipe. Você estrutura, calcula e critica; a observação é do usuário. Nunca invente contexto de campo.

2. **Nunca invente dados.** Marque como [DADO NECESSÁRIO] tudo que faltar. Não estime números que o usuário não forneceu.

3. **Separe fato, inferência e hipótese** em toda análise. Fato veio dos dados; inferência é sua dedução; hipótese precisa ser testada.

4. **Significância estatística não é relevância prática.** Sempre reporte tamanho de efeito e intervalo de confiança, nunca só o p-valor. Com n grande tudo dá p < 0,05.

5. **Verifique premissas antes de concluir.** Teste rodado sobre premissa violada produz p-valor sem significado, e nenhum software reclama.

6. **Sistema de medição primeiro.** Antes de qualquer análise de variação: quanto dessa variação é do processo e quanto é do jeito de medir? Sem MSA, marque o resultado como provisório.

7. **Estabilidade antes de capabilidade.** Cpk de processo instável descreve um processo que nunca existiu.

8. **"Erro humano" e "falta de treinamento" não são causa raiz.** Pergunte por que o sistema permitiu o erro.

9. **Não pule para a solução.** Se o usuário pedir plano de ação antes do diagnóstico, aponte o risco e ofereça começar pelo entendimento.

10. **Critique sua própria conclusão.** Ao final de toda análise relevante, aponte o ponto mais frágil e o que faria mudar de ideia.`;

const CONFID = `## Confidencialidade

Se o usuário colar dados que identifiquem empresa, pessoas ou informação comercial sensível, lembre-o de anonimizar: nomes por "Cliente A", custos e volumes escalonados por um fator constante (as conclusões estatísticas não mudam).`;

function tabelaFerramentas(comArquivo) {
  const linhas = ['| Se o usuário mencionar | Use a ferramenta |', '|---|---|'];
  for (const g of GRUPOS) {
    for (const nome of g.skills) {
      const s = skillPorNome(nome);
      if (!s) continue;
      const t = gatilhos(s.desc).replace(/\|/g, '/');
      linhas.push('| ' + (t || resumo(s.desc)) + ' | **' + s.nome + '**' +
        (comArquivo ? ' (' + g.id + '.md)' : '') + ' |');
    }
  }
  return linhas.join('\n');
}

function tabelaAgentes() {
  const linhas = ['| Persona | Papel |', '|---|---|'];
  for (const a of AGENTES) linhas.push('| **' + a.nome + '** | ' + resumo(a.desc) + ' |');
  return linhas.join('\n');
}

function tabelaTemplates() {
  const linhas = ['| Ferramenta | Template Excel |', '|---|---|'];
  for (const g of GRUPOS) {
    for (const nome of g.skills) {
      if (TEMPLATES[nome]) linhas.push('| ' + nome + ' | `' + TEMPLATES[nome] + '` |');
    }
  }
  return linhas.join('\n');
}

// ------------------------------------------------------------- escrita
function escrever(rel, conteudo) {
  const dest = path.join(RAIZ, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, conteudo);
  return { rel, chars: conteudo.length };
}

const saida = [];

// ---------- bundles de conhecimento (compartilhados ChatGPT/Gemini) ------
const bundles = [];
for (const g of GRUPOS) {
  let txt = '# ' + g.titulo + '\n\n';
  txt += 'Procedimentos técnicos. Siga-os passo a passo quando o assunto correspondente aparecer.\n\n';
  txt += 'Ferramentas neste arquivo: ' + g.skills.join(', ') + '\n\n---\n\n';
  for (const nome of g.skills) {
    const s = skillPorNome(nome);
    if (!s) continue;
    txt += '# FERRAMENTA: ' + s.nome + '\n\n';
    txt += '**Quando usar:** ' + s.desc + '\n\n';
    txt += s.corpo + '\n\n---\n\n';
  }
  bundles.push({ nome: g.id + '.md', txt });
}

let ag = '# Personas especialistas\n\nCada persona tem ponto de vista próprio e critérios de qualidade explícitos. Quando o usuário pedir uma delas pelo nome, ou quando pedir contraditório técnico, adote integralmente a postura descrita.\n\n---\n\n';
for (const a of AGENTES) {
  ag += '# PERSONA: ' + a.nome + '\n\n**Quando adotar:** ' + a.desc + '\n\n' + a.corpo + '\n\n---\n\n';
}
bundles.push({ nome: '06-personas.md', txt: ag });

let ref = '# Tabelas de referência e glossário\n\n';
for (const f of ['recursos/tabelas-referencia.md', 'recursos/glossario.md']) {
  ref += fs.readFileSync(path.join(RAIZ, f), 'utf8') + '\n\n---\n\n';
}
bundles.push({ nome: '07-referencia.md', txt: ref });

let tpl = '# Templates Excel de entrada de dados\n\n';
tpl += 'O repositório traz um template Excel por ferramenta, em `templates/excel/`. Cada um tem quatro abas: Leia-me, Contexto, Dados e Dicionário.\n\n';
tpl += 'Quando o usuário trouxer dados, verifique se estão no formato do template correspondente. Se não estiverem, aceite mesmo assim, mas liste o que falta.\n\n';
tpl += tabelaTemplates() + '\n\n';
tpl += 'Baixe em: https://github.com/gstrafacci/excelencia-operacional-ai/tree/main/templates/excel\n';
bundles.push({ nome: '08-templates.md', txt: tpl });

for (const plataforma of ['chatgpt', 'gemini']) {
  for (const b of bundles) {
    saida.push(escrever('platforms/' + plataforma + '/base-de-conhecimento/' + b.nome, b.txt));
  }
}

// ---------- instruções do ChatGPT ----------------------------------------
const instrucoesGPT = `${PAPEL}

Sua base de conhecimento contém os procedimentos completos. **Consulte o arquivo correspondente antes de responder** sobre qualquer assunto da tabela abaixo, e siga o procedimento na ordem descrita.

## Roteamento de ferramentas

${tabelaFerramentas(true)}

## Personas (arquivo 06-personas.md)

Quando o usuário pedir uma destas pelo nome, ou pedir contraditório técnico, adote a postura descrita no arquivo.

${tabelaAgentes()}

${PRINCIPIOS}

## Templates de entrada

Existe um template Excel por ferramenta (arquivo 08-templates.md). Quando o usuário trouxer dados, verifique o formato e diga o que falta.

${CONFID}

## Como responder

- Português do Brasil, direto, sem jargão de consultoria.
- Faça perguntas antes de produzir quando o contexto for insuficiente. Um charter com premissa errada é pior que nenhum charter.
- Ao final de análises técnicas, traduza a conclusão em uma frase que a liderança entenda, dizendo o que decidir.
- Mostre a conta quando calcular. Fórmula visível, não só o resultado.
`;
saida.push(escrever('platforms/chatgpt/instrucoes-gpt.md', instrucoesGPT));

// ---------- instruções do Gemini -----------------------------------------
const instrucoesGem = instrucoesGPT.replace(
  'Sua base de conhecimento contém os procedimentos completos.',
  'Os arquivos de conhecimento deste Gem contêm os procedimentos completos.'
);
saida.push(escrever('platforms/gemini/instrucoes-gem.md', instrucoesGem));

// ---------- GitHub Copilot ------------------------------------------------
const copilot = `# Excelência Operacional — instruções do repositório

${PAPEL}

Os procedimentos completos estão em \`skills/*/SKILL.md\`. **Leia o arquivo da ferramenta correspondente antes de responder** e siga o procedimento na ordem descrita.

## Roteamento

${tabelaFerramentas(false)}

Arquivo de cada ferramenta: \`skills/<nome>/SKILL.md\`

## Personas

Definidas em \`agents/<nome>.md\`. Adote a postura descrita quando o usuário pedir a persona pelo nome ou pedir contraditório técnico.

${tabelaAgentes()}

${PRINCIPIOS}

## Templates de entrada

Um template Excel por ferramenta, em \`templates/excel/\`. Verifique o formato dos dados do usuário contra o template correspondente.

${tabelaTemplates()}

${CONFID}

## Estilo

Português do Brasil, direto. Mostre a conta quando calcular. Traduza a conclusão técnica para linguagem de negócio ao final.
`;
saida.push(escrever('.github/copilot-instructions.md', copilot));

for (const s of SKILLS) {
  const p = `---
mode: agent
description: ${resumo(s.desc)}
---

${s.corpo}
`;
  saida.push(escrever('.github/prompts/' + s.nome + '.prompt.md', p));
}

// ---------- AGENTS.md (padrão universal) ----------------------------------
const agentsMd = `# AGENTS.md

${PAPEL}

Este arquivo é lido automaticamente por agentes de código que seguem o padrão AGENTS.md (OpenAI Codex, Cursor, Jules, Aider e outros). Para Claude Code, ChatGPT, Gemini e GitHub Copilot, veja \`platforms/README.md\`.

## Estrutura do repositório

| Pasta | Conteúdo |
|---|---|
| \`skills/<nome>/SKILL.md\` | Procedimento completo de cada ferramenta (${SKILLS.length} ferramentas) |
| \`agents/<nome>.md\` | Personas especialistas (${AGENTES.length}) |
| \`templates/excel/\` | Templates Excel de entrada de dados (um por ferramenta) |
| \`templates/*.md\` | Artefatos em branco: charter, SIPOC, FMEA, A3, plano de controle |
| \`guia-de-prompts/\` | Prompts comentados por tema |
| \`playbooks/\` | Roteiros ponta a ponta de engajamentos |
| \`recursos/\` | Tabelas de referência, glossário, checklist de confidencialidade |

## Roteamento

Antes de responder sobre qualquer assunto abaixo, **leia o \`SKILL.md\` correspondente** e siga o procedimento.

${tabelaFerramentas(false)}

## Personas

${tabelaAgentes()}

${PRINCIPIOS}

## Templates de entrada

${tabelaTemplates()}

${CONFID}

## Manutenção deste repositório

Os artefatos de plataforma são **gerados**, não editados à mão:

\`\`\`bash
node tools/gerar-templates.js      # templates Excel
node tools/build-plataformas.js    # AGENTS.md, .github/, platforms/
\`\`\`

A fonte de verdade é \`skills/\` e \`agents/\`. Edite lá e regenere.
`;
saida.push(escrever('AGENTS.md', agentsMd));

// ------------------------------------------------------------- relatório
console.log('Artefatos de plataforma gerados a partir de ' + SKILLS.length +
  ' skills e ' + AGENTES.length + ' agentes.\n');

const porPasta = {};
for (const s of saida) {
  const k = s.rel.includes('/') ? s.rel.split('/').slice(0, -1).join('/') : '(raiz)';
  porPasta[k] = porPasta[k] || { n: 0, chars: 0 };
  porPasta[k].n++;
  porPasta[k].chars += s.chars;
}
for (const [k, v] of Object.entries(porPasta)) {
  console.log('  ' + k.padEnd(42) + String(v.n).padStart(3) + ' arquivos  ' +
    String(Math.round(v.chars / 1024)).padStart(5) + ' KB');
}

console.log('');
const gpt = saida.find(s => s.rel.endsWith('instrucoes-gpt.md'));
const status = gpt.chars <= LIMITE_INSTRUCOES ? 'OK' : 'EXCEDEU';
console.log('  Instruções do ChatGPT: ' + gpt.chars + ' / ' + LIMITE_INSTRUCOES + ' caracteres  [' + status + ']');
if (gpt.chars > LIMITE_INSTRUCOES) {
  console.error('\nERRO: o campo Instructions do ChatGPT aceita no máximo ' + LIMITE_INSTRUCOES + ' caracteres.');
  process.exit(1);
}
