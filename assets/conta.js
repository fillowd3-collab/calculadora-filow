/* Conta Filow: login com Supabase, comum a todas as páginas do site.
   Uso: <div class="conta" id="contaBox"></div> + este script.
   Outras páginas reagem com FilowConta.onUser((usuario, evento) => {...}). */
(function(){
const SB_URL='https://pkdldbawbvvgkuwczlom.supabase.co',SB_KEY='sb_publishable__htV09ojt00YczXr35UJFA_Axhr0h9J';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let sb=null,usuario=null,modo='entrar',status='',dlg=null,pronto=false,plano=null;const cbs=[];
/* plano Pro: cache para a página não piscar enquanto confere */
const lsPro=v=>{try{if(v===undefined)return localStorage.getItem('filow_pro')==='1';localStorage.setItem('filow_pro',v?'1':'0')}catch(e){return false}};
document.body.classList.toggle('sem-pro',!lsPro());
async function lerPlano(){if(!usuario||!sb)return null;try{const {data,error}=await sb.rpc('meu_plano');if(error)throw error;return data}catch(e){console.warn('plano',e);return {ativo:lsPro(),erro:1}}}
document.body.insertAdjacentHTML('beforeend',"<dialog class=\"dc\" id=\"dlgConta\" aria-labelledby=\"dcT\">\n <div class=\"dhd\"><h2 id=\"dcT\">Sua conta Filow</h2><button class=\"dx\" type=\"button\" data-fechar aria-label=\"Fechar\">×</button></div>\n <div class=\"dbd\">\n  <div class=\"abas\" role=\"tablist\" id=\"dcAbas\"><button type=\"button\" role=\"tab\" data-a=\"entrar\" aria-selected=\"true\">Entrar</button><button type=\"button\" role=\"tab\" data-a=\"criar\" aria-selected=\"false\">Criar conta</button></div>\n  <div id=\"dcGoogleBox\" style=\"display:grid;gap:10px\"><div id=\"dcGsi\" class=\"gsi\"></div><button type=\"button\" class=\"gbtn\" id=\"dcGoogle\" hidden><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path fill=\"#FFC107\" d=\"M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z\"/><path fill=\"#FF3D00\" d=\"m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z\"/><path fill=\"#4CAF50\" d=\"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z\"/><path fill=\"#1976D2\" d=\"M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z\"/></svg><span>Continuar com Google</span></button><p class=\"gnota\">Ao continuar com o Google, você aceita a <a href=\"/privacidade.html\" target=\"_blank\" rel=\"noopener\">política de privacidade</a>.</p><div class=\"ou\"><span>ou com e-mail</span></div></div>\n  <form id=\"dcForm\" novalidate style=\"display:grid;gap:16px\">\n   <label class=\"c\">E-mail<input type=\"email\" id=\"dcEmail\" autocomplete=\"email\" required></label>\n   <label class=\"c\" id=\"dcSenhaL\">Senha<input type=\"password\" id=\"dcSenha\" autocomplete=\"current-password\" minlength=\"6\" required></label>\n   <label class=\"ok-l\" id=\"dcAceiteL\" hidden><input type=\"checkbox\" id=\"dcAceite\"><span>Li e aceito a <a href=\"/privacidade.html\" target=\"_blank\" rel=\"noopener\">política de privacidade</a>. Entendo que a Filow usa estatísticas somadas, como modelos de impressora e tipos de filamento mais usados, para melhorar produtos e atendimento.</span></label>\n   <p class=\"msg\" id=\"dcMsg\" role=\"status\"></p>\n   <button class=\"pri full\" type=\"submit\" id=\"dcBtn\">Entrar</button>\n   <button class=\"lk\" type=\"button\" id=\"dcEsqueci\">Esqueci minha senha</button>\n  </form>\n  <p class=\"nota\" id=\"dcNota\">Com uma conta, suas impressoras, filamentos e projetos ficam salvos online e aparecem em qualquer aparelho. Sem conta, a calculadora continua funcionando e salva só neste navegador.</p>\n </div>\n</dialog>");
dlg=$('dlgConta');
const msg=(t,tipo)=>{const m=$('dcMsg');m.textContent=t||'';m.className='msg'+(tipo?' '+tipo:'')};
const ICU='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',ICS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h4v16h-4M10 17l5-5-5-5M15 12H3"/></svg>';
function perfil(u){u=u||usuario;if(!u)return null;const m=u.user_metadata||{};
 const nome=(m.nome||m.full_name||m.name||'').trim()||String(u.email||'').split('@')[0];
 const foto=m.foto==='nenhuma'?'':(m.foto||m.avatar_url||m.picture||'');
 const via=((u.app_metadata||{}).providers||[(u.app_metadata||{}).provider||'email']);
 return {nome,foto,email:u.email||'',inicial:(nome[0]||'?').toUpperCase(),google:via.includes('google'),senha:via.includes('email')}}
function avatarHTML(p,cls){return p.foto?`<img class="${cls||'av'}" src="${esc(p.foto)}" alt="" referrerpolicy="no-referrer" loading="lazy">`:`<span class="${cls||'av'} av-ini" aria-hidden="true">${esc(p.inicial)}</span>`}
function ui(){
 const box=$('contaBox'),lado=$('contaLado');
 if(box){
  if(!sb)box.innerHTML='';
  else if(usuario)box.innerHTML=`${status?`<span class="st">${esc(status)}</span>`:''}<span class="eu" title="${esc(usuario.email)}">${esc(usuario.email)}</span><button type="button" data-sair>Sair</button>`;
  else box.innerHTML='<button type="button" class="pri" data-entrar>Entrar / Criar conta</button>';
 }
 if(lado){
  if(!sb)lado.innerHTML='';
  else if(usuario){const p=perfil();lado.innerHTML=`<a class="eu eu-link" href="/configuracoes/" title="Configurações da conta">${avatarHTML(p,'av')}<span class="eu-tx"><b>${esc(p.nome)}${plano&&plano.ativo?' <em class="pro-tag">PRO</em>':''}</b><small>${esc(p.email)}</small></span></a>${status?`<div class="st">${esc(status)}</div>`:''}<button type="button" class="sair" data-sair title="Sair">${ICS}<span class="tx">Sair</span></button>`;}
  else lado.innerHTML=`<button type="button" class="entrar" data-entrar title="Entrar ou criar conta">${ICU}<span>Entrar / Criar conta</span></button>`;
 }
}
function setModo(m){
 modo=m;msg('');
 document.querySelectorAll('#dcAbas button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.a===m)));
 $('dcAbas').hidden=m==='recuperar'||m==='novaSenha';
 $('dcAceiteL').hidden=m!=='criar';
 $('dcGoogleBox').hidden=m!=='entrar'&&m!=='criar';
 if(typeof gsiBotao==='function'&&gsiPronto)setTimeout(gsiBotao,0);
 $('dcEmail').closest('label').hidden=m==='novaSenha';
 $('dcSenhaL').hidden=m==='recuperar';
 $('dcSenhaL').firstChild.textContent=m==='novaSenha'?'Nova senha':'Senha';
 $('dcSenha').autocomplete=m==='entrar'?'current-password':'new-password';
 $('dcEsqueci').textContent=m==='recuperar'?'Voltar para entrar':'Esqueci minha senha';
 $('dcEsqueci').hidden=m==='novaSenha'||m==='criar';
 $('dcBtn').textContent={entrar:'Entrar',criar:'Criar conta',recuperar:'Enviar link para redefinir',novaSenha:'Salvar nova senha'}[m];
 $('dcT').textContent={entrar:'Entrar na sua conta',criar:'Criar conta grátis',recuperar:'Redefinir senha',novaSenha:'Criar nova senha'}[m];
}
function abrir(m){if(!sb)return;setModo(m||'entrar');try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}setTimeout(()=>(modo==='novaSenha'?$('dcSenha'):$('dcEmail')).focus(),50)}
function fechar(){try{dlg.close()}catch(e){dlg.removeAttribute('open')}}
const traduz=e=>{const t=String(e&&e.message||e||'');
 if(/Invalid login credentials/i.test(t))return 'E-mail ou senha incorretos.';
 if(/Email not confirmed/i.test(t))return 'Confirme seu e-mail antes de entrar: abra o link que enviamos.';
 if(/already registered|already been registered/i.test(t))return 'Esse e-mail já tem conta. Use a aba Entrar.';
 if(/at least 6|Password should/i.test(t))return 'A senha precisa ter pelo menos 6 caracteres.';
 if(/rate limit|too many|seconds/i.test(t))return 'Muitas tentativas. Espere um pouco e tente de novo.';
 if(/invalid.*email|valid email/i.test(t))return 'Digite um e-mail válido.';
 if(/provider is not enabled|Unsupported provider/i.test(t))return 'O login com Google ainda está sendo ativado. Use e-mail e senha por enquanto.';
 if(/Failed to fetch|NetworkError/i.test(t))return 'Sem conexão com o servidor. Verifique a internet.';
 return 'Não foi possível concluir: '+t};
const voltar=()=>location.origin+location.pathname;
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-entrar]')){e.preventDefault();abrir('entrar')}
 if(e.target.closest('[data-criar]')){e.preventDefault();abrir('criar')}
 if(e.target.closest('[data-sair]')&&sb)await sb.auth.signOut();
});
const G_CLIENT='50450320260-cunskt999g66j6vegqmhv0o7uqjn7prk.apps.googleusercontent.com';
let gsiPronto=false,nonceBruto='';
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function novoNonce(){nonceBruto=hex(crypto.getRandomValues(new Uint8Array(16)));return hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nonceBruto)))}
async function gsiIniciar(){
 if(gsiPronto||!window.google||!google.accounts||!google.accounts.id)return;
 try{
  google.accounts.id.initialize({client_id:G_CLIENT,nonce:await novoNonce(),ux_mode:"popup",itp_support:true,
   callback:async resp=>{if(!sb)return;msg('Entrando com Google…');
    const {error}=await sb.auth.signInWithIdToken({provider:'google',token:resp.credential,nonce:nonceBruto});
    if(error){msg(traduz(error),'er');gsiPronto=false;gsiIniciar();return}
    msg('');fechar()}});
  gsiPronto=true;gsiBotao();
 }catch(e){console.error(e);$('dcGoogle').hidden=false}
}
function gsiBotao(){const el=$('dcGsi');if(!gsiPronto||!el)return;el.innerHTML='';
 google.accounts.id.renderButton(el,{type:'standard',theme:'outline',size:'large',shape:'rectangular',text:modo==='criar'?'signup_with':'continue_with',logo_alignment:'center',locale:'pt-BR',width:Math.min(380,Math.max(240,el.clientWidth||380))})}
