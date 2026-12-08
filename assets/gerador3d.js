/* Motor 3D dos geradores da Filow (chaveiro, letreiro, QR code, caixas)
   Tudo roda no navegador: texto → contornos (opentype) → polígonos limpos (Clipper)
   → peças extrudadas (three.js) → arquivo 3MF/STL para o fatiador.
   Requer, antes deste módulo: /assets/lib/clipper.js (ClipperLib global) e /assets/zip3mf.js (Zip3MF global). */
import * as THREE from './lib/three/three.module.js';
import { OrbitControls } from './lib/three/OrbitControls.js';
import opentype from './lib/opentype.module.js';
import * as BIB from './bib.js?v=1';

export { THREE };
const CL = window.ClipperLib, ESC = 1000; // Clipper trabalha com inteiros: 1 mm = 1000

/* ---------- fontes ---------- */
export const FONTES = [
 {id:'ArchivoBlack', nome:'Archivo Black (grossa)', arq:'ArchivoBlack-Regular.ttf'},
 {id:'Fredoka', nome:'Fredoka (arredondada)', arq:'Fredoka.ttf'},
 {id:'Baloo2', nome:'Baloo (divertida)', arq:'Baloo2.ttf'},
 {id:'BebasNeue', nome:'Bebas Neue (alta)', arq:'BebasNeue-Regular.ttf'},
 {id:'RubikMonoOne', nome:'Rubik Mono (bloco)', arq:'RubikMonoOne-Regular.ttf'},
 {id:'Pacifico', nome:'Pacifico (cursiva)', arq:'Pacifico-Regular.ttf'}];
const cacheFonte = {};
export async function fonte(id){
 if (cacheFonte[id]) return cacheFonte[id];
 const f = FONTES.find(x => x.id === id) || FONTES[0];
 cacheFonte[id] = fetch('/assets/lib/fontes/' + f.arq).then(r => { if (!r.ok) throw new Error('fonte'); return r.arrayBuffer() }).then(b => opentype.parse(b));
 return cacheFonte[id];
}

/* ---------- texto → anéis de pontos (mm) ---------- */
function achata(cmds, passos){
 const aneis = []; let a = null, x = 0, y = 0;
 for (const c of cmds){
  if (c.type === 'M'){ if (a && a.length > 2) aneis.push(a); a = [[c.x, c.y]]; x = c.x; y = c.y }
  else if (c.type === 'L'){ a.push([c.x, c.y]); x = c.x; y = c.y }
  else if (c.type === 'Q'){ for (let i = 1; i <= passos; i++){ const t = i/passos, u = 1-t; a.push([u*u*x+2*u*t*c.x1+t*t*c.x, u*u*y+2*u*t*c.y1+t*t*c.y]) } x = c.x; y = c.y }
  else if (c.type === 'C'){ for (let i = 1; i <= passos; i++){ const t = i/passos, u = 1-t; a.push([u*u*u*x+3*u*u*t*c.x1+3*u*t*t*c.x2+t*t*t*c.x, u*u*u*y+3*u*u*t*c.y1+3*u*t*t*c.y2+t*t*t*c.y]) } x = c.x; y = c.y }
  else if (c.type === 'Z'){ if (a && a.length > 2) aneis.push(a); a = null }
 }
 if (a && a.length > 2) aneis.push(a);
 return aneis;
}
/* linhas de texto: altura = altura das maiúsculas em mm; devolve caminhos Clipper já unidos */
export function textoCaminhos(font, linhas, altura, opc = {}){
 const em = font.unitsPerEm, cap = (font.tables.os2 && font.tables.os2.sCapHeight) || font.charToGlyph('H').getBoundingBox().y2 || em*0.7;
 const tam = altura * em / cap, entre = altura * (opc.entrelinha || 1.45), esp = opc.espacamento || 0;
 const todos = []; const larg = [];
 linhas.forEach((ln, i) => {
  const p = font.getPath(ln, 0, i * entre, tam, {kerning: true, letterSpacing: esp});
  const bb = p.getBoundingBox(); larg.push([bb.x1, bb.x2]);
  todos.push(achata(p.commands, 6));
 });
 const maxL = Math.max(...larg.map(([a, b]) => b - a), 0);
 const cam = [];
 todos.forEach((aneis, i) => {
  const [x1, x2] = larg[i], w = x2 - x1;
  const dx = opc.alinhar === 'esq' ? -x1 : opc.alinhar === 'dir' ? maxL - x2 : (maxL - w) / 2 - x1;
  for (const a of aneis) cam.push(a.map(([x, y]) => ({X: Math.round((x + dx) * ESC), Y: Math.round(-y * ESC)})));
 });
 return uniao(cam, CL.PolyFillType.pftNonZero);
}

