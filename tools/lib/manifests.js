'use strict';
/**
 * Leitura das skills (skills/<nome>/SKILL.md) e dos agentes (agents/<nome>.md)
 * do repositório. Fonte única de verdade usada por tools/build-plataformas.js
 * e tools/gerar-pacote-chatgpt.js — não duplique esta leitura em outro lugar.
 */
const fs = require('fs');
const path = require('path');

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

function lerSkills(raiz) {
  const dir = path.join(raiz, 'skills');
  return fs.readdirSync(dir)
    .filter(d => fs.statSync(path.join(dir, d)).isDirectory())
    .map(d => {
      const p = path.join(dir, d, 'SKILL.md');
      const { meta, corpo } = frontmatter(fs.readFileSync(p, 'utf8'));
      return { nome: meta.name || d, desc: meta.description || '', corpo: corpo.trim(), dir: path.join(dir, d) };
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

function lerAgentes(raiz) {
  const dir = path.join(raiz, 'agents');
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const arquivo = path.join(dir, f);
      const { meta, corpo } = frontmatter(fs.readFileSync(arquivo, 'utf8'));
      return { nome: meta.name || f.replace(/\.md$/, ''), desc: meta.description || '', corpo: corpo.trim(), arquivo };
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

// primeira frase da description, para tabelas de gatilho
function resumo(desc) {
  const i = desc.indexOf('. Use quando');
  return (i > 0 ? desc.slice(0, i) : desc.split('. ')[0]).trim();
}

module.exports = { frontmatter, lerSkills, lerAgentes, resumo };
