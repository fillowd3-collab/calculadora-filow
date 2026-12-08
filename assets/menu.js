/* Menu lateral comum. A lista de ferramentas fica aqui e também alimenta a página inicial (FilowMenu.CATS).
   Para incluir uma ferramenta nova, acrescente um item em CATS. */
(function(){
const LOGO="<svg class=\"lado-logo\" viewBox=\"306 185 940 420\" role=\"img\" aria-label=\"Filow\"><g><g><g><path fill=\"currentColor\" d=\"M1218.42,296.34l-45.5,14.27c15.95,25.96,20.58,54.36,13.78,84.05-6.33,27.52-22.82,63.61-47.29,58.34-18.71-4.02-22.62-33.99-18.59-56.33l16.99-93.87-49.55.11-14.61,75.52c-3.63,18.78-10.24,36.4-19.91,52.6-9.6,16.07-27.49,28.18-39.45,20.18-11.81-7.91-10.96-27.15-7.88-43.86l14.33-77.32c1.25-6.8-1.29-17.34-5.37-21.87-6.29-6.91-16-5.3-23.82-5.9-11-.83-16.7,2.08-23.49,9.85-13.97,16-30.13,29.22-51.7,36.92-10.41-23.42-29.18-40.18-54.1-46.52-36.67-9.3-78.17-.78-103.45,27.7-21.46,24.18-31.24,55.45-28.86,88.42-13.73,20.53-42.17,47.4-58.87,32.19-4.81-4.39-6.17-15.05-4.83-22.47l41.34-229.54h-49.73l-39.19,216.26c-13.53,19.58-39.68,48.33-58.59,37.94-5.74-3.15-8-12.39-6.78-19.19l19.47-108.77c2.45-13.71-10.18-22.52-21.85-22.52l-138.96.05c2.17-14.54,5.06-29.16,12.03-42.59,14.18-27.29,43.28-29,71.36-14.91l13.59-36.9c-15.63-10.87-33.14-13.02-51.49-13.41-37.29-.79-68.84,20.48-82.22,54.92-6.59,16.97-10.54,33.39-13.32,52.72l-38.62.14-7.35,42.22,38.04.56-28.37,153.78c-6.24,33.8-7.29,74.99,24.81,89.18,26.03,11.51,56.03,4.14,75.29-16.9,26.99-29.5,38.78-78.8,35.63-118.48-4.51-41.06-21.14-76.6-52.37-107.19l110.9-.41-16.02,88.97.39,23.38c4.05,18.75,16.95,33.87,36.19,37.51,32.6,6.18,57.25-5.37,80.81-28.62,6.13,12.49,14.84,21.94,27.26,26.33,27.88,9.85,57.39,1.74,79.1-17.71l15.1-15.63c15.7,24.95,42.34,36.46,70.52,37.5,66.1,2.4,108.97-47.66,109.58-111.29,16.4-5.92,28.81-13.09,42.84-22.31l-5.94,33.27c-8.07,33.76-4.7,78.52,25.96,93.74,23.4,11.59,52.26,7.24,71.66-9.44,9.89-8.49,16.74-17.57,24.21-29.14,6.71,30.41,30.25,46.69,59.86,45.11,81.41-4.33,120.31-134.73,77.02-200.65ZM401.26,540.45c-5.96,9.9-19.37,15.42-27.01,6.52-6.48-7.56-3.26-19.12-2.68-28.77l24.33-131.56c31.82,40.86,31.26,110.75,5.36,153.81ZM852.12,441.67c-17.39,17.64-45.21,17.81-60.84.51-20.67-22.85-13.74-75.38,18.06-95.15,18.29-11.37,50.87-7.12,59.4,19.88,8.02,25.39,2.82,55.06-16.62,74.76Z\"/></g><polygon fill=\"#00e485\" points=\"582.04 275.44 532.79 275.44 541.1 230.57 590.35 230.57 582.04 275.44\"/></g><g></g></g></svg>";
const I={bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',sign:'<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M8 6l4-3 4 3M7 10h10M7 13h6"/>',qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v1M14 20h1M18 18h3v3"/>',box:'<path d="M3 8h18v12H3z"/><path d="M2 4h20v4H2zM10 12h4"/>',check:'<path d="M9 3h6v3H9z"/><path d="M7 4.5H5v16h14v-16h-2"/><path d="m8.5 12 2 2 4-4M8.5 17h7"/>',manut:'<path d="M9 3h6v3H9z"/><path d="M7 4.5H5v16h14v-16h-2"/><path d="m9 13 2 2 4-4"/>',oficina:'<path d="M3 21V9l9-6 9 6v12"/><path d="M7 21v-8h10v8M7 17h10"/>',tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',calc:'<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8.5 6.5h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/>',file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M12 17v-6m0 0-2.5 2.5M12 11l2.5 2.5"/>',printer:'<path d="M5 4h14v16H5z"/><path d="M9 8h6v4l-3 3-3-3z"/><path d="M5 20h14"/>',spool:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M21 12h-6"/>',opt:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',swap:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>',ruler:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.6 0-1.2-1-1.6-1-2.6 0-.8.7-1.3 1.5-1.3H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',cube:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',tools:'<path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 6.4 20 4l-2-2-2.4 2.4M14 7l3 3"/>',seta:'<path d="m6 9 6 6 6-6"/>',volta:'<path d="m15 18-6-6 6-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',sair:'<path d="M15 4h4v16h-4M10 17l5-5-5-5M15 12H3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',lib:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',ticket:'<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]||''}</svg>`;
const CATS=[
 {id:'oficina',n:'Minha oficina',c:'#38bdf8',i:'oficina',conta:1,t:[
  {n:'Minhas impressoras',d:'Valor, consumo, desgaste e horas de uso',h:'/calculadora/#impressoras',i:'printer',cor:'#8b5cf6',conta:1},
  {n:'Meus filamentos',d:'Preço por kg de cada carretel',h:'/calculadora/#filamentos',i:'spool',cor:'#f59e0b',conta:1},
  {n:'Manutenção',d:'O que limpar, lubrificar, regular ou trocar pelas horas de uso',h:'/manutencao/',i:'manut',cor:'#38bdf8',conta:1,novo:1},
  {n:'Biblioteca',d:'Seus chaveiros, letreiros, QR codes, caixas e orçamentos guardados',h:'/biblioteca/',i:'lib',cor:'#22d3ee',conta:1,novo:1}]},
 {id:'impressao',n:'Precificação',c:'#00e485',i:'tag',t:[
  {n:'Calculadora de preço',d:'Custo, tempo e lucro de cada peça, à mão ou pelo arquivo fatiado (.gcode/.3mf)',h:'/calculadora/#calculadora',i:'calc',cor:'#00b86b',livre:1}
  /* novos itens de Precificação entram aqui, depois da calculadora */]},
 {id:'ferr3d',n:'Ferramentas 3D',c:'#fb7185',i:'tools',t:[
  {n:'Otimizador de projetos',d:'Ajuste o 3MF por tipo de peça e baixe pronto para fatiar',h:'/otimizador/',i:'opt',cor:'#f97316',novo:1},
  {n:'Conversor de 3MF',d:'Leve o projeto para outra impressora sem perder as configurações',h:'/conversor/',i:'swap',cor:'#e11d48',novo:1}]},
 {id:'gerador',n:'Gerador 3D',c:'#f59e0b',i:'cube',t:[
  {n:'Chaveiros',d:'Nome ou palavra em relevo, com argola e duas cores',h:'/chaveiro/',i:'key',cor:'#f59e0b',novo:1},
  {n:'Letreiros',d:'Placas e letreiros de uma ou mais linhas',h:'/letreiro/',i:'sign',cor:'#fb923c',novo:1},
  {n:'QR Code 3D',d:'Link, WhatsApp ou Wi-Fi em placa ou chaveiro',h:'/qrcode/',i:'qr',cor:'#eab308',novo:1},
  {n:'Caixas e organizadores',d:'Caixa com tampa ou organizador de gaveta em grade',h:'/caixas/',i:'box',cor:'#f97316',novo:1}]},
 {id:'util',n:'Utilidades',c:'#d38cff',i:'wrench',t:[
  {n:'Calculadora de escala',d:'Tamanho atual e tamanho desejado: a % para o fatiador',h:'/escala/',i:'ruler',cor:'#a855f7',novo:1},
  {n:'Combinação de cores',d:'Paletas para peças multicor e misturador de tintas',h:'/cores/',i:'palette',cor:'#ec4899',novo:1},
  {n:'Checklist de impressão',d:'O que conferir antes, durante e depois de imprimir',h:'/checklist/',i:'check',cor:'#c084fc',novo:1}]}];
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const item=x=>x.breve?`<span class="it em" aria-disabled="true" title="${x.n}"><span class="ico">${svg(x.i)}</span><span class="tx">${x.n}</span><span class="tag breve">em breve</span></span>`
 :`<a class="it${x.livre?'':' pro'}" href="${x.h}" data-h="${x.h}" title="${x.n}"><span class="ico">${svg(x.i)}</span><span class="tx">${x.n}</span>${x.novo?'<span class="tag novo">NOVO</span>':''}</a>`;
let abertos=ls.get('filow_menu_abertos',null);
const p0=location.pathname.replace(/index\.html$/,'');
if(!abertos){abertos=CATS.filter(c=>c.t.some(t=>t.h&&t.h.split('#')[0]===p0)).map(c=>c.id);if(!abertos.length)abertos=['impressao']}
document.body.insertAdjacentHTML('afterbegin',`<div class="lado-barra"><button type="button" data-lado-abrir aria-controls="lado" aria-expanded="false">${svg('menu')}Menu</button><span>Filow</span></div>
<aside class="lado" id="lado" aria-label="Menu do site">
 <div class="lado-topo"><a href="/" aria-label="Início">${LOGO}</a><button type="button" class="lado-rec" data-lado-rec aria-label="Recolher menu" title="Recolher menu">${svg('volta')}</button><button type="button" class="lado-fechar" data-lado-fechar aria-label="Fechar menu">×</button></div>
 <nav class="lado-meio">
  <a class="it" href="/" data-h="/" title="Início"><span class="ico">${svg('home')}</span><span class="tx">Início</span></a>
  <a class="it" href="/catalogo/" data-h="/catalogo/" title="Catálogo da loja"><span class="ico">${svg('bag')}</span><span class="tx">Catálogo</span></a>
  <a class="it" href="/ferramentas/" data-h="/ferramentas/" title="Todas as ferramentas"><span class="ico">${svg('tools')}</span><span class="tx">Ferramentas</span></a>
  ${CATS.map(c=>`<div class="gp${abertos.includes(c.id)?' aberto':''}" style="--c:${c.c}" data-gp="${c.id}"><button type="button" aria-expanded="${abertos.includes(c.id)}" title="${c.n}"><span class="ico">${svg(c.i)}</span><span class="nm">${c.n.toUpperCase()}</span><span class="sv">${svg('seta')}</span></button><div class="lista">${c.t.map(item).join('')}</div></div>`).join('')}
  <a class="it so-sem-pro assinar" href="/assinar/" data-h="/assinar/" title="Assinar o Filow Pro"><span class="ico">${svg('star')}</span><span class="tx">Assinar Filow Pro</span></a>
  <a class="it so-admin" href="/cupons/" data-h="/cupons/" title="Cupons e assinantes"><span class="ico">${svg('ticket')}</span><span class="tx">Cupons</span></a>
  <a class="it it-cfg" href="/configuracoes/" data-h="/configuracoes/" title="Configurações"><span class="ico">${svg('gear')}</span><span class="tx">Configurações</span></a>
 </nav>
 <div class="lado-pe"><div class="lado-conta" id="contaLado"></div><div class="lado-links"><a href="/privacidade.html">Privacidade</a><a href="https://www.instagram.com/filow.lab/">Instagram</a></div></div>
</aside><div class="lado-fundo" data-lado-fechar></div>`);
document.body.classList.add('com-lado');
if(ls.get('filow_menu_mini',false))document.body.classList.add('lado-mini');
const btn=document.querySelector('[data-lado-abrir]');
const abrir=v=>{document.body.classList.toggle('lado-aberto',v);btn.setAttribute('aria-expanded',String(v));if(v)document.querySelector('.lado .it').focus()};
document.addEventListener('click',e=>{
 if(e.target.closest('[data-lado-abrir]'))return abrir(true);
 if(e.target.closest('[data-lado-fechar]'))return abrir(false);
 if(e.target.closest('[data-lado-rec]')){const m=!document.body.classList.contains('lado-mini');document.body.classList.toggle('lado-mini',m);ls.set('filow_menu_mini',m);return}
 const gb=e.target.closest('.gp>button');
 if(gb){const g=gb.parentElement,id=g.dataset.gp;
  if(document.body.classList.contains('lado-mini')){document.body.classList.remove('lado-mini');ls.set('filow_menu_mini',false);g.classList.add('aberto')}
  else g.classList.toggle('aberto');
  gb.setAttribute('aria-expanded',String(g.classList.contains('aberto')));
  ls.set('filow_menu_abertos',[...document.querySelectorAll('.gp.aberto')].map(x=>x.dataset.gp));return}
 const a=e.target.closest('.lado a.it');
 if(a){if(a.dataset.h==='/calculadora/#avancado'&&location.pathname.startsWith('/calculadora/')){e.preventDefault();location.hash='#calculadora';const b=document.querySelector('.subtabs button[data-m=avancado]');if(b)b.click()}abrir(false)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('lado-aberto')){abrir(false);btn.focus()}});
function marcar(){
 const p=location.pathname.replace(/index\.html$/,''),h=location.hash;let melhor=null;
 document.querySelectorAll('.lado a.it[data-h]').forEach(a=>{a.removeAttribute('aria-current');const [ap,ah]=a.dataset.h.split('#');
  if(ap===p){const ok=ah?(h==='#'+ah||(!h||h==='#calculadora'||h==='#painel')&&ah==='calculadora'):true;if(ok)melhor=a}});
 if(melhor){melhor.setAttribute('aria-current','page');const g=melhor.closest('.gp');if(g&&!g.classList.contains('aberto')){g.classList.add('aberto');g.querySelector('button').setAttribute('aria-expanded','true')}}
}
marcar();window.addEventListener('hashchange',marcar);
window.FilowMenu={CATS,svg};
})();
