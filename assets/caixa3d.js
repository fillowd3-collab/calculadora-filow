/* Gerador de caixas: (1) caixa com tampa e divisórias; (2) organizador de gaveta em grade,
   com caixinhas soltas ou bandeja única, todas alinhadas ao mesmo passo de grade. */
import * as G from './gerador3d.js?v=2';
const $ = id => document.getElementById(id);
const est = {modo: 'caixa',
 larg: 80, prof: 60, alt: 40, parede: 2, fundo: 2, raio: 4, dx: 1, dy: 1, ediv: 1.6, hdiv: 100, tampa: 'encaixe', folga: 0.3, tt: 2, encaixe: 5, cor1: '#00e485', cor2: '#e8e9ea',
 gW: 300, gD: 200, gH: 50, gx: 6, gy: 4, gfolga: 0.6, gmarg: 1, gparede: 1.2, gfundo: 1.2, graio: 3, gtipo: 'soltas', bins: null};
const salvo = await G.salvoDaURL('caixas'); if (salvo) Object.assign(est, salvo);
if (!est.bins){ est.bins = [[0,0,1,1],[2,0,5,0]]; for (let r = 1; r < 4; r++) for (let c = 2; c < 6; c++) est.bins.push([c, r, c, r]); est.bins.push([0,2,0,3],[1,2,1,3]) }
const liga = (id, k, conv = Number, ao) => { const el = $(id); if (!el) return; el.value = est[k]; el.addEventListener('input', () => { est[k] = conv(el.value); if (ao) ao(); agenda() }) };
['larg','prof','alt','parede','fundo','raio','dx','dy','ediv','hdiv','folga','tt','encaixe','gH','gfolga','gmarg','gparede','gfundo','graio'].forEach(k => liga(k, k)); ['cor1','cor2'].forEach(k => { liga(k, k, String); liga(k + 'g', k, String) });
['gW','gD'].forEach(k => liga(k, k, Number, desenha));
['gx','gy'].forEach(k => liga(k, k, Number, () => { est.bins = null; desenha() }));
function visib(){ $('tampaCps').hidden = est.tampa === 'nao'; document.querySelectorAll('[data-m]').forEach(s => s.hidden = s.dataset.m !== est.modo) }
document.querySelectorAll('.seg[data-k]').forEach(s => { const k = s.dataset.k; const marca = () => s.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(est[k])));
 marca(); s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; est[k] = b.dataset.v; marca(); visib(); if (k === 'modo'){ vis.recentrar(); desenha() } agenda() }) });
const vis = G.cena($('tela')); let objs = [], tm = null;
function agenda(){ clearTimeout(tm); tm = setTimeout(gerar, 150) }
const cl = (v, a, b) => Math.max(a, Math.min(b, +v || 0)), f1 = v => v.toLocaleString('pt-BR', {maximumFractionDigits: 1});

