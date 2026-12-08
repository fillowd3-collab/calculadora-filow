/* Conta Filow: login com Supabase, comum a todas as páginas do site.
   Uso: <div class="conta" id="contaBox"></div> + este script.
   Outras páginas reagem com FilowConta.onUser((usuario, evento) => {...}). */
(function(){
const SB_URL='https://pkdldbawbvvgkuwczlom.supabase.co',SB_KEY='sb_publishable__htV09ojt00YczXr35UJFA_Axhr0h9J';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let sb=null,usuario=null,modo='entrar',status='',dlg=null,pronto=false;const cbs=[];
document.body.insertAdjacentHTML('beforeend',"<dialog class=\"dc\" id=\"dlgConta\" aria-labelledby=\"dcT\">\n <div class=\"dhd\"><h2 id=\"dcT\">Sua conta Filow</h2><button class=\"dx\" type=\"button\" data-fechar aria-label=\"Fechar\">×</button></div>\n <div class=\"dbd\">\n  <div class=\"abas\" role=\"tablist\" id=\"dcAbas\"><button type=\"button\" role=\"tab\" data-a=\"entrar\" aria-selected=\"true\">Entrar</button><button type=\"button\" role=\"tab\" data-a=\"criar\" aria-selected=\"false\">Criar conta</button></div>\n  <form id=\"dcForm\" novalidate style=\"display:grid;gap:16px\">\n   <label class=\"c\">E-mail<input type=\"email\" id=\"dcEmail\" autocomplete=\"email\" required></label>\n   <label class=\"c\" id=\"dcSenhaL\">Senha<input type=\"password\" id=\"dcSenha\" autocomplete=\"current-password\" minlength=\"6\" required></label>\n   <label class=\"ok-l\" id=\"dcAceiteL\" hidden><input type=\"checkbox\" id=\"dcAceite\"><span>Li e aceito a <a href=\"/privacidade.html\" target=\"_blank\" rel=\"noopener\">política de privacidade</a>. Entendo que a Filow usa estatísticas somadas, como modelos de impressora e tipos de filamento mais usados, para melhorar produtos e atendimento.</span></label>\n   <p class=\"msg\" id=\"dcMsg\" role=\"status\"></p>\n   <button class=\"pri full\" type=\"submit\" id=\"dcBtn\">Entrar</button>\n   <button class=\"lk\" type=\"button\" id=\"dcEsqueci\">Esqueci minha senha</button>\n  </form>\n  <p class=\"nota\" id=\"dcNota\">Com uma conta, suas impressoras, filamentos e projetos ficam salvos online e aparecem em qualquer aparelho. Sem conta, a calculadora continua funcionando e salva só neste navegador.</p>\n </div>\n</dialog>");
dlg=$('dlgConta');
const msg=(t,tipo)=>{const m=$('dcMsg');m.textContent=t||'';m.className='msg'+(tipo?' '+tipo:'')};
const ICU='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',ICS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h4v16h-4M10 17l5-5-5-5M15 12H3"/></svg>';
function ui(){
 const box=$('contaBox'),lado=$('contaLado');
 if(box){
  if(!sb)box.innerHTML='';
  else if(usuario)box.innerHTML=`${status?`<span class="st">${esc(status)}</span>`:''}<span class="eu" title="${esc(usuario.email)}">${esc(usuario.email)}</span><button type="button" data-sair>Sair</button>`;
  else box.innerHTML='<button type="button" class="pri" data-entrar>Entrar / Criar conta</button>';
 }
 if(lado){
  if(!sb)lado.innerHTML='';
  else if(usuario)lado.innerHTML=`<div class="eu" title="${esc(usuario.email)}">${ICU}<span>${esc(usuario.email)}</span></div>${status?`<div class="st">${esc(status)}</div>`:''}<button type="button" class="sair" data-sair title="Sair">${ICS}<span class="tx">Sair</span></button>`;
  else lado.innerHTML=`<button type="button" class="entrar" data-entrar title="Entrar ou criar conta">${ICU}<span>Entrar / Criar conta</span></button>`;
 }
}
function setModo(m){
 modo=m;msg('');
 document.querySelectorAll('#dcAbas button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.a===m)));
 $('dcAbas').hidden=m==='recuperar'||m==='novaSenha';
 $('dcAceiteL').hidden=m!=='criar';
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
 if(/Failed to fetch|NetworkError/i.test(t))return 'Sem conexão com o servidor. Verifique a internet.';
 return 'Não foi possível concluir: '+t};
const voltar=()=>location.origin+location.pathname;
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-entrar]')){e.preventDefault();abrir('entrar')}
 if(e.target.closest('[data-criar]')){e.preventDefault();abrir('criar')}
 if(e.target.closest('[data-sair]')&&sb)await sb.auth.signOut();
});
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
  usuario=sess?sess.user:null;if(!usuario)status='';ui();
  if(ev==='PASSWORD_RECOVERY')abrir('novaSenha');
  pronto=true;cbs.forEach(cb=>{try{cb(usuario,ev)}catch(err){console.error(err)}});
 });
 ui();
 if(location.hash==='#entrar'||location.hash==='#criar-conta'){const m=location.hash==='#entrar'?'entrar':'criar';history.replaceState(null,'',location.pathname+location.search);abrir(m)}
}
window.FilowConta={
 get sb(){return sb},get usuario(){return usuario},abrir,
 onUser(cb){cbs.push(cb);if(pronto)cb(usuario,'INITIAL_SESSION')},
 status(t){status=t||'';ui()}
};
if(document.readyState==='complete')iniciar();else window.addEventListener('load',iniciar);
})();
