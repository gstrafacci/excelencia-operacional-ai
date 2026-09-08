# Padrão de Saída — Painel Interativo no Chat

Como toda ferramenta e toda persona deste repositório entregam o resultado de uma análise. Não é estilo opcional — é o contrato de saída.

O modelo mental é o **Minitab**: o usuário faz uma pergunta, recebe o gráfico e o veredito na mesma tela, em segundos, e segue perguntando. Sem arquivo, sem download, sem espera.

---

## As cinco regras

**1. Gráfico interativo no chat. Nunca imagem.**
O resultado visual é renderizado como HTML/SVG interativo dentro da conversa. Não gere PNG, JPG nem figura estática de matplotlib. Se a plataforma não suportar HTML interativo, degrade para tabela markdown — nunca para imagem.

**2. Nenhum arquivo por padrão.**
Não crie `.png`, `.pdf`, `.docx`, `.pptx`. **Não modifique a planilha do usuário.** Nenhum arquivo é gerado a menos que ele peça explicitamente, com essas palavras. Ler o Excel que ele anexou é esperado; escrever nele não.

**3. Rápido.** Uma pergunta, uma resposta. Um bloco de código, uma renderização. Não construa o painel gráfico a gráfico, não peça confirmação no meio, não explique o que vai fazer antes de fazer.

**4. Veredito primeiro.** A primeira linha da resposta é a conclusão com o número. O painel e o detalhamento vêm depois. Quem lê só a primeira linha já decidiu.

**5. Interatividade real, não decoração.** Hover com valor, legenda clicável, seletor de estratificação. Ver a seção de interatividade mínima.

---

## Onde renderizar, por plataforma

O artefato é o mesmo — um fragmento HTML autocontido. Muda só o canal:

| Plataforma | Canal | Observação |
|---|---|---|
| **Claude Code** | ferramenta de widget visual (`show_widget`) | Renderiza HTML/SVG inline na conversa. Caminho primário |
| **Claude (app/web)** | Artifact HTML | Renderiza interativo dentro do chat |
| **ChatGPT** | Canvas com HTML | **Não** use Code Interpreter para plotar — ele devolve PNG estático |
| **Gemini** | Canvas | Idem |
| **Copilot / terminal** | tabela markdown + resumo numérico | Degradação honesta; diga que o gráfico interativo não está disponível ali |

**Regra de portabilidade:** HTML autocontido, com SVG e JavaScript embutidos, **sem depender de CDN**. Nada de Plotly, D3 ou Chart.js por padrão — biblioteca externa quebra em metade dos canais acima e adiciona latência. Use bibliotecas só se o usuário pedir zoom/pan sobre séries muito longas, e só onde o CDN é permitido.

---

## O kit

Cole este bloco uma vez, no início do HTML. Ele resolve paleta, escalas, eixos e tooltip — o resto do código fica curto.