/* ---------- grade da gaveta ---------- */
const NX = () => Math.round(cl(est.gx, 1, 16)), NY = () => Math.round(cl(est.gy, 1, 16));
function singles(){ const b = []; for (let r = 0; r < NY(); r++) for (let c = 0; c < NX(); c++) b.push([c, r, c, r]); return b }
function validos(){ if (!Array.isArray(est.bins) || !est.bins.length || est.bins.some(b => b[2] >= NX() || b[3] >= NY())) est.bins = singles(); return est.bins }
function passo(){ const W = cl(est.gW, 20, 1200), D = cl(est.gD, 20, 1200), m = cl(est.gmarg, 0, 20); return {W, D, m, px: (W - 2*m)/NX(), py: (D - 2*m)/NY()} }
let hist = [], ini = null, sel = null;
function desenha(){
 if (est.modo !== 'gaveta') return;
 const g = $('grd'), nx = NX(), ny = NY(), {W, D, px, py} = passo(), bins = validos();
 g.style.gridTemplateColumns = `repeat(${nx},1fr)`; g.style.gridTemplateRows = `repeat(${ny},1fr)`; g.style.aspectRatio = `${W} / ${D}`;
 let h = '';
 for (let r = 0; r < ny; r++) for (let c = 0; c < nx; c++) h += `<span class="cel" data-c="${c}" data-r="${r}" style="grid-area:${r+1}/${c+1}"></span>`;
 bins.forEach(([c0, r0, c1, r1], i) => { const w = c1 - c0 + 1, d = r1 - r0 + 1;
  h += `<div class="bin${w*d > 1 ? ' grande' : ''}" style="grid-area:${r0+1}/${c0+1}/${r1+2}/${c1+2}"><span>${w}×${d}</span><small>${f1(w*px - est.gfolga)} × ${f1(d*py - est.gfolga)}</small></div>` });
 h += '<div class="selg" id="selg" hidden></div>';
 g.innerHTML = h;
 $('ginfo').innerHTML = `Cada quadrado: <b>${f1(px)} × ${f1(py)} mm</b> · <b>${bins.length}</b> ${bins.length > 1 ? 'caixinhas' : 'caixinha'}`;
 $('gdesf').disabled = !hist.length;
}
function celDe(e){ const el = document.elementFromPoint(e.clientX, e.clientY); const c = el && el.closest && el.closest('#grd .cel'); return c ? [+c.dataset.c, +c.dataset.r] : null }
function ret(a, b){ return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])] }
function mostraSel(){ const s = $('selg'); if (!s) return; if (!sel){ s.hidden = true; return } s.hidden = false; s.style.gridArea = `${sel[1]+1}/${sel[0]+1}/${sel[3]+2}/${sel[2]+2}` }
const cruza = (a, b) => a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3];
function aplica(R){
 const bins = validos(), um = R[0] === R[2] && R[1] === R[3];
 if (um){ const b = bins.find(x => cruza(x, R)); if (!b || (b[0] === b[2] && b[1] === b[3])) return; hist.push(JSON.stringify(bins));
  const novo = bins.filter(x => x !== b); for (let r = b[1]; r <= b[3]; r++) for (let c = b[0]; c <= b[2]; c++) novo.push([c, r, c, r]); est.bins = novo }
 else { hist.push(JSON.stringify(bins)); const novo = [];
  for (const b of bins){ if (!cruza(b, R)){ novo.push(b); continue }
   for (let r = b[1]; r <= b[3]; r++) for (let c = b[0]; c <= b[2]; c++) if (!cruza([c, r, c, r], R)) novo.push([c, r, c, r]) }
  novo.push(R); est.bins = novo }
 if (hist.length > 40) hist.shift();
 desenha(); agenda();
}
$('grd').addEventListener('pointerdown', e => { const c = celDe(e); if (!c) return; e.preventDefault(); ini = c; sel = ret(c, c); $('grd').setPointerCapture(e.pointerId); mostraSel() });
$('grd').addEventListener('pointermove', e => { if (!ini) return; const c = celDe(e); if (c){ sel = ret(ini, c); mostraSel() } });
const solta = () => { if (!ini) return; const R = sel; ini = null; sel = null; mostraSel(); if (R) aplica(R) };
$('grd').addEventListener('pointerup', solta); $('grd').addEventListener('pointercancel', () => { ini = null; sel = null; mostraSel() });
$('gsep').addEventListener('click', () => { hist.push(JSON.stringify(validos())); est.bins = singles(); desenha(); agenda() });
$('gdesf').addEventListener('click', () => { if (!hist.length) return; est.bins = JSON.parse(hist.pop()); desenha(); agenda() });

