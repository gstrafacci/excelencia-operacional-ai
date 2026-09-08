'use strict';
/**
 * Empacota as skills e os agentes como Skills nativas do ChatGPT
 * (o mesmo formato SKILL.md que o Claude Code usa — pasta com SKILL.md,
 * frontmatter name/description). Gera um .zip por ferramenta, um .zip
 * por persona, e dois zips de conveniência com tudo agrupado.
 *
 *   node tools/gerar-pacote-chatgpt.js
 *
 * Saída: platforms/chatgpt/skills-zip/*.zip
 *
 * Por que zips individuais além do zip combinado:
 * o upload de Skills do ChatGPT valida nome único contra o que já existe
 * na conta. Reenviar o zip combinado depois de já ter instalado uma vez
 * dispara "already exists with the same name" para TODO o lote — mesmo
 * que só uma skill tenha mudado. Zips individuais permitem atualizar
 * (excluir + reenviar) só a que mudou.
 */
const fs = require('fs');
const path = require('path');
const { criarZip } = require('./lib/zip');
const { lerSkills, lerAgentes } = require('./lib/manifests');

const RAIZ = path.join(__dirname, '..');
const OUT = path.join(RAIZ, 'platforms', 'chatgpt', 'skills-zip');

// mapa skill -> template Excel correspondente, embutido no zip como asset
function templateDaSkill(skill) {
  const m = skill.corpo.match(/templates\/excel\/([\w.-]+\.xlsx)/);
  if (!m) return null;
  const p = path.join(RAIZ, 'templates', 'excel', m[1]);
  return fs.existsSync(p) ? { nomeArquivo: m[1], caminho: p } : null;
}

function empacotarSkill(nome, skillMdTexto, assets) {
  const entries = [{ name: nome + '/SKILL.md', data: skillMdTexto }];
  for (const a of assets || []) {
    entries.push({ name: nome + '/assets/' + a.nomeArquivo, data: fs.readFileSync(a.caminho) });
  }
  return criarZip(entries);
}

function escrever(nomeArquivo, buf) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  const dest = path.join(OUT, nomeArquivo);
  fs.writeFileSync(dest, buf);
  return buf.length;
}

const skills = lerSkills(RAIZ);
const agentes = lerAgentes(RAIZ);

console.log('Empacotando Skills nativas do ChatGPT em platforms/chatgpt/skills-zip/\n');

// ---------------------------------------------------------- ferramentas
console.log('FERRAMENTAS (' + skills.length + ')');
const entriesTodasFerramentas = [];
let totalFerramentas = 0;
for (const s of skills) {
  const skillMd = fs.readFileSync(path.join(s.dir, 'SKILL.md'), 'utf8');
  const asset = templateDaSkill(s);
  const buf = empacotarSkill(s.nome, skillMd, asset ? [asset] : []);
  const bytes = escrever(s.nome + '.zip', buf);
  totalFerramentas += bytes;
  console.log('  ' + (s.nome + '.zip').padEnd(38) + String(bytes).padStart(7) + ' bytes' +
    (asset ? '  (+ ' + asset.nomeArquivo + ')' : ''));

  entriesTodasFerramentas.push({ name: s.nome + '/SKILL.md', data: skillMd });
  if (asset) entriesTodasFerramentas.push({ name: s.nome + '/assets/' + asset.nomeArquivo, data: fs.readFileSync(asset.caminho) });
}
const bufTodasFerramentas = criarZip(entriesTodasFerramentas);
escrever('todas-as-ferramentas.zip', bufTodasFerramentas);
console.log('  todas-as-ferramentas.zip'.padEnd(40) + String(bufTodasFerramentas.length).padStart(7) + ' bytes  (as ' + skills.length + ' juntas)');

// -------------------------------------------------------------- personas
console.log('\nPERSONAS (' + agentes.length + ')');
const entriesTodasPersonas = [];
for (const a of agentes) {
  const md = fs.readFileSync(a.arquivo, 'utf8');
  const buf = empacotarSkill(a.nome, md, []);
  const bytes = escrever(a.nome + '.zip', buf);
  console.log('  ' + (a.nome + '.zip').padEnd(38) + String(bytes).padStart(7) + ' bytes');
  entriesTodasPersonas.push({ name: a.nome + '/SKILL.md', data: md });
}
const bufTodasPersonas = criarZip(entriesTodasPersonas);
escrever('todas-as-personas.zip', bufTodasPersonas);
console.log('  todas-as-personas.zip'.padEnd(40) + String(bufTodasPersonas.length).padStart(7) + ' bytes  (as ' + agentes.length + ' juntas)');

console.log('\n' + (skills.length + agentes.length) + ' zips individuais + 2 zips combinados.');
console.log('Envie um de cada vez em ChatGPT → Configurações → Skills → Adicionar. Se aparecer');
console.log('"already exists with the same name", exclua a skill antiga na lista antes de reenviar.');
