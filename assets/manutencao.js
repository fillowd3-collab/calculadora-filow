/* Manutenção por pontos fixos (Ferramentas Filow)
   Cada tarefa vence em múltiplos do seu intervalo (50 h, 100 h, 150 h…).
   Registro por impressora em dados_usuario.manutencao:
   { [idImpressora]: { resp:'sim'|'nao', t:{ [idTarefa]: { base:k, c:{ [k]:'f'|'n' }, ult:{h,em} } } } }
   base = até qual ponto tudo foi feito (resposta "fiz tudo certo até agora" ou "fiz agora").
   c[k] = resposta do ponto k (k × intervalo horas): 'f' feito, 'n' não feito. */
(function(){
const num=v=>parseFloat(String(v).replace(',','.'))||0;

function perfil(nome){const n=String(nome||'').toLowerCase();
 const bambu=/bambu|\b(x1|p1s|p1p|p2s|a1|h2d|h2s|h2c|x2d|a2l)\b/.test(n);
 const carbono=/\b(x1|x1c|x1e|p1s|p1p|p2s)\b/.test(n)||/x1 ?carbon/.test(n);
 const a1=/\ba1\b|a1 mini|a2l/.test(n);
 const h2=/\bh2[dsc]\b|\bx2d\b/.test(n);
 const fechada=/x1|p1s|p2s|h2[dsc]|x2d|k1|k2|q1|q2|x-plus|x-max|creator|centauri carbon|kobra s1|u1|zr/.test(n)&&!/p1p/.test(n);
 const multicor=/ams|multicor|a1|p1s|p2s|x1|h2|x2d|ad5x|creator|u1|zr|kobra 3|kobra s1|kobra x|k1c|k2|centauri|\bhi\b|q2/.test(n);
 const klipper=!bambu&&/creality|elegoo|anycubic|qidi|flashforge|snapmaker|wondermaker|k1|k2|centauri|kobra|ad5x|creator|u1/.test(n);
 const fam=bambu?(carbono?'Bambu Lab com hastes de carbono (X1 / P1 / P2S)':a1?'Bambu Lab série A (guias de aço)':h2?'Bambu Lab série H / X2D':'Bambu Lab'):klipper?'Impressora FDM (Klipper)':'Impressora FDM';
 return {bambu,carbono,a1,h2,fechada,multicor,fam}}

function tarefas(p){return [
 {id:'mesa',i:'bed',n:'Limpar a mesa de impressão',d:'Lave a placa com água e detergente neutro; entre impressões, passe álcool isopropílico. Não encoste os dedos na área de impressão.',h:50},
 {id:'bicofora',i:'noz',n:'Limpar o bico por fora',d:'Com o bico quente (cerca de 200 °C), escove com escova de latão para tirar resíduo queimado. Nunca use escova de aço.',h:50},
 ...(p.carbono?[{id:'carbono',i:'rod',n:'Limpar as hastes de carbono do eixo X',d:'Passe pano sem fiapos com álcool isopropílico. NÃO use óleo nem graxa nas hastes de carbono.',h:100}]:[]),
 ...(p.a1?[{id:'guiasaco',i:'oil',n:'Limpar e lubrificar as guias de aço (X e Y)',d:'Limpe as guias com pano e aplique óleo leve, deslizando o carro e a mesa para espalhar. A própria A1 costuma avisar perto de 150 h.',h:150}]:[]),
 {id:'correias',i:'belt',n:'Conferir a tensão das correias',d:p.bambu?'Rode a calibração da impressora; se ela avisar ou aparecerem marcas na peça, ajuste a tensão como no wiki da Bambu Lab.':'Correias devem estar firmes, sem folga. Com folga aparecem degraus e camadas desalinhadas.',h:200},
 {id:'coldpull',i:'noz',n:'Limpeza interna do bico (cold pull)',d:'Faça puxadas a frio para tirar resíduos de dentro do bico e evitar entupimento. Faça antes se notar falta de extrusão.',h:250},
 ...(p.a1?[]:[{id:'guias',i:'oil',n:p.carbono?'Limpar e lubrificar as guias do eixo Y':'Limpar e lubrificar guias e eixos',d:p.carbono?'Limpe as guias de aço do eixo Y e aplique uma gota de óleo leve. Não lubrifique as hastes de carbono.':'Limpe as guias e eixos com pano e aplique lubrificante leve indicado pelo fabricante.',h:300}]),
 {id:'extrusora',i:'gear',n:'Limpar as engrenagens da extrusora',d:'Tire o pó de filamento das engrenagens com escova pequena ou ar comprimido.',h:300},
 {id:'ventoinhas',i:'fan',n:'Limpar ventoinhas e retirar poeira',d:'Ventoinha da peça, do hotend e da placa: tire a poeira com ar comprimido ou pincel, com a impressora desligada.',h:300},
 {id:'firmware',i:'chip',n:'Atualizar o firmware e o fatiador',d:'Atualizações corrigem falhas e melhoram calibrações. Atualize com a impressora parada.',h:300},
 ...(p.bambu?[{id:'wiper',i:'brush',n:'Conferir o limpador do bico (wiper)',d:'Veja se a borracha/escova que limpa o bico não está rasgada ou cheia de resíduo. Troque se estiver danificada.',h:300}]:[]),
 ...(p.multicor?[{id:'multicor',i:'box',n:'Limpar o sistema multicor e trocar a sílica',d:'Tire o pó de filamento das entradas e engrenagens do AMS / sistema de cores e troque ou seque a sílica para manter o filamento seco.',h:300}]:[]),
 {id:'fusoz',i:'screw',n:'Limpar e lubrificar o fuso do eixo Z',d:'Tire a poeira e os restos de plástico, aplique uma camada fina de graxa e suba e desça a mesa para espalhar.',h:500},
 {id:'ptfe',i:'tube',n:'Conferir o tubo PTFE e os engates',d:'Veja se o tubo não está amassado, gasto ou escapando do engate. Troque se houver atrito ou falhas na alimentação.',h:500},
 {id:'parafusos',i:'bolt',n:'Conferir parafusos e cabos',d:'Reaperte parafusos da estrutura e da mesa e veja se nenhum cabo está esticado, roçando ou com mau contato.',h:500},
 ...(p.fechada?[{id:'filtro',i:'filter',n:'Trocar o filtro de ar (carvão ativado)',d:'Com uso de ~8 h por dia, a Bambu Lab recomenda trocar a cada 3 meses; em produção, todo mês. Com ABS/ASA o filtro satura antes.',h:700}]:[]),
 {id:'bico',i:'noz',n:'Trocar o bico',d:'Bico de latão gasta: ~800 a 1.500 h com PLA/PETG, mas só 100 a 300 h com filamento com fibra (aí use bico de aço endurecido).',h:1000},
 {id:'mesatroca',i:'bed',n:'Avaliar a troca da placa de impressão',d:'Placas PEI duram em média 1.500 a 2.500 h. Troque se a peça parar de grudar mesmo com a placa limpa.',h:2000},
 {id:'correiastroca',i:'belt',n:'Avaliar a troca das correias',d:'Correias costumam durar milhares de horas. Troque se estiverem desfiando, com dentes gastos ou rachadas.',h:4000}]}

/* converte o formato antigo ({h,em} / {nao}) para o novo */
function normaliza(r){if(!r||typeof r!=='object')return {t:{}};if(r.t)return r;
 const n={t:{}};for(const [id,v] of Object.entries(r)){if(!v||typeof v!=='object')continue;n.t[id]=v.nao?{c:{}}:{base:0,c:{},ult:{h:num(v.h),em:v.em},_hAnt:num(v.h)}}return n}

/* situação de uma tarefa numa impressora com H horas */
function avalia(t,H,rt,resp){rt=rt||{};const K=Math.floor(H/t.h);let base=num(rt.base);
 if(rt._hAnt!==undefined)base=Math.max(base,Math.floor(rt._hAnt/t.h));
 const c=rt.c||{},est=k=>k<=base?'f':(c[k]||'?');
 const atual=K>=1?est(K):'f';
 const pend=K>=1&&atual!=='f';
 const naoFeitos=[],semResp=[];for(let k=base+1;k<K;k++){const e=est(k);if(e==='n')naoFeitos.push(k);else if(e==='?')semResp.push(k)}
 const prox=(K+1)*t.h,falta=prox-H,adiant=c[K+1]==='f';
 const st=pend?'pendente':(!adiant&&falta<=t.h*.15)?'breve':'emdia';
 return {t,K,base,pend,atual,st,prox,falta,adiant,naoFeitos,semResp:resp==='nao'?semResp:[],est,ponto:K*t.h}}

/* precisa da pergunta inicial? (horas acima do menor intervalo e ainda sem resposta) */
const precisaPergunta=(H,ri,ts)=>!ri.resp&&H>=Math.min(...ts.map(t=>t.h))&&!Object.keys(ri.t||{}).length;

function resumo(imps,reg){const out=[];for(const imp of imps||[]){const H=num(imp.usadas),ts=tarefas(perfil(imp.nome)),ri=normaliza((reg||{})[imp.id]);
 if(precisaPergunta(H,ri,ts)){out.push({imp,pergunta:true,itens:[]});continue}
 const itens=ts.map(t=>avalia(t,H,ri.t[t.id],ri.resp)).filter(a=>a.pend);if(itens.length)out.push({imp,pergunta:false,itens})}
 return out}


/* ---- guias oficiais de cada fabricante (link "Como fazer") ---- */
const BW='https://wiki.bambulab.com/en/';
function guia(nome,id){const n=String(nome||'').toLowerCase();let fab='',g='',T={};
 if(/bambu|\b(x1|p1s|p1p|p2s|a1|h2d|h2s|h2c|x2d|a2l)\b/.test(n)){fab='Bambu Lab';
  const x1=/\bx1/.test(n),p1=/\bp1[sp]\b/.test(n),p2=/\bp2s\b/.test(n),am=/a1 ?mini/.test(n),a1=!am&&/\ba1\b/.test(n),h2d=/\bh2d\b/.test(n),h2s=/\bh2s\b/.test(n),h2c=/\bh2c\b/.test(n),x2d=/\bx2d\b/.test(n);
  g=BW+(x1?'x1/maintenance/basic-maintenance':p1?'p1/maintenance/p1p-maintenance':p2?'p2s/maintenance/period-maintenance':am?'a1-mini/maintenance/period-maintenance':a1?'a1/maintenance/basic-maintenance':h2d?'h2/maintenance/period-maintenance':h2s?'h2s/maintenance/period-maintenance':h2c?'h2c/maintenance/period-maintenance':x2d?'x2d/maintenance/periodic-maintenance':'general/maintenance');
  const xp=x1||p1||p2,h2=h2d||h2c;
  T={mesa:BW+'filament-acc/acc/pei-plate-clean-guide',mesatroca:BW+'filament-acc/acc/plates',carbono:BW+'general/carbon-rods-clearance',fusoz:BW+'general/lead-screws-lubrication',
   ptfe:BW+'filament-acc/acc/replacing-the-pneumatic-connector',multicor:BW+'ams/maintenance/basic-maintenance',
   correias:xp?BW+'x1/maintenance/belt-tension':a1?BW+'a1/maintenance/belt_tension':am?BW+'A1-mini/maintenance/belt_tension':h2s?BW+'h2s/maintenance/belt-tension':'',
   coldpull:x1?BW+'x1/maintenance/what-is-cold-pull-and-how-to-perform-it':p1||p2?BW+'p1/manual/p1s-cold-pull':h2?BW+'h2/maintenance/nozzl-cold-pull-maintenance-and-cleaning':h2s?BW+'h2s/maintenance/nozzle-cold-pull-maintenance-and-cleaning':BW+'knowledge-sharing/how_to_avoid_nozzle_clogs',
   bicofora:xp?BW+'x1/troubleshooting/nozzle-clog':h2?BW+'h2/troubleshooting/unclogging':'',
   extrusora:xp?BW+'p1/maintenance/extruder-cleaning-guide':'',wiper:xp?BW+'x1/maintenance/replace-nozzle-wiper':'',filtro:x1||p1?BW+'x1/maintenance/replace-carbon-filter':'',
   bico:xp?BW+'x1/maintenance/replace-hotend':a1?BW+'a1/maintenance/replace-hotend':h2?BW+'h2/maintenance/replace-hotend':''}}
 else if(/flashforge|ad5x|creator|adventurer/.test(n)){fab='Flashforge';const FF='https://wiki.flashforge.com/en/';
  if(/creator/.test(n)){const C=FF+'creator-series/creator-5-series/';g=C+'maintenance/clean-and-lubricate-the-x-axis-linear-shaft';T={coldpull:C+'maintenance/nozzle-cold-pull-cleaning',guias:C+'maintenance/clean-and-lubricate-the-x-axis-linear-shaft',mesa:C+'manual/printing-on-the-build-plate',mesatroca:C+'manual/printing-on-the-build-plate'}}
  else if(/ad5x/.test(n)){g=FF+'ad5x/maintenance';T={mesa:FF+'ad5x/manual/printing_on_the_build_plate',mesatroca:FF+'ad5x/manual/printing_on_the_build_plate'}}
  else{g=FF+'adventurer-series/maintenance';T={guias:FF+'adventurer-series/maintenance/linear_guide_Maintenance_for_AD5M_Series'}}}
 else if(/creality|\bk1|\bk2|ender|sparkx|\bhi\b/.test(n)){fab='Creality';const CR='https://wiki.creality.com/en/';
  if(/k2 ?plus/.test(n)){g=CR+'k2-flagship-series/k2-plus/maintenance-tips';T={guias:CR+'k2-flagship-series/k2-plus/clean-x-axis-guide-rail'}}
  else if(/k2 ?pro/.test(n)){g=CR+'k2-flagship-series/k2/maintenance-tips';T={guias:CR+'k2-flagship-series/k2-pro/motion-mechanism-lubrication',fusoz:CR+'k2-flagship-series/k2-pro/motion-mechanism-lubrication'}}
  else if(/\bk2\b/.test(n))g=CR+'k2-flagship-series/k2/maintenance-tips';
  else if(/k1c/.test(n))g=CR+'k1-flagship-series/k1c/maintenance-tips';
  else if(/\bk1\b/.test(n))g=CR+'k1-flagship-series/k1/maintenance';
  else g='https://wiki.creality.com/en/home'}
 else if(/anycubic|kobra/.test(n)){fab='Anycubic';const AC='https://wiki.anycubic.com/en/fdm-3d-printer/';
  g=/kobra ?4/.test(n)?AC+'kobra-4/maintenance-recommendations':/kobra ?s1 ?max/.test(n)?AC+'kobra-s1-max-combo/maintenance-recommendations':/kobra ?s1/.test(n)?AC+'kobra-s1-combo/maintenance-recommendations':/kobra ?3/.test(n)?AC+'kobra-3-combo/maintenance-recommendations':'https://wiki.anycubic.com/en/home'}
 else if(/elegoo|centauri/.test(n)){fab='Elegoo';g=/carbon ?2|centauri ?2/.test(n)?'https://wiki.elegoo.com/en/centauri-carbon-2-combo':'https://wiki.elegoo.com/en/Centauri-carbon'}
 else if(/snapmaker|\bu1\b/.test(n)){fab='Snapmaker';const SM='https://wiki.snapmaker.com/en/snapmaker_u1';g=SM+'/troubleshooting/Core_Components_Maintenance_Guide';T={mesa:SM+'/PEI_steel_sheet_cleaning',mesatroca:SM+'/PEI_steel_sheet_cleaning',correias:SM,coldpull:SM,extrusora:SM}}
 else if(/qidi|q1 ?pro|\bq2|x-plus|x-max|plus ?[45]|max ?4/.test(n)){fab='Qidi';const QD='https://wiki.qidi3d.com/en/';
  g=/x-plus ?4|plus ?4/.test(n)?QD+'X-Plus4/Manual/Maintenance-Manual':/\bq2/.test(n)?QD+'Q2/Maintenance-Manual':/q1/.test(n)?QD+'Q1-Pro':QD+'home';T={mesa:QD+'Memo/build-plate-clean-guide',mesatroca:QD+'Memo/build-plate-clean-guide'}}
 if(!fab)return {url:'https://help.prusa3d.com/article/regular-printer-maintenance-mk3-5-s_727198',rot:'Guia geral de manutenção (Prusa)'};
 const u=T[id]||g;return {url:u,rot:T[id]?`Como fazer: guia oficial ${fab}`:`Guia de manutenção ${fab}`}}

window.FilowManut={perfil,tarefas,normaliza,avalia,precisaPergunta,resumo,num,guia};

/* ---- alerta fixo em todas as páginas ---- */
const naPagina=/^\/manutencao\/?/.test(location.pathname);
function estilo(){if(document.getElementById('fmEst'))return;const s=document.createElement('style');s.id='fmEst';s.textContent=`
.fm-badge{margin-left:auto;min-width:20px;height:20px;border-radius:999px;background:#ff5a4a;color:#fff;font:800 11.5px/20px Manrope,system-ui,sans-serif;text-align:center;padding:0 6px;box-shadow:0 0 0 3px #ff5a4a33;animation:fmPulso 2s infinite}
.lado a.it .fm-badge+.tag{display:none}
@keyframes fmPulso{0%,100%{box-shadow:0 0 0 3px #ff5a4a33}50%{box-shadow:0 0 0 6px #ff5a4a11}}
.fm-aviso{position:fixed;right:18px;bottom:18px;z-index:60;width:min(380px,calc(100vw - 36px));background:#15171a;color:#eef0ee;border:1px solid #ff5a4a66;border-left:4px solid #ff5a4a;border-radius:14px;padding:14px 16px 14px 14px;box-shadow:0 18px 40px -12px #000c;font:14px/1.45 Manrope,system-ui,sans-serif;display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:12px;align-items:start}
.fm-aviso .ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:#ff5a4a22;color:#ff7a6a}.fm-aviso .ic svg{width:20px;height:20px}
.fm-aviso b{display:block;font-size:15px;margin-bottom:2px}.fm-aviso ul{margin:4px 0 8px;padding-left:18px;color:#c9ccca}.fm-aviso li{margin:2px 0}
.fm-aviso a.ver{display:inline-flex;align-items:center;min-height:38px;padding:0 14px;border-radius:10px;background:#00e485;color:#04110a;font-weight:800;text-decoration:none}
.fm-aviso .x{border:0;background:none;color:#8c9096;font-size:20px;line-height:1;cursor:pointer;padding:2px 4px}
@media(max-width:999px){.fm-aviso{bottom:calc(12px + env(safe-area-inset-bottom))}}
@media(max-width:860px){body:has(#mbar) .fm-aviso{bottom:96px}}
@media (prefers-reduced-motion:reduce){.fm-badge{animation:none}}`;document.head.appendChild(s)}
const ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function marcaMenu(n){estilo();document.querySelectorAll('a[href="/manutencao/"]').forEach(a=>{let b=a.querySelector('.fm-badge');if(!n){if(b)b.remove();return}if(!b){b=document.createElement('span');b.className='fm-badge';const tg=a.querySelector('.tag');a.insertBefore(b,tg||null)}b.textContent=n>99?'99+':n;b.title=n+(n>1?' manutenções pendentes':' manutenção pendente')});
 document.querySelectorAll('.lado .gp').forEach(g=>{if(!g.querySelector('a[href="/manutencao/"]'))return;const bt=g.querySelector(':scope>button');if(!bt)return;let b=bt.querySelector('.fm-badge');if(!n){if(b)b.remove();return}if(!b){b=document.createElement('span');b.className='fm-badge';b.style.margin='0 6px 0 auto';const ch=bt.lastElementChild;bt.insertBefore(b,ch)}b.textContent=n>99?'99+':n});
 const mb=document.querySelector('.lado-mob .menu-btn,.topo-mob button,[data-lado-abrir]');if(mb){let b=mb.querySelector('.fm-badge');if(!n){if(b)b.remove()}else{if(!b){b=document.createElement('span');b.className='fm-badge';b.style.marginLeft='6px';mb.appendChild(b)}b.textContent=n}}}
function aviso(R){document.getElementById('fmAviso')?.remove();if(naPagina||!R.length)return;
 const chave='fm_visto_'+R.map(r=>r.imp.id+':'+(r.pergunta?'p':r.itens.map(i=>i.t.id+i.K).join(','))).join('|');
 try{if(sessionStorage.getItem('fm_fechado')===chave)return}catch(e){}
 estilo();const linhas=[];for(const r of R){if(r.pergunta)linhas.push(`<li><b style="display:inline;font-size:inherit">${esc(r.imp.nome)}</b>: responda a revisão inicial das manutenções</li>`);else for(const i of r.itens.slice(0,3))linhas.push(`<li><b style="display:inline;font-size:inherit">${esc(r.imp.nome)}</b> · ${esc(i.t.n)} <span style="color:#8c9096">(ponto de ${i.ponto.toLocaleString('pt-BR')} h)</span></li>`)}
 const tot=R.reduce((s,r)=>s+(r.pergunta?1:r.itens.length),0);
 const d=document.createElement('div');d.className='fm-aviso';d.id='fmAviso';d.setAttribute('role','alert');
 d.innerHTML=`<span class="ic">${ICO}</span><div><b>${tot>1?tot+' manutenções pendentes':'Manutenção pendente'}</b><ul>${linhas.slice(0,4).join('')}${linhas.length>4?`<li>e mais ${linhas.length-4}…</li>`:''}</ul><a class="ver" href="/manutencao/">Ver manutenção</a></div><button class="x" type="button" aria-label="Fechar aviso">×</button>`;
 d.querySelector('.x').addEventListener('click',()=>{d.remove();try{sessionStorage.setItem('fm_fechado',chave)}catch(e){}});
 document.body.appendChild(d)}
async function verificar(){const c=window.FilowConta;if(!c||!c.usuario||!c.sb){marcaMenu(0);aviso([]);return}
 const {data,error}=await c.sb.from('dados_usuario').select('impressoras,manutencao').eq('user_id',c.usuario.id).maybeSingle();if(error||!data){marcaMenu(0);return}
 const R=resumo(data.impressoras,data.manutencao);const n=R.reduce((s,r)=>s+(r.pergunta?1:r.itens.length),0);marcaMenu(n);aviso(R)}
window.FilowManut.verificar=verificar;window.FilowManut.marcaMenu=marcaMenu;
function ligar(){if(!window.FilowConta)return setTimeout(ligar,80);let uid;window.FilowConta.onUser(u=>{const n=u?u.id:null;if(n===uid)return;uid=n;verificar()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ligar);else ligar();
})();
