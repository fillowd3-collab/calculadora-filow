/* Gerador de QR Code 3D (placa ou chaveiro) — usa /assets/lib/qrcode.js (global qrcode) */
import * as G from './gerador3d.js?v=2';
const $ = id => document.getElementById(id);
const est = {tipo: 'link', link: 'https://www.instagram.com/filow.lab/', rede: '', senha: '', seg: 'WPA', zap: '', msg: '', tam: 40, base: 2, rel: 1, borda: 2, raio: 3, formato: 'placa', legenda: 'Escaneie', fonte: 'ArchivoBlack', modo: 'relevo', cor1: '#f2f2f2', cor2: '#1e1e1e'};
const salvo = await G.salvoDaURL('qrcode'); if (salvo) Object.assign(est, salvo);
window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
const liga = (id, k, conv = Number) => { const el = $(id); if (!el) return; el.value = est[k]; el.addEventListener('input', () => { est[k] = conv(el.value); agenda() }) };
['link','rede','senha','zap','msg','legenda','cor1','cor2'].forEach(k => liga(k, k, String)); ['tam','base','rel','borda','raio'].forEach(k => liga(k, k));
$('seg').addEventListener('change', () => { est.seg = $('seg').value; agenda() });
document.querySelectorAll('.seg[data-k]').forEach(s => { const k = s.dataset.k; const marca = () => s.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(est[k])));
 marca(); s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; est[k] = b.dataset.v; marca(); mostra(); agenda() }) });
function mostra(){ document.querySelectorAll('[data-t]').forEach(el => el.hidden = el.dataset.t !== est.tipo) }
mostra();
const escWifi = s => String(s).replace(/([\\;,:"])/g, '\\$1');
function conteudo(){
 if (est.tipo === 'wifi') return est.rede ? `WIFI:T:${est.seg === 'nopass' ? 'nopass' : est.seg};S:${escWifi(est.rede)};${est.seg === 'nopass' ? '' : 'P:' + escWifi(est.senha) + ';'};` : '';
 if (est.tipo === 'zap'){ const n = String(est.zap).replace(/\D/g, ''); if (!n) return ''; const num = n.length <= 11 ? '55' + n : n; return `https://wa.me/${num}${est.msg ? '?text=' + encodeURIComponent(est.msg) : ''}` }
 return String(est.link || '').trim();
}
const vis = G.cena($('tela')); let objs = [], tm = null, seq = 0;
function agenda(){ clearTimeout(tm); tm = setTimeout(gerar, 160) }
async function gerar(){
 const meu = ++seq, txt = conteudo(); $('aviso').textContent = '';
 if (!txt){ $('aviso').textContent = 'Preencha o conteúdo do QR code.'; objs = []; vis.mostrar([]); botoes(); return }
 const q = window.qrcode(0, 'M'); try { q.addData(txt); q.make() } catch(e){ $('aviso').textContent = 'Texto longo demais para um QR code.'; return }
 const n = q.getModuleCount(), lado = Math.max(15, +est.tam || 40), mod = lado / n, bord = Math.max(0, +est.borda || 0) * mod;
 const half = lado/2, mods = [];
 for (let r = 0; r < n; r++){ let c = 0; while (c < n){ if (!q.isDark(r, c)){ c++; continue } let e = c; while (e + 1 < n && q.isDark(r, e + 1)) e++;
  const x1 = -half + c*mod, x2 = -half + (e + 1)*mod, y2 = half - r*mod, y1 = y2 - mod; mods.push(...G.retArred(x1, y1, x2, y2, 0)); c = e + 1 } }
 const qr = G.uniao(mods);
 let x1 = -half - bord, x2 = half + bord, y1 = -half - bord, y2 = half + bord;
 let leg = []; const legT = String(est.legenda || '').trim();
 if (legT){ try { const f = await G.fonte(est.fonte); if (meu !== seq) return; const h = Math.max(4, lado * 0.09);
  let c = G.textoCaminhos(f, [legT], h); const L = G.limites(c); const esc = Math.min(1, (lado + 2*bord - 4) / L.w); if (esc < 1) c = G.textoCaminhos(f, [legT], h*esc);
  const L2 = G.limites(c); c = G.mover(c, -(L2.x1 + L2.x2)/2, (y1 - 2) - L2.y2); leg = c; y1 = G.limites(c).y1 - Math.max(2, bord) } catch(e){} }
 let base = G.retArred(x1, y1, x2, y2, Math.max(0, +est.raio || 0));
 if (est.formato === 'chaveiro'){ const fr = 2, rOut = fr + 2.6, cx = 0, cy = y2 + rOut*0.6;
  base = G.semFuros(G.bool('uniao', base, [...G.circulo(cx, cy, rOut), ...G.retArred(-rOut*0.8, y2 - 2, rOut*0.8, cy, 0)])); base = G.bool('menos', base, G.circulo(cx, cy, fr)) }
 const desenho = leg.length ? G.uniao([...qr, ...leg]) : qr, bH = Math.max(1, +est.base || 2), rel = Math.max(0.4, +est.rel || 1);
 const gb = [], gt = [];
 if (est.modo === 'relevo'){ const a = G.extrudar(base, 0, bH), b = G.extrudar(desenho, bH, rel); a && gb.push(a); b && gt.push(b) }
 else { const p = Math.min(rel, bH - 0.4), a = G.extrudar(base, 0, bH - p), b = G.extrudar(G.bool('menos', base, desenho), bH - p, p), c = G.extrudar(desenho, bH - p, p); a && gb.push(a); b && gb.push(b); c && gt.push(c) }
 objs = [{nome: 'Base', cor: est.cor1, geos: gb}, {nome: 'QR code', cor: est.cor2, geos: gt}].filter(o => o.geos.length);
 vis.mostrar(objs);
 const m = G.medidas(objs);
 $('med').innerHTML = `<span>Largura <b>${m.x.toFixed(1)} mm</b></span><span>Altura <b>${m.y.toFixed(1)} mm</b></span><span>Espessura <b>${m.z.toFixed(1)} mm</b></span><span>Módulo <b>${mod.toFixed(2)} mm</b> (${n}×${n})</span>`;
 $('aviso').textContent = mod < 1.2 ? `Cada quadradinho ficou com ${mod.toFixed(2)} mm: pequeno demais para ler bem impresso. Aumente o tamanho para pelo menos ${Math.ceil(n*1.2)} mm ou encurte o conteúdo.` : '';
 botoes();
}
function botoes(){ $('b3mf').disabled = !objs.length; $('bstl').disabled = !objs.length }
$('b3mf').addEventListener('click', () => G.baixar3MF(objs, 'qrcode_filow'));
$('bstl').addEventListener('click', () => G.baixarSTL(objs, 'qrcode_filow'));
G.ligarBiblioteca({tipo: 'qrcode', vis, est: () => ({...est}), nome: () => 'QR Code ' + ({link: 'link', zap: 'WhatsApp', wifi: 'Wi-Fi ' + (est.rede || '')}[est.tipo] || '').trim()});
gerar();