/* ---------- operações de polígonos ---------- */
export function uniao(caminhos, regra = CL.PolyFillType.pftNonZero){
 const c = new CL.Clipper(); c.AddPaths(caminhos, CL.PolyType.ptSubject, true);
 const r = new CL.Paths(); c.Execute(CL.ClipType.ctUnion, r, regra, regra); return r;
}
export function bool(tipo, a, b){
 const c = new CL.Clipper(); c.AddPaths(a, CL.PolyType.ptSubject, true); c.AddPaths(b, CL.PolyType.ptClip, true);
 const r = new CL.Paths(); const T = {uniao: CL.ClipType.ctUnion, menos: CL.ClipType.ctDifference, inter: CL.ClipType.ctIntersection}[tipo];
 c.Execute(T, r, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero); return r;
}
export function offset(caminhos, mm, redondo = true){
 const o = new CL.ClipperOffset(2, 0.08 * ESC); o.AddPaths(caminhos, redondo ? CL.JoinType.jtRound : CL.JoinType.jtMiter, CL.EndType.etClosedPolygon);
 const r = new CL.Paths(); o.Execute(r, mm * ESC); return r;
}
/* só os contornos externos (tapa os buracos): bom para a base */
export function semFuros(caminhos){ return uniao(caminhos).filter(p => CL.Clipper.Orientation(p)) }
export function limites(caminhos){
 let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
 for (const p of caminhos) for (const q of p){ if (q.X < x1) x1 = q.X; if (q.X > x2) x2 = q.X; if (q.Y < y1) y1 = q.Y; if (q.Y > y2) y2 = q.Y }
 return {x1: x1/ESC, y1: y1/ESC, x2: x2/ESC, y2: y2/ESC, w: (x2-x1)/ESC, h: (y2-y1)/ESC};
}
export function mover(caminhos, dx, dy){ return caminhos.map(p => p.map(q => ({X: q.X + Math.round(dx*ESC), Y: q.Y + Math.round(dy*ESC)}))) }
export function circulo(cx, cy, r, n = 64){ const p = []; for (let i = 0; i < n; i++){ const a = i/n*Math.PI*2; p.push({X: Math.round((cx + Math.cos(a)*r)*ESC), Y: Math.round((cy + Math.sin(a)*r)*ESC)}) } return [p] }
export function retArred(x1, y1, x2, y2, r, n = 10){
 r = Math.max(0, Math.min(r, (x2-x1)/2, (y2-y1)/2)); if (r < 0.01) return [[{X:x1*ESC,Y:y1*ESC},{X:x2*ESC,Y:y1*ESC},{X:x2*ESC,Y:y2*ESC},{X:x1*ESC,Y:y2*ESC}].map(q=>({X:Math.round(q.X),Y:Math.round(q.Y)}))];
 const p = [], cs = [[x2-r, y1+r, -90], [x2-r, y2-r, 0], [x1+r, y2-r, 90], [x1+r, y1+r, 180]];
 for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++){ const a = (a0 + i*90/n) * Math.PI/180; p.push({X: Math.round((cx + Math.cos(a)*r)*ESC), Y: Math.round((cy + Math.sin(a)*r)*ESC)}) }
 return [p];
}

