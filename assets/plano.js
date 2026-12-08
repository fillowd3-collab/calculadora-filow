/* Plano Filow Pro: preços e bloqueio das ferramentas pagas.
   Grátis: só a calculadora com valores digitados à mão (ela trata o próprio bloqueio).
   As outras páginas incluem este script; sem plano ativo, o conteúdo (main) dá lugar ao convite para assinar.
   Preços: o que a Filow quer receber (R$ 15/mês; anual com 5% de desconto = R$ 171) + taxa do cartão
   do Mercado Pago na hora (4,98%), arredondado para cima. Mudar aqui, em /assinar/ e no SQL se mudar. */
(function(){
const PRECOS={mensal:15.90,anual:179.99,liquidoMensal:15,liquidoAnual:171};
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
window.FilowPlano={PRECOS,brl};
if(document.body.dataset.livre!=null)return; // página livre (calculadora, assinar, configurações…)
const st=document.createElement('style');st.textContent=`
body.checando-pro main{visibility:hidden}
.paywall{max-width:640px;margin:clamp(16px,4vw,40px) auto 60px;padding:0 max(3vw,14px)}
.paywall .pw{background:radial-gradient(120% 100% at 100% 0%,#0c3a2640,#0f1012 60%);border:1px solid #00e48540;border-radius:22px;padding:clamp(22px,4vw,34px);display:grid;gap:14px;text-align:center;justify-items:center}
.paywall .ic{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:#00e48522;color:#00e485}.paywall .ic svg{width:26px;height:26px}
.paywall h2{font-size:clamp(22px,3vw,28px);font-weight:800;margin:0}.paywall p{margin:0;color:#a1a5aa;max-width:46ch}
.paywall ul{list-style:none;padding:0;margin:4px 0;display:grid;gap:6px;text-align:left;font-size:14.5px;color:#c9ccca}.paywall li::before{content:"✓ ";color:#00e485;font-weight:800}
.paywall .pr{font-size:15px;color:#c9ccca}.paywall .pr b{font-size:26px;color:#fff}
.paywall .bts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.paywall a.b,.paywall button.b{min-height:48px;padding:0 22px;border-radius:13px;font:inherit;font-weight:800;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer;border:1px solid #2a2d31;background:#0c0d0f;color:#eef0ee}
.paywall .b.p{background:#00e485;border-color:#00e485;color:#04110a}
.paywall small{color:#6e7378}`;document.head.appendChild(st);
document.body.classList.add('checando-pro');
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
let caixa=null;
function mostra(u,pro){
 document.body.classList.remove('checando-pro');
 const main=document.querySelector('main');
 if(pro){if(caixa){caixa.remove();caixa=null}if(main)main.hidden=false;return}
 if(main)main.hidden=true;
 if(!caixa){caixa=document.createElement('section');caixa.className='paywall';(main?main.parentNode:document.body).insertBefore(caixa,main?main.nextSibling:null)}
 const nome=(document.querySelector('header h1')||{}).textContent||'Esta ferramenta';
 caixa.innerHTML=`<div class="pw"><span class="ic">${LOCK}</span><h2>${nome} faz parte do Filow Pro</h2>
 <p>Com o plano Pro você libera todas as ferramentas da plataforma. A calculadora com valores digitados à mão continua grátis.</p>
 <ul><li>Minha oficina: impressoras, filamentos, manutenção e biblioteca</li><li>Gerador 3D: chaveiros, letreiros, QR codes, caixas e organizadores</li><li>Otimizador e conversor de 3MF</li><li>Utilidades: escala, cores e checklist</li></ul>
 <div class="pr"><b>${brl(PRECOS.mensal)}</b>/mês · ou ${brl(PRECOS.anual)}/ano</div>
 <div class="bts">${u?'<a class="b p" href="/assinar/">Assinar o Filow Pro</a><a class="b" href="/assinar/#cupom">Tenho um cupom</a>':'<button class="b p" type="button" data-criar>Criar conta e assinar</button><button class="b" type="button" data-entrar>Já tenho conta</button>'}</div>
 <small>Já assinou? ${u?'Pode levar alguns minutos para liberar. <a href="" style="color:#00e485">Atualizar</a>':'Entre com a mesma conta.'}</small></div>`;
}
(function liga(){if(!window.FilowConta)return setTimeout(liga,60);window.FilowConta.onUser(u=>mostra(u,!!(u&&window.FilowConta.pro)))})();
setTimeout(()=>{if(document.body.classList.contains('checando-pro'))mostra(null,false)},9000);
})();