(function carregaGsi(){const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.async=true;sc.defer=true;
 sc.onload=gsiIniciar;sc.onerror=()=>{$('dcGoogle').hidden=false};document.head.appendChild(sc)})();
$('dcGoogle').addEventListener('click',async()=>{if(!sb)return;const b=$('dcGoogle');b.disabled=true;msg('Abrindo o Google…');
 try{let ativo=true;try{const r=await fetch(SB_URL+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(voltar()),{redirect:'manual'});if(r.status===400)ativo=false}catch(_){}
  if(!ativo)throw new Error('provider is not enabled');
  const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:voltar(),queryParams:{prompt:'select_account'}}});if(error)throw error}
 catch(err){msg(traduz(err),'er');b.disabled=false}});
dlg.addEventListener('click',e=>{if(e.target.closest('[data-fechar]')||e.target===dlg)fechar();const b=e.target.closest('#dcAbas button');if(b)setModo(b.dataset.a)});
$('dcEsqueci').addEventListener('click',()=>setModo(modo==='recuperar'?'entrar':'recuperar'));
$('dcForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!sb)return;
 const email=$('dcEmail').value.trim(),senha=$('dcSenha').value,btn=$('dcBtn');
 if(modo!=='novaSenha'&&!/^\S+@\S+\.\S+$/.test(email))return msg('Digite um e-mail válido.','er');
 if(modo!=='recuperar'&&senha.length<6)return msg('A senha precisa ter pelo menos 6 caracteres.','er');
 if(modo==='criar'&&!$('dcAceite').checked)return msg('Para criar a conta, aceite a política de privacidade.','er');
 btn.disabled=true;msg('Aguarde…');
 try{
  if(modo==='entrar'){const {error}=await sb.auth.signInWithPassword({email,password:senha});if(error)throw error;fechar()}
  else if(modo==='criar'){const {data,error}=await sb.auth.signUp({email,password:senha,options:{data:{aceite_privacidade:true},emailRedirectTo:voltar()}});if(error)throw error;
   if(data.session)fechar();else{setModo('entrar');msg('Conta criada! Confirme pelo link enviado para '+email+' e depois entre aqui.','bom')}}
  else if(modo==='recuperar'){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:voltar()});if(error)throw error;msg('Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha.','bom')}
  else if(modo==='novaSenha'){const {error}=await sb.auth.updateUser({password:senha});if(error)throw error;msg('Senha alterada!','bom');setTimeout(fechar,1200)}
 }catch(err){msg(traduz(err),'er')}
 btn.disabled=false;$('dcSenha').value='';
});
function iniciar(){
 if(!window.supabase||!window.supabase.createClient){ui();return}
 sb=window.supabase.createClient(SB_URL,SB_KEY);
 sb.auth.onAuthStateChange((ev,sess)=>{
  usuario=sess?sess.user:null;if(!usuario)status='';document.body.classList.toggle('visitante',!usuario);ui();
  setTimeout(()=>posAuth(ev),0);
 });
 ui();
 if(location.hash==='#entrar'||location.hash==='#criar-conta'){const m=location.hash==='#entrar'?'entrar':'criar';history.replaceState(null,'',location.pathname+location.search);abrir(m)}
}
async function posAuth(ev){
  if(usuario&&ev==='SIGNED_IN'&&!(usuario.user_metadata||{}).aceite_privacidade&&(usuario.app_metadata||{}).provider==='google'){sb.auth.updateUser({data:{aceite_privacidade:true,aceite_em:new Date().toISOString(),aceite_via:'google'}}).catch(()=>{})}
  if(ev==='PASSWORD_RECOVERY')abrir('novaSenha');
  plano=usuario?await lerPlano():null;const pro=!!(plano&&plano.ativo);lsPro(pro);document.body.classList.toggle('sem-pro',!pro);document.body.classList.toggle('admin',!!(plano&&plano.admin));ui();
  pronto=true;cbs.forEach(cb=>{try{cb(usuario,ev)}catch(err){console.error(err)}});
}
window.FilowConta={
 get sb(){return sb},get usuario(){return usuario},get plano(){return plano},get pro(){return !!(plano&&plano.ativo)},
 async recarregarPlano(){plano=await lerPlano();const pro=!!(plano&&plano.ativo);lsPro(pro);document.body.classList.toggle('sem-pro',!pro);ui();cbs.forEach(cb=>{try{cb(usuario,'PLANO')}catch(err){console.error(err)}});return plano},abrir,perfil,avatarHTML,atualizar:ui,
 onUser(cb){cbs.push(cb);if(pronto)cb(usuario,'INITIAL_SESSION')},
 status(t){status=t||'';ui()}
};
if(document.readyState==='complete')iniciar();else window.addEventListener('load',iniciar);
})();