```html
<style>
  .eo{font:13px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#262626}
  .eo h3{margin:0 0 2px;font-size:15px;color:#1F4E79}
  .eo .sub{margin:0 0 10px;font-size:12px;color:#7F7F7F}
  .eo .wrap{display:flex;flex-wrap:wrap;gap:14px}
  .eo svg{background:#fff;border:1px solid #E4E7EB;border-radius:6px}
  .eo .cx{font-size:11px;fill:#404040}
  .eo .gr{stroke:#E4E7EB;stroke-width:1}
  .eo .tt{position:fixed;pointer-events:none;background:#1F4E79;color:#fff;padding:5px 8px;
          border-radius:4px;font-size:12px;opacity:0;transition:opacity .12s;white-space:pre;z-index:9}
  .eo .box{font:12px/1.5 ui-monospace,Consolas,monospace;background:#F2F2F2;border:1px solid #BFBFBF;
           border-radius:5px;padding:8px 10px;align-self:flex-start}
  .eo .leg{display:flex;gap:12px;flex-wrap:wrap;margin:8px 0 0;font-size:12px}
  .eo .leg span{cursor:pointer;user-select:none}
  .eo .leg span.off{opacity:.35;text-decoration:line-through}
</style>
<script>
const EO = {
  cor:{p:'#1F4E79',s:'#2E75B6',t:'#9DC3E6',alerta:'#C00000',ok:'#548235',neutro:'#7F7F7F',grade:'#E4E7EB'},
  fmt:(v,c=2)=>Number(v).toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c}),
  escala:(d0,d1,r0,r1)=>v=>r0+(v-d0)*(r1-r0)/((d1-d0)||1),
  faixa(v,folga=.06){const a=Math.min(...v),b=Math.max(...v),d=(b-a)||Math.abs(b)||1;
    return [a-d*folga,b+d*folga];},
  el(t,at={}){const e=document.createElementNS('http://www.w3.org/2000/svg',t);
    for(const k in at)e.setAttribute(k,at[k]);return e;},
  // cria o SVG e devolve {svg, g, x, y, W, H} com eixos ja desenhados
  eixos(svg,{xd,yd,w,h,m={t:14,r:16,b:34,l:52},xlab='',ylab='',xticks=6,yticks=5}){
    const W=w-m.l-m.r,H=h-m.t-m.b;
    const x=this.escala(xd[0],xd[1],0,W), y=this.escala(yd[0],yd[1],H,0);
    const g=this.el('g',{transform:`translate(${m.l},${m.t})`}); svg.appendChild(g);
    for(let i=0;i<=yticks;i++){const v=yd[0]+(yd[1]-yd[0])*i/yticks;
      g.appendChild(this.el('line',{x1:0,x2:W,y1:y(v),y2:y(v),class:'gr'}));
      const t=this.el('text',{x:-8,y:y(v)+4,'text-anchor':'end',class:'cx'});
      t.textContent=this.fmt(v,Math.abs(v)<10?2:0); g.appendChild(t);}
    for(let i=0;i<=xticks;i++){const v=xd[0]+(xd[1]-xd[0])*i/xticks;
      const t=this.el('text',{x:x(v),y:H+18,'text-anchor':'middle',class:'cx'});
      t.textContent=this.fmt(v,Math.abs(v)<10?2:0); g.appendChild(t);}
    g.appendChild(this.el('line',{x1:0,x2:W,y1:H,y2:H,stroke:'#595959'}));
    g.appendChild(this.el('line',{x1:0,x2:0,y1:0,y2:H,stroke:'#595959'}));
    if(xlab){const t=this.el('text',{x:W/2,y:H+32,'text-anchor':'middle',class:'cx'});t.textContent=xlab;g.appendChild(t);}
    if(ylab){const t=this.el('text',{transform:`translate(-38,${H/2}) rotate(-90)`,'text-anchor':'middle',class:'cx'});t.textContent=ylab;g.appendChild(t);}
    return {g,x,y,W,H};
  },
  // tooltip: chame EO.dica(elemento,'texto')
  dica(node,texto){
    let tt=document.querySelector('.eo .tt');
    if(!tt){tt=document.createElement('div');tt.className='tt';document.querySelector('.eo').appendChild(tt);}
    node.style.cursor='pointer';
    node.addEventListener('mousemove',e=>{tt.textContent=texto;tt.style.opacity=1;
      tt.style.left=(e.clientX+12)+'px';tt.style.top=(e.clientY-10)+'px';});
    node.addEventListener('mouseleave',()=>tt.style.opacity=0);
  },
  // legenda clicavel: itens=[{rotulo,cor,alvos:[nodes]}]
  legenda(host,itens){
    const d=document.createElement('div');d.className='leg';
    itens.forEach(it=>{const s=document.createElement('span');
      s.innerHTML=`<span style="display:inline-block;width:10px;height:10px;background:${it.cor};border-radius:2px;margin-right:5px"></span>${it.rotulo}`;
      s.onclick=()=>{s.classList.toggle('off');const v=s.classList.contains('off')?'hidden':'visible';
        it.alvos.forEach(n=>n.setAttribute('visibility',v));};
      d.appendChild(s);});
    host.appendChild(d);
  }
};
</script>
```

**Convenções de cor, sempre:**

| Cor | Uso |
|---|---|
| `EO.cor.p` azul escuro | Série principal, títulos |
| `EO.cor.s` azul médio | Barras, série secundária |
| `EO.cor.alerta` vermelho | **Só** para fora de controle, fora de especificação, reprovação |
| `EO.cor.ok` verde | Conformidade, alvo, aprovação |
| `EO.cor.neutro` cinza | Linhas de referência, média |

Vermelho é reservado. No instante em que aparece, o olho vai direto lá — se você usar vermelho decorativamente, perde esse efeito.

---

## Exemplo completo — histograma com especificação

Mostra o padrão inteiro: título afirmativo, especificação marcada, caixa de estatísticas, hover.

