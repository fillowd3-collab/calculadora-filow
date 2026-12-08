/* Gerador de Chaveiros e Letreiros (texto em relevo sobre base) */
import * as G from './gerador3d.js?v=2';
const $ = id => document.getElementById(id);
const TIPO = document.body.dataset.tipo === 'letreiro' ? 'letreiro' : 'chaveiro';
const P = TIPO === 'chaveiro'
 ? {texto: 'FILOW', altura: 10, margem: 3, base: 3, relevo: 1.5, formato: 'contorno', argola: 'esq', furo: 4, furos: false}
 : {texto: 'Colecione\nCrie\nExplore', altura: 25, margem: 6, base: 4, relevo: 2, formato: 'ret', argola: 'nao', furo: 4, furos: true};
const est = {...P, fonte: 'ArchivoBlack', esp: 0, modo: 'relevo', raio: 4, cor1: '#1e1e1e', cor2: '#00e485', alinhar: 'centro'};
const salvo = await G.salvoDaURL(TIPO); if (salvo) Object.assign(est, salvo);

/* ---- controles ---- */
const fontes = G.FONTES.map(f => `<option value="${f.id}">${f.nome}</option>`).join('');
$('fonte').innerHTML = fontes;
const liga = (id, k, conv = Number) => { const el = $(id); if (!el) return; el.value = est[k]; el.addEventListener('input', () => { est[k] = el.type === 'checkbox' ? el.checked : conv(el.value); agenda() }); if (el.type === 'checkbox') el.checked = !!est[k] };
liga('texto', 'texto', String); liga('fonte', 'fonte', String); liga('altura', 'altura'); liga('esp', 'esp'); liga('margem', 'margem'); liga('base', 'base'); liga('relevo', 'relevo'); liga('raio', 'raio'); liga('furo', 'furo'); liga('cor1', 'cor1', String); liga('cor2', 'cor2', String); liga('furos', 'furos');
document.querySelectorAll('.seg[data-k]').forEach(s => {
 const k = s.dataset.k; const marca = () => s.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(est[k])));
 marca(); s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; est[k] = b.dataset.v; marca(); visibilidade(); agenda() });
});
function visibilidade(){
 const r = $('raioCp'); if (r) r.hidden = est.formato !== 'ret';
 const f = $('furoCp'); if (f) f.hidden = TIPO === 'chaveiro' ? est.argola === 'nao' : !est.furos;
 const fr = $('furosCp'); if (fr) fr.hidden = est.formato !== 'ret';
 $('relevoCp').querySelector('span').textContent = est.modo === 'relevo' ? 'Altura do relevo' : 'Profundidade da cor';
}
visibilidade();