/* ---------- polígonos → peças 3D ---------- */
function formas(caminhos){
 const c = new CL.Clipper(); c.AddPaths(caminhos, CL.PolyType.ptSubject, true);
 const arv = new CL.PolyTree(); c.Execute(CL.ClipType.ctUnion, arv, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
 const out = [], v = p => p.map(q => new THREE.Vector2(q.X/ESC, q.Y/ESC));
 const visita = no => { for (const ext of no.Childs()){ const s = new THREE.Shape(v(ext.Contour())); for (const furo of ext.Childs()){ s.holes.push(new THREE.Path(v(furo.Contour()))); visita(furo) } out.push(s) } };
 visita(arv); return out;
}
export function extrudar(caminhos, z0, altura){
 const sh = formas(caminhos); if (!sh.length || altura <= 0) return null;
 const g = new THREE.ExtrudeGeometry(sh, {depth: altura, bevelEnabled: false, curveSegments: 1});
 g.translate(0, 0, z0); return g;
}
export function caixa(x1, y1, z1, x2, y2, z2){ const g = new THREE.BoxGeometry(x2-x1, y2-y1, z2-z1); g.translate((x1+x2)/2, (y1+y2)/2, (z1+z2)/2); return g }

/* ---------- cena de pré-visualização ---------- */
export function cena(el){
 const r = new THREE.WebGLRenderer({antialias: true, alpha: true}); r.setPixelRatio(Math.min(2, devicePixelRatio));
 el.appendChild(r.domElement);
 const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 5000); cam.up.set(0, 0, 1);
 sc.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.6)); const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(80, -120, 200); sc.add(d);
 const ct = new OrbitControls(cam, r.domElement); ct.enableDamping = true;
 const grupo = new THREE.Group(); sc.add(grupo); let grade = null;
 function tam(){ const w = el.clientWidth || 300, h = el.clientHeight || 300; r.setSize(w, h, false); cam.aspect = w/h; cam.updateProjectionMatrix() }
 new ResizeObserver(tam).observe(el); tam();
 (function loop(){ ct.update(); r.render(sc, cam); requestAnimationFrame(loop) })();
 let primeira = true;
 return {
  mostrar(objs){
   for (const m of [...grupo.children]){ m.geometry.dispose(); grupo.remove(m) }
   for (const o of objs) for (const g of o.geos) grupo.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: o.cor || '#e8e9ea', roughness: .55, metalness: .05})));
   const b = new THREE.Box3().setFromObject(grupo); if (b.isEmpty()) return;
   const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), m = Math.max(s.x, s.y, s.z, 10);
   if (grade) sc.remove(grade); grade = new THREE.GridHelper(Math.ceil(m*1.6/10)*10, Math.ceil(m*1.6/10), 0x2a3a33, 0x1a2420); grade.rotation.x = Math.PI/2; grade.position.set(c.x, c.y, b.min.z - .01); sc.add(grade);
   if (primeira){ primeira = false; const k = 1/Math.min(1, Math.max(.45, cam.aspect)); cam.position.set(c.x + m*0.35*k, c.y - m*1.25*k, c.z + m*1.1*k); ct.target.copy(c) }
   ct.target.copy(c);
  },
  recentrar(){ primeira = true },
  foto(L = 360, A = 270){ ct.update(); r.render(sc, cam); const src = r.domElement, cv = document.createElement('canvas'); cv.width = L; cv.height = A; const x = cv.getContext('2d');
   x.fillStyle = '#0e1512'; x.fillRect(0, 0, L, A); const k = Math.max(L/src.width, A/src.height), w = src.width*k, h = src.height*k; x.drawImage(src, (L - w)/2, (A - h)/2, w, h); return cv.toDataURL('image/jpeg', 0.72) }
 };
}