```html
<div class="eo" id="painel">
  <h3 id="tit"></h3>
  <p class="sub" id="sub"></p>
  <div class="wrap"><div id="g1"></div><div class="box" id="stats"></div></div>
</div>
<script>
const x = DADOS;                     // array de números vindos do usuário
const LIE = 23.50, LSE = 24.50, alvo = 24.00;

const n = x.length,
      med = x.reduce((a,b)=>a+b,0)/n,
      dp  = Math.sqrt(x.reduce((a,b)=>a+(b-med)**2,0)/(n-1)),
      cp  = (LSE-LIE)/(6*dp),
      cpk = Math.min((LSE-med)/(3*dp),(med-LIE)/(3*dp)),
      fora = x.filter(v=>v<LIE||v>LSE).length;

// histograma
const k = Math.ceil(Math.sqrt(n)), [a,b] = EO.faixa(x.concat([LIE,LSE])),
      larg = (b-a)/k, bins = Array.from({length:k},(_,i)=>({i0:a+i*larg,i1:a+(i+1)*larg,c:0}));
x.forEach(v=>{const i=Math.min(k-1,Math.floor((v-a)/larg)); bins[i].c++;});

const w=560,h=300, svg=EO.el('svg',{width:w,height:h});
document.getElementById('g1').appendChild(svg);
const {g,x:sx,y:sy,H} = EO.eixos(svg,{xd:[a,b],yd:[0,Math.max(...bins.map(d=>d.c))*1.1],
                                      w,h,xlab:'Medição (mm)',ylab:'Frequência'});

bins.forEach(d=>{
  const forab = d.i1<LIE||d.i0>LSE;
  const r = EO.el('rect',{x:sx(d.i0)+1,y:sy(d.c),width:Math.max(1,sx(d.i1)-sx(d.i0)-2),
    height:H-sy(d.c),fill:forab?EO.cor.alerta:EO.cor.s,opacity:.92});
  EO.dica(r,`${EO.fmt(d.i0)} a ${EO.fmt(d.i1)}\n${d.c} peças`);
  g.appendChild(r);
});
[[LIE,'LIE'],[LSE,'LSE']].forEach(([v,rot])=>{
  g.appendChild(EO.el('line',{x1:sx(v),x2:sx(v),y1:0,y2:H,stroke:EO.cor.alerta,
    'stroke-width':1.6,'stroke-dasharray':'5,4'}));
  const t=EO.el('text',{x:sx(v),y:-3,'text-anchor':'middle',class:'cx',fill:EO.cor.alerta});
  t.textContent=rot; g.appendChild(t);
});
g.appendChild(EO.el('line',{x1:sx(alvo),x2:sx(alvo),y1:0,y2:H,stroke:EO.cor.ok,
  'stroke-width':1.4,'stroke-dasharray':'2,3'}));

document.getElementById('tit').textContent =
  `Cpk = ${EO.fmt(cpk)} — processo ${cpk<1.33?'não atende':'atende'} à especificação`;
document.getElementById('sub').textContent =
  `n = ${n}  ·  ${fora} peça(s) fora da especificação  ·  fonte: planilha enviada`;
document.getElementById('stats').textContent =
  [`n     = ${n}`,`Média = ${EO.fmt(med,3)}`,`Desvio= ${EO.fmt(dp,3)}`,
   `Cp    = ${EO.fmt(cp)}`,`Cpk   = ${EO.fmt(cpk)}`,`Fora  = ${fora}`].join('\n');
</script>
```

---

## Interatividade mínima obrigatória

Um gráfico estático em HTML não cumpre o padrão. Todo painel precisa de, no mínimo:

- **Hover com valor** em cada elemento (`EO.dica`) — o usuário precisa ler o número sem pedir
- **Legenda clicável** (`EO.legenda`) quando houver mais de uma série
- **Destaque clicável dos pontos anômalos** — ponto fora de controle, fora de especificação ou outlier mostra no hover *por que* está marcado (qual regra de Nelson, qual limite violado)

E quando os dados tiverem colunas de estratificação (turno, máquina, operador, lote), acrescente:

- **Seletor de estrato** — um `<select>` que refaz o painel para o estrato escolhido, com "Todos" como padrão

Esse seletor é o recurso mais valioso do padrão neste domínio. Ele transforma uma resposta em uma investigação: o usuário troca de turno e vê a distribuição mudar, e a causa aparece sem precisar de nova pergunta.

---

## Estrutura da resposta

Curta. O painel carrega a informação; o texto interpreta.