/* ---- geometria ---- */
const vis = G.cena($('tela'));
let objs = [], tm = null, seq = 0;
function agenda(){ clearTimeout(tm); tm = setTimeout(gerar, 180) }
async function gerar(){
 const meu = ++seq;
 const linhas = String(est.texto || '').split('\n').map(s => s.replace(/\s+$/, '')).filter(s => s.trim()).slice(0, 4);
 $('aviso').textContent = '';
 if (!linhas.length){ $('aviso').textContent = 'Escreva um texto.'; vis.mostrar([]); objs = []; botoes(); return }
 let font; try { font = await G.fonte(est.fonte) } catch(e){ $('aviso').textContent = 'Não foi possível carregar a fonte. Verifique a internet.'; return }
 if (meu !== seq) return;
 const alt = Math.max(3, +est.altura || 10), mar = Math.max(0.8, +est.margem || 3), bH = Math.max(1, +est.base || 3), rel = Math.max(0.4, +est.relevo || 1.5);
 let txt = G.textoCaminhos(font, linhas, alt, {espacamento: (+est.esp || 0) / 100, alinhar: {centro: 'centro', esq: 'esq', dir: 'dir'}[est.alinhar]});
 if (!txt.length){ $('aviso').textContent = 'Essa fonte não tem esses caracteres.'; return }
 const L0 = G.limites(txt); txt = G.mover(txt, -(L0.x1 + L0.x2)/2, -(L0.y1 + L0.y2)/2);
 const L = G.limites(txt);
 let base = est.formato === 'contorno' ? G.semFuros(G.offset(txt, mar)) : G.retArred(L.x1 - mar, L.y1 - mar, L.x2 + mar, L.y2 + mar, Math.max(0, +est.raio || 0));
 const furoR = Math.max(1.5, (+est.furo || 4) / 2);
 if (TIPO === 'chaveiro' && est.argola !== 'nao'){
  const B = G.limites(base), rOut = furoR + 2.6;
  let cx, cy, ponte;
  if (est.argola === 'esq'){ cx = B.x1 - rOut*0.45; cy = (B.y1 + B.y2)/2; ponte = G.retArred(cx, cy - rOut*0.8, L.x1 + Math.min(L.w*0.3, mar + 2), cy + rOut*0.8, 0) }
  else { cx = (B.x1 + B.x2)/2; cy = B.y2 + rOut*0.45; ponte = G.retArred(cx - rOut*0.8, L.y2 - Math.min(L.h*0.3, mar + 2), cx + rOut*0.8, cy, 0) }
  base = G.bool('uniao', base, [...G.circulo(cx, cy, rOut), ...ponte]);
  base = G.semFuros(base);
  base = G.bool('menos', base, G.circulo(cx, cy, furoR));
 }
 if (TIPO === 'letreiro' && est.formato === 'ret' && est.furos){
  const B = G.limites(base), faixa = furoR*2 + 4;
  base = G.retArred(B.x1, B.y1, B.x2, B.y2 + faixa, Math.max(0, +est.raio || 0));
  const y = B.y2 + faixa/2, dx = Math.max(B.w*0.12, furoR + 4);
  base = G.bool('menos', base, [...G.circulo(B.x1 + dx, y, furoR), ...G.circulo(B.x2 - dx, y, furoR)]);
 }
 const geosB = [], geosT = [];
 if (est.modo === 'relevo'){
  const gb = G.extrudar(base, 0, bH), gt = G.extrudar(txt, bH, rel); if (gb) geosB.push(gb); if (gt) geosT.push(gt);
 } else {
  const p = Math.min(rel, bH - 0.4), g1 = G.extrudar(base, 0, bH - p), g2 = G.extrudar(G.bool('menos', base, txt), bH - p, p), gt = G.extrudar(txt, bH - p, p);
  [g1, g2].forEach(g => g && geosB.push(g)); if (gt) geosT.push(gt);
 }
 objs = [{nome: TIPO === 'chaveiro' ? 'Base do chaveiro' : 'Base do letreiro', cor: est.cor1, geos: geosB}, {nome: 'Letras', cor: est.cor2, geos: geosT}].filter(o => o.geos.length);
 vis.mostrar(objs);
 const m = G.medidas(objs);
 $('med').innerHTML = `<span>Largura <b>${m.x.toFixed(1)} mm</b></span><span>Altura <b>${m.y.toFixed(1)} mm</b></span><span>Espessura <b>${m.z.toFixed(1)} mm</b></span>`;
 const finos = alt < 6 && /Pacifico|Baloo|Fredoka/.test(est.fonte);
 $('aviso').textContent = m.x > 250 || m.y > 250 ? 'A peça passou de 25 cm: confira se cabe na mesa da sua impressora.' : finos ? 'Letras pequenas nessa fonte podem ficar finas demais para o bico 0,4 mm. Aumente a altura das letras.' : '';
 botoes();
}
function botoes(){ $('b3mf').disabled = !objs.length; $('bstl').disabled = !objs.length }
const nome = () => G.nomeArquivo((TIPO === 'chaveiro' ? 'chaveiro_' : 'letreiro_') + String(est.texto).split('\n')[0]);
$('b3mf').addEventListener('click', () => G.baixar3MF(objs, nome()));
$('bstl').addEventListener('click', () => G.baixarSTL(objs, nome()));
G.ligarBiblioteca({tipo: TIPO, vis, est: () => ({...est}), nome: () => (TIPO === 'chaveiro' ? 'Chaveiro ' : 'Letreiro ') + (String(est.texto).split('\n')[0].trim() || '')});
gerar();
