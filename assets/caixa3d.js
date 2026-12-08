/* Gerador de caixas com tampa de encaixe e divisórias */
import * as G from './gerador3d.js';
const $ = id => document.getElementById(id);
const est = {larg: 80, prof: 60, alt: 40, parede: 2, fundo: 2, raio: 4, dx: 1, dy: 1, ediv: 1.6, hdiv: 100, tampa: 'encaixe', folga: 0.3, tt: 2, encaixe: 5, cor1: '#00e485', cor2: '#e8e9ea'};
const liga = (id, k, conv = Number) => { const el = $(id); if (!el) return; el.value = est[k]; el.addEventListener('input', () => { est[k] = conv(el.value); agenda() }) };
['larg','prof','alt','parede','fundo','raio','dx','dy','ediv','hdiv','folga','tt','encaixe'].forEach(k => liga(k, k)); ['cor1','cor2'].forEach(k => liga(k, k, String));
document.querySelectorAll('.seg[data-k]').forEach(s => { const k = s.dataset.k; const marca = () => s.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(est[k])));
 marca(); s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; est[k] = b.dataset.v; marca(); $('tampaCps').hidden = est.tampa === 'nao'; agenda() }) });
$('tampaCps').hidden = est.tampa === 'nao';
const vis = G.cena($('tela')); let objs = [], tm = null;
function agenda(){ clearTimeout(tm); tm = setTimeout(gerar, 150) }
const cl = (v, a, b) => Math.max(a, Math.min(b, +v || 0));
function gerar(){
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
 vis.mostrar(objs);
 const vol = W*D*H/1000;
 $('med').innerHTML = `<span>Caixa por fora <b>${(W + 2*t).toFixed(1)} × ${(D + 2*t).toFixed(1)} × ${(H + f).toFixed(1)} mm</b></span><span>Espaço interno <b>${vol.toFixed(0)} cm³</b>${nx*ny > 1 ? ` em ${nx*ny} divisões` : ''}</span>`;
 $('aviso').textContent = W + 2*t > 250 || D + 2*t > 250 ? 'A caixa passou de 25 cm: confira se cabe na mesa da sua impressora.' : est.tampa === 'encaixe' && est.folga < 0.15 ? 'Folga muito pequena: a tampa pode não encaixar. Use entre 0,2 e 0,4 mm.' : '';
 $('b3mf').disabled = $('bstl').disabled = false;
}
const nome = () => G.nomeArquivo(`caixa_${est.larg}x${est.prof}x${est.alt}`);
$('b3mf').addEventListener('click', () => G.baixar3MF(objs, nome()));
$('bstl').addEventListener('click', () => G.baixarSTL(objs, nome()));
gerar();