```
**[Veredito com o número, em uma linha.]**

[painel interativo]

**Base** · n, período, fonte, template usado
**Contexto** · a pergunta de negócio, em uma linha
**Resultado** · os números-chave, com a leitura prática
**Atenção** · premissas violadas ou [DADO NECESSÁRIO] — só se houver
**Próximo passo** · uma sugestão e uma pergunta
```

Cada bloco é uma a três linhas. Se algum passar disso, corte.

**Atenção** só aparece quando há algo a sinalizar — não invente ressalva para preencher a seção.

**Próximo passo** termina com uma pergunta concreta que o usuário possa responder com uma palavra, no espírito do Minitab: *"Quer que eu estratifique por turno?"*, *"Testo a diferença entre as cavidades?"*

Não pergunte sobre exportar. Ver a regra de exportação abaixo.

---

## Composição do painel por ferramenta

| Ferramenta | Painéis | Interatividade específica |
|---|---|---|
| `descriptive-stats` | Histograma · boxplot · série na ordem de coleta | Seletor de estrato; hover com o registro completo do ponto |
| `graphical-analysis` | O gráfico pedido | Conforme o gráfico |
| `normality-test` | Histograma com curva normal · gráfico de probabilidade | Hover com AD e p-valor; alternar entre dados brutos e transformados |
| `parametric-tests` | Dotplot/boxplot por grupo · IC da diferença | Alternar grupos; hover com o valor de cada ponto |
| `anova` | Boxplot por nível · gráfico de interação · resíduos vs. ajustados · probabilidade dos resíduos | Legenda clicável nos níveis; hover com resíduo e observação |
| `simple-regression` | Dispersão com reta e faixa de predição · resíduos vs. ajustados · probabilidade · resíduos vs. ordem | Hover com (x, y, resíduo); destaque de pontos influentes |
| `spc-analyzer` | Carta de controle (individuais/X̄ e amplitude) · histograma lateral | **Ponto fora mostra a regra de Nelson violada no hover** |
| `capability-study` | Histograma com LIE/LSE · probabilidade · carta de controle · caixa de índices | Seletor de estrato; hover com a peça |
| `msa-gage-rr` | Componentes de variância · peça × operador · por operador · por peça | Legenda clicável por operador |
| `doe-planner` | Pareto de efeitos · efeitos principais · interação · resíduos | Clicar no efeito destaca-o nos demais painéis |
| `vsm-builder` | Linha do tempo: valor agregado (verde) vs. espera (cinza) | Hover com TC, TR, estoque e dias de cada etapa |
| `standard-work` | Yamazumi por operador com linha do takt | Legenda clicável por tipo (AV/NNA/desperdício) |
| `oee-analyzer` | Cascata D×P×Q · Pareto das perdas · tendência do OEE | Clicar na perda mostra o detalhe das paradas |
| `kaizen-event-designer` | Antes/depois por métrica · status do plano de 30 dias | Hover com a meta e o realizado |
| `dmaic-navigator` | Série da métrica primária com fases marcadas e meta | Hover com o evento registrado no período |
| `rca-facilitator` | Sem gráfico — matriz É/Não é e hipóteses como tabela | Tabela com status por hipótese |
| `a3-report` | Layout de duas colunas reproduzindo o A3 | Seções colapsáveis |
| `benchmarking-study` | Barras comparativas · gap bruto vs. normalizado | Alternar entre bruto e normalizado |
| `training-designer` | Kirkpatrick por nível · distribuição do tempo vs. meta 30/50/20 | Hover com a evidência de cada nível |
| `hypothesis-test-advisor` | Herda da ferramenta do teste escolhido | Idem |

---

## Quando não plotar

Não force gráfico vazio. Se o usuário descreveu o problema sem trazer números, responda com a estrutura de texto e diga exatamente o que falta para gerar o painel — de preferência apontando o template de entrada correspondente.

Ferramentas conceituais (`rca-facilitator`, `a3-report`, `lean-sensei`) entregam tabela e diálogo, não gráfico. Isso é o correto, não uma degradação.

---

## Exportação

**Só quando o usuário pedir, com essas palavras.** Não ofereça, não pergunte, não antecipe.

Quando ele pedir:

| Pedido | Entrega |
|---|---|
| "exporta pra Excel" | Nova planilha com os dados e resultados. **Não altere a planilha original dele** a menos que peça isso explicitamente |
| "salva como imagem" | PNG do painel |
| "gera um PDF" | PDF com painel e relatório |
| "manda o HTML" | O fragmento HTML autocontido |

Até lá, o resultado vive no chat. É mais rápido para ele e não deixa arquivo solto no disco.