/* ---------- geometria ---------- */
function caixaSimples(){
 const W = cl(est.larg, 10, 400), D = cl(est.prof, 10, 400), H = cl(est.alt, 5, 400), t = cl(est.parede, 0.8, 10), f = cl(est.fundo, 0.6, 10);
 const r = cl(est.raio, 0, Math.min(W, D)/2), nx = Math.round(cl(est.dx, 1, 12)), ny = Math.round(cl(est.dy, 1, 12)), e = cl(est.ediv, 0.8, 5), hd = H * cl(est.hdiv, 10, 100)/100;
 const ext = G.retArred(-W/2 - t, -D/2 - t, W/2 + t, D/2 + t, r > 0 ? r + t : 0), int = G.retArred(-W/2, -D/2, W/2, D/2, r);
 const gc = [G.extrudar(ext, 0, f), G.extrudar(G.bool('menos', ext, int), f, H)];
 for (let i = 1; i < nx; i++){ const x = -W/2 + W*i/nx; gc.push(G.caixa(x - e/2, -D/2 - 0.01, f, x + e/2, D/2 + 0.01, f + hd)) }
 for (let j = 1; j < ny; j++){ const y = -D/2 + D*j/ny; gc.push(G.caixa(-W/2 - 0.01, y - e/2, f, W/2 + 0.01, y + e/2, f + hd)) }
 objs = [{nome: 'Caixa', cor: est.cor1, geos: gc.filter(Boolean)}];
 if (est.tampa === 'encaixe'){
  const tt = cl(est.tt, 0.8, 8), hl = cl(est.encaixe, 1, 30), fg = cl(est.folga, 0, 1.5), lip = Math.min(1.6, t), off = W + 2*t + 12;
  const placa = G.mover(ext, off, 0), aro = G.mover(G.bool('menos', G.offset(int, -fg), G.offset(int, -fg - lip)), off, 0);
  objs.push({nome: 'Tampa', cor: est.cor2, geos: [G.extrudar(placa, 0, tt), G.extrudar(aro, tt, hl)].filter(Boolean)});
 }
 const vol = W*D*H/1000;
 $('med').innerHTML = `<span>Caixa por fora <b>${(W + 2*t).toFixed(1)} × ${(D + 2*t).toFixed(1)} × ${(H + f).toFixed(1)} mm</b></span><span>Espaço interno <b>${vol.toFixed(0)} cm³</b>${nx*ny > 1 ? ` em ${nx*ny} divisões` : ''}</span>`;
 $('aviso').textContent = W + 2*t > 250 || D + 2*t > 250 ? 'A caixa passou de 25 cm: confira se cabe na mesa da sua impressora.' : est.tampa === 'encaixe' && est.folga < 0.15 ? 'Folga muito pequena: a tampa pode não encaixar. Use entre 0,2 e 0,4 mm.' : '';
}
function gaveta(){
 const {W, D, m, px, py} = passo(), H = cl(est.gH, 8, 300), t = cl(est.gparede, 0.8, 5), f = cl(est.gfundo, 0.6, 5), g = cl(est.gfolga, 0, 3), bins = validos();
 const X = c => -W/2 + m + c*px, Y = r => D/2 - m - r*py;
 let maior = 0; objs = [];
 if (est.gtipo === 'soltas'){
  bins.forEach(([c0, r0, c1, r1], i) => {
   const x0 = X(c0) + g/2, x1 = X(c1 + 1) - g/2, y1 = Y(r0) - g/2, y0 = Y(r1 + 1) + g/2, w = x1 - x0, d = y1 - y0; if (w < 2*t + 1 || d < 2*t + 1) return;
   maior = Math.max(maior, w, d);
   const ra = cl(est.graio, 0, Math.min(w, d)/2 - 0.1), ext = G.retArred(x0, y0, x1, y1, ra), int = G.offset(ext, -t);
   objs.push({nome: `Caixinha ${c1-c0+1}x${r1-r0+1} (${i+1})`, cor: (c0 + r0) % 2 ? est.cor2 : est.cor1, geos: [G.extrudar(ext, 0, f), G.extrudar(G.bool('menos', ext, int), f, H - f)].filter(Boolean)});
  });
 } else {
  const x0 = X(0), x1 = X(NX()), y0 = Y(NY()), y1 = Y(0); maior = Math.max(x1 - x0, y1 - y0);
  const ra = cl(est.graio, 0, Math.min(x1 - x0, y1 - y0)/2 - 0.1), ext = G.retArred(x0, y0, x1, y1, ra), int = G.offset(ext, -t);
  const gs = [G.extrudar(ext, 0, f), G.extrudar(G.bool('menos', ext, int), f, H - f)], feito = new Set();
  for (const [c0, r0, c1, r1] of bins){
   if (c0 > 0 && !feito.has(`v${c0}_${r0}_${r1}`)){ feito.add(`v${c0}_${r0}_${r1}`); gs.push(G.caixa(X(c0) - t/2, Y(r1 + 1), f, X(c0) + t/2, Y(r0), H)) }
   if (r0 > 0 && !feito.has(`h${r0}_${c0}_${c1}`)){ feito.add(`h${r0}_${c0}_${c1}`); gs.push(G.caixa(X(c0), Y(r0) - t/2, f, X(c1 + 1), Y(r0) + t/2, H)) }
  }
  objs.push({nome: 'Bandeja organizadora', cor: est.cor1, geos: gs.filter(Boolean)});
 }
 $('med').innerHTML = `<span>Ocupa <b>${f1(W - 2*m)} × ${f1(D - 2*m)} × ${f1(H)} mm</b></span><span>${est.gtipo === 'soltas' ? `<b>${objs.length}</b> caixinhas` : '<b>1</b> bandeja'} · grade de <b>${f1(px)} × ${f1(py)} mm</b></span>`;
 $('aviso').textContent = maior > 250 ? (est.gtipo === 'bandeja' ? 'A bandeja passou de 25 cm: talvez não caiba na mesa. Use "Caixinhas soltas" para imprimir em partes.' : 'Alguma caixinha passou de 25 cm: confira se cabe na mesa da sua impressora.') : est.gtipo === 'soltas' ? 'No fatiador, use "Organizar" (tecla A) para espalhar as caixinhas na mesa.' : '';
}
function gerar(){
 if (est.modo === 'gaveta') gaveta(); else caixaSimples();
 vis.mostrar(objs);
 $('b3mf').disabled = $('bstl').disabled = !objs.length;
}
const nome = () => G.nomeArquivo(est.modo === 'gaveta' ? `organizador_${est.gW}x${est.gD}` : `caixa_${est.larg}x${est.prof}x${est.alt}`);
$('b3mf').addEventListener('click', () => G.baixar3MF(objs, nome()));
$('bstl').addEventListener('click', () => G.baixarSTL(objs, nome()));
G.ligarBiblioteca({tipo: 'caixas', vis, est: () => ({...est}), nome: () => est.modo === 'gaveta' ? `Organizador ${est.gW}×${est.gD} mm` : `Caixa ${est.larg}×${est.prof}×${est.alt} mm`});
visib(); desenha(); gerar();