/* ---------- exportar ---------- */
function malha(geos){
 const pos = [], idx = [], mapa = new Map();
 for (const g0 of geos){ const g = g0.index ? g0.toNonIndexed() : g0, a = g.attributes.position;
  for (let i = 0; i < a.count; i += 3){ const t = [];
   for (let k = 0; k < 3; k++){ const x = a.getX(i+k), y = a.getY(i+k), z = a.getZ(i+k), ch = x.toFixed(4) + ',' + y.toFixed(4) + ',' + z.toFixed(4);
    let n = mapa.get(ch); if (n === undefined){ n = pos.length/3; mapa.set(ch, n); pos.push(x, y, z) } t.push(n) }
   if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) idx.push(...t) } }
 return {pos, idx};
}
export function medidas(objs){ const b = new THREE.Box3(); for (const o of objs) for (const g of o.geos){ g.computeBoundingBox(); b.union(g.boundingBox) } const s = b.getSize(new THREE.Vector3()); return {x: s.x, y: s.y, z: s.z, b} }
export async function baixar3MF(objs, nomeArq){
 const {b} = medidas(objs), dx = 100 - (b.min.x + b.max.x)/2, dy = 100 - (b.min.y + b.max.y)/2, dz = -b.min.z;
 let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">\n<metadata name="Application">Ferramentas Filow</metadata>\n<resources>\n';
 const itens = [];
 objs.forEach((o, i) => { const {pos, idx} = malha(o.geos); if (!idx.length) return; const id = i + 1;
  const vs = []; for (let k = 0; k < pos.length; k += 3) vs.push(`<vertex x="${(pos[k]+dx).toFixed(4)}" y="${(pos[k+1]+dy).toFixed(4)}" z="${(pos[k+2]+dz).toFixed(4)}"/>`);
  const ts = []; for (let k = 0; k < idx.length; k += 3) ts.push(`<triangle v1="${idx[k]}" v2="${idx[k+1]}" v3="${idx[k+2]}"/>`);
  xml += `<object id="${id}" name="${(o.nome||'Peça').replace(/[<&"]/g,'')}" type="model"><mesh><vertices>${vs.join('')}</vertices><triangles>${ts.join('')}</triangles></mesh></object>\n`; itens.push(id) });
 xml += '</resources>\n<build>' + itens.map(id => `<item objectid="${id}"/>`).join('') + '</build>\n</model>';
 const ct = '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>';
 const rels = '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>';
 const Z = window.Zip3MF, ents = [await Z.entrada('[Content_Types].xml', ct), await Z.entrada('_rels/.rels', rels), await Z.entrada('3D/3dmodel.model', xml)];
 salvar(Z.gravar(ents), nomeArq + '.3mf');
}
export function baixarSTL(objs, nomeArq){
 const geos = objs.flatMap(o => o.geos), {pos, idx} = malha(geos), {b} = medidas(objs), n = idx.length/3;
 const buf = new ArrayBuffer(84 + n*50), dv = new DataView(buf); dv.setUint32(80, n, true); let o = 84;
 const P = k => [pos[k*3] - b.min.x, pos[k*3+1] - b.min.y, pos[k*3+2] - b.min.z];
 for (let t = 0; t < idx.length; t += 3){ const a = P(idx[t]), b2 = P(idx[t+1]), c = P(idx[t+2]);
  const u = [b2[0]-a[0], b2[1]-a[1], b2[2]-a[2]], v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]]; let nx = u[1]*v[2]-u[2]*v[1], ny = u[2]*v[0]-u[0]*v[2], nz = u[0]*v[1]-u[1]*v[0]; const l = Math.hypot(nx, ny, nz) || 1;
  for (const q of [nx/l, ny/l, nz/l, ...a, ...b2, ...c]){ dv.setFloat32(o, q, true); o += 4 } dv.setUint16(o, 0, true); o += 2 }
 salvar(new Blob([buf], {type: 'model/stl'}), nomeArq + '.stl');
}
function salvar(blob, nome){ const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000) }
export const nomeArquivo = s => (String(s || 'peca').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_').slice(0, 40) || 'peca');

/* ---------- biblioteca (Minha oficina) ---------- */
let idBib = null;
export async function salvoDaURL(tipo){
 const id = new URLSearchParams(location.search).get('b'); if (!id) return null;
 try { const it = await BIB.obter(id); if (it && it.tipo === tipo){ idBib = it.id; return it.dados } } catch(e){ console.warn(e) }
 return null;
}
export function ligarBiblioteca({tipo, vis, est, nome}){
 const bts = document.querySelector('.vis3d .bts'); if (!bts) return;
 const b = document.createElement('button'); b.type = 'button'; b.className = 'bx2'; b.id = 'bbib';
 const ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
 const rot = () => b.innerHTML = ICO + (idBib ? 'Atualizar na biblioteca' : 'Salvar na biblioteca');
 rot(); bts.appendChild(b);
 const msg = document.createElement('p'); msg.className = 'bibmsg'; msg.setAttribute('role', 'status'); bts.after(msg);
 b.addEventListener('click', async () => {
  const c = window.FilowConta;
  if (!c || !c.usuario){ msg.innerHTML = 'A biblioteca é da <b>Minha oficina</b>: entre ou crie uma conta grátis para guardar seus projetos.'; if (c) c.abrir('criar'); return }
  b.disabled = true; msg.textContent = 'Salvando…';
  try {
   const novo = !idBib;
   idBib = await BIB.salvar({id: idBib, tipo, nome: nome(), dados: est(), foto: vis.foto()});
   if (novo){ const u = new URL(location.href); u.searchParams.set('b', idBib); history.replaceState(null, '', u) }
   rot(); msg.innerHTML = (novo ? 'Guardado na sua biblioteca ✓' : 'Atualizado ✓') + ' <a href="/biblioteca/">Ver biblioteca</a>';
  } catch(e){ console.error(e); msg.textContent = /Limite/.test(e.message || '') ? 'Sua biblioteca chegou a 300 projetos. Apague alguns para guardar novos.' : 'Não foi possível salvar agora. Tente de novo.' }
  b.disabled = false;
 });
}
