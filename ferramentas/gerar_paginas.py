"""Gera as páginas dos geradores 3D e utilidades a partir de um molde comum.
Rodar: python3 ferramentas/gerar_paginas.py (na raiz do repositório)."""
import re, os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base = open(os.path.join(RAIZ, 'manutencao/index.html'), encoding='utf-8').read()
HEAD = base.split('<body>')[0]
HEAD = re.sub(r'<style>\n\s*/\*.*?</style>\n', '', HEAD, flags=re.S) if False else HEAD
def head(titulo, desc):
    h = re.sub(r'<title>.*?</title>', f'<title>{titulo} · Ferramentas Filow</title>', HEAD)
    h = re.sub(r'<meta name="description"[^>]*>', f'<meta name="description" content="{desc}">', h)
    return h.replace('</head>', '<link rel="stylesheet" href="/assets/gerador.css?v=2">\n</head>')
RODAPE = '''<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.0/dist/umd/supabase.js"></script>
<script src="/assets/conta.js?v=12"></script>
<script src="/assets/plano.js?v=1"></script>
<script src="/assets/manutencao.js?v=3"></script>
'''
CSSH = '''<style>header{padding:clamp(22px,3vw,32px) 0 24px}header h1{font-size:clamp(28px,4vw,40px);font-weight:800}header p{margin:8px 0 0;max-width:68ch}</style>'''
def pagina(pasta, titulo, desc, sub, corpo, scripts, tipo='', livre=False):
    html = head(titulo, desc) + f'<body{(" data-tipo=" + chr(34) + tipo + chr(34)) if tipo else ""}{" data-livre" if livre else ""}>\n<script src="/assets/menu.js?v=16"></script>\n{CSSH}\n<header><div class="wrap"><h1>{titulo}</h1><p>{sub}</p></div></header>\n{corpo}\n' + RODAPE + scripts + '</body>\n</html>\n'
    os.makedirs(os.path.join(RAIZ, pasta), exist_ok=True)
    open(os.path.join(RAIZ, pasta, 'index.html'), 'w', encoding='utf-8').write(html)

DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12m0 0-4-4m4 4 4-4M4 20h16"/></svg>'
def visor(nota):
    return f'''<div class="vis3d"><div class="tela" id="tela"></div><div class="rod"><div class="med" id="med"></div><p class="aviso2" id="aviso" role="status"></p>
<div class="bts"><button class="bx1" type="button" id="b3mf" disabled>{DL}Baixar 3MF (cores separadas)</button><button class="bx2" type="button" id="bstl" disabled>Baixar STL</button></div><p class="leg3d">{nota}</p></div></div>'''
SC3D = '<script src="/assets/lib/clipper.js?v=1"></script>\n<script src="/assets/zip3mf.js?v=5"></script>\n'
def cp(rot, inner, id_=None, hidden=False):
    return f'<label class="cp"{" id=" + chr(34) + id_ + chr(34) if id_ else ""}{" hidden" if hidden else ""}><span>{rot}</span><div class="in">{inner}</div></label>'
num = lambda i, u, mn=0, st='any': f'<input id="{i}" type="number" min="{mn}" step="{st}" inputmode="decimal"><span class="u">{u}</span>'
def seg(k, ops): return f'<div class="seg" data-k="{k}">' + ''.join(f'<button type="button" data-v="{v}">{t}</button>' for v, t in ops) + '</div>'

# ---------- Chaveiro / Letreiro ----------
for tipo, pasta, titulo, sub in [
  ('chaveiro', 'chaveiro', 'Gerador de Chaveiros', 'Escreva um nome ou palavra, escolha a fonte e baixe o chaveiro pronto para imprimir, com a argola e as letras em outra cor.'),
  ('letreiro', 'letreiro', 'Gerador de Letreiros', 'Crie placas e letreiros com uma ou mais linhas de texto, para parede, porta ou balcão. Letras em relevo e em outra cor.')]:
    argola = '' if tipo == 'letreiro' else f'<div class="cp"><span>Argola</span>{seg("argola", [("esq","Na esquerda"),("topo","No topo"),("nao","Sem argola")])}</div>'
    furos = '' if tipo == 'chaveiro' else '<label class="tg2" id="furosCp"><input type="checkbox" id="furos"> Furos para pendurar na parede</label>'
    corpo = f'''<main class="gen"><div class="painel">
<section class="bloco"><h2><span class="n">1</span>Texto</h2><div class="cps" style="grid-template-columns:1fr">
{cp("Texto (uma linha por linha do " + tipo + ")", '<textarea id="texto" rows="3" maxlength="80"></textarea>')}</div>
<div class="cps" style="margin-top:12px">{cp("Fonte", '<select id="fonte"></select>')}{cp("Altura das letras", num("altura","mm",3))}{cp("Espaço entre letras", '<input id="esp" type="range" min="-5" max="30" step="1">')}</div>
<div class="cp" style="margin-top:12px"><span>Alinhamento</span>{seg("alinhar", [("esq","Esquerda"),("centro","Centro"),("dir","Direita")])}</div></section>
<section class="bloco"><h2><span class="n">2</span>Base</h2>
<div class="cp"><span>Formato</span>{seg("formato", [("contorno","Contorno das letras"),("ret","Retângulo")])}</div>
<div class="cps" style="margin-top:12px">{cp("Margem em volta", num("margem","mm",0.8))}{cp("Espessura da base", num("base","mm",1))}{cp("Cantos arredondados", num("raio","mm",0), "raioCp")}{cp("Diâmetro do furo", num("furo","mm",3), "furoCp")}</div>
<div style="margin-top:12px;display:grid;gap:12px">{argola}{furos}</div></section>
<section class="bloco"><h2><span class="n">3</span>Letras e cores</h2>
<div class="cp"><span>Estilo das letras</span>{seg("modo", [("relevo","Em relevo"),("rente","Rente à base (2 cores)")])}</div>
<div class="cps" style="margin-top:12px"><label class="cp" id="relevoCp"><span>Altura do relevo</span><div class="in">{num("relevo","mm",0.4)}</div></label>{cp("Cor da base", '<input id="cor1" type="color">')}{cp("Cor das letras", '<input id="cor2" type="color">')}</div>
<p class="dica">As cores servem para a prévia. No 3MF a base e as letras vêm como peças separadas: no Bambu Studio ou Orca, escolha o filamento de cada uma. "Rente à base" deixa a superfície lisa, ótimo para troca de cor por camada.</p></section>
</div>{visor("Arraste para girar, use a roda do mouse ou dois dedos para aproximar.")}</main>'''
    pagina(pasta, titulo, f'Gerador de {tipo}s 3D personalizados para imprimir.', sub, corpo, SC3D + '<script type="module" src="/assets/texto3d.js?v=2"></script>\n', tipo)

# ---------- QR Code ----------
corpo = f'''<main class="gen"><div class="painel">
<section class="bloco"><h2><span class="n">1</span>Conteúdo</h2>
<div class="cp"><span>O QR code abre</span>{seg("tipo", [("link","Um link"),("zap","WhatsApp"),("wifi","Wi-Fi")])}</div>
<div class="cps" style="margin-top:12px;grid-template-columns:1fr">
<label class="cp" data-t="link"><span>Link ou texto</span><div class="in"><input id="link" type="text" placeholder="https://..."></div></label>
<label class="cp" data-t="zap"><span>Número do WhatsApp com DDD</span><div class="in"><input id="zap" type="tel" placeholder="84 99999-9999"></div></label>
<label class="cp" data-t="zap"><span>Mensagem pronta (opcional)</span><div class="in"><input id="msg" type="text" placeholder="Olá! Vim pelo QR code"></div></label>
<label class="cp" data-t="wifi"><span>Nome da rede</span><div class="in"><input id="rede" type="text" autocomplete="off"></div></label>
<label class="cp" data-t="wifi"><span>Senha</span><div class="in"><input id="senha" type="text" autocomplete="off"></div></label>
<label class="cp" data-t="wifi"><span>Segurança</span><div class="in"><select id="seg"><option value="WPA">WPA/WPA2/WPA3</option><option value="WEP">WEP</option><option value="nopass">Sem senha</option></select></div></label>
</div><p class="dica" data-t="wifi">Wi-Fi: quem escanear conecta direto, sem digitar a senha. Ótimo para lojas e balcões.</p></section>
<section class="bloco"><h2><span class="n">2</span>Formato</h2>
<div class="cp"><span>Peça</span>{seg("formato", [("placa","Placa"),("chaveiro","Chaveiro")])}</div>
<div class="cps" style="margin-top:12px">{cp("Tamanho do QR", num("tam","mm",15))}{cp("Margem (em quadradinhos)", num("borda","",0,"1"))}{cp("Espessura da base", num("base","mm",1))}{cp("Cantos arredondados", num("raio","mm",0))}</div>
<div class="cps" style="margin-top:12px;grid-template-columns:1fr">{cp("Texto embaixo (opcional)", '<input id="legenda" type="text" maxlength="30">')}</div></section>
<section class="bloco"><h2><span class="n">3</span>Relevo e cores</h2>
<div class="cp"><span>Estilo</span>{seg("modo", [("relevo","Em relevo"),("rente","Rente à base (2 cores)")])}</div>
<div class="cps" style="margin-top:12px">{cp("Altura do relevo", num("rel","mm",0.4))}{cp("Cor da base", '<input id="cor1" type="color">')}{cp("Cor do QR", '<input id="cor2" type="color">')}</div>
<p class="dica">Para ler bem, o QR precisa de contraste: base clara e quadradinhos escuros. Teste com a câmera do celular na prévia antes de imprimir.</p></section>
</div>{visor("A leitura impressa funciona melhor com cada quadradinho maior que 1,2 mm.")}</main>'''
pagina('qrcode', 'Gerador de QR Code 3D', 'QR code 3D para imprimir: link, WhatsApp ou Wi-Fi.', 'Transforme um link, seu WhatsApp ou a senha do Wi-Fi em uma placa ou chaveiro com QR code para imprimir em duas cores.', corpo, SC3D + '<script src="/assets/lib/qrcode.js?v=1"></script>\n<script type="module" src="/assets/qr3d.js?v=2"></script>\n')

# ---------- Caixas e organizador de gaveta ----------
corpo = f'''<main class="gen"><div class="painel">
<section class="bloco"><h2>O que você quer criar?</h2>{seg("modo", [("caixa","Caixa com tampa"),("gaveta","Organizador de gaveta")])}
<p class="dica" data-m="caixa">Uma caixa sob medida, com divisórias iguais e tampa de encaixe.</p><p class="dica" data-m="gaveta" hidden>Divida a gaveta em uma grade e junte quadrados para formar caixas maiores. Tudo segue o mesmo passo, então as caixinhas encaixam lado a lado, bem alinhadas.</p></section>
<section class="bloco" data-m="caixa"><h2><span class="n">1</span>Medidas por dentro</h2>
<div class="cps">{cp("Largura", num("larg","mm",10))}{cp("Profundidade", num("prof","mm",10))}{cp("Altura", num("alt","mm",5))}{cp("Cantos arredondados", num("raio","mm",0))}</div>
<div class="cps" style="margin-top:12px">{cp("Parede", num("parede","mm",0.8))}{cp("Fundo", num("fundo","mm",0.6))}</div>
<p class="dica">Paredes de 1,6 a 2 mm são resistentes com bico 0,4 mm (4 a 5 linhas).</p></section>
<section class="bloco" data-m="caixa"><h2><span class="n">2</span>Divisórias</h2>
<div class="cps">{cp("Colunas", num("dx","",1,"1"))}{cp("Linhas", num("dy","",1,"1"))}{cp("Espessura", num("ediv","mm",0.8))}{cp("Altura das divisórias", num("hdiv","%",10,"5"))}</div></section>
<section class="bloco" data-m="caixa"><h2><span class="n">3</span>Tampa e cores</h2>
<div class="cp"><span>Tampa</span>{seg("tampa", [("encaixe","Tampa de encaixe"),("nao","Sem tampa")])}</div>
<div class="cps" id="tampaCps" style="margin-top:12px">{cp("Folga do encaixe", num("folga","mm",0,"0.05"))}{cp("Espessura da tampa", num("tt","mm",0.8))}{cp("Altura do encaixe", num("encaixe","mm",1))}</div>
<div class="cps" style="margin-top:12px">{cp("Cor da caixa", '<input id="cor1" type="color">')}{cp("Cor da tampa", '<input id="cor2" type="color">')}</div>
<p class="dica">A tampa vem ao lado da caixa, já virada para imprimir sem suporte. Se ficar apertada, aumente a folga (0,3 a 0,4 mm costuma ser ideal).</p></section>
<section class="bloco" data-m="gaveta" hidden><h2><span class="n">1</span>Medidas da gaveta (por dentro)</h2>
<div class="cps">{cp("Largura", num("gW","mm",20))}{cp("Profundidade", num("gD","mm",20))}{cp("Altura das caixinhas", num("gH","mm",8))}</div>
<div class="cps" style="margin-top:12px">{cp("Colunas da grade", num("gx","",1,"1"))}{cp("Linhas da grade", num("gy","",1,"1"))}</div>
<p class="dica">Meça o fundo da gaveta por dentro. Para a altura, deixe uns 3 a 5 mm a menos que a gaveta, para ela fechar.</p></section>
<section class="bloco" data-m="gaveta" hidden><h2><span class="n">2</span>Monte a grade</h2>
<p class="dica" style="margin:0 0 10px"><b>Arraste</b> sobre os quadrados para juntar numa caixa maior. <b>Toque</b> numa caixa grande para separar de novo. A parte de cima da grade é o fundo da gaveta.</p>
<div class="grd" id="grd" aria-label="Grade da gaveta"></div>
<div class="gbar"><span id="ginfo"></span><span class="bts2"><button type="button" id="gdesf">Desfazer</button><button type="button" id="gsep">Separar tudo</button></span></div></section>
<section class="bloco" data-m="gaveta" hidden><h2><span class="n">3</span>Como imprimir</h2>
<div class="cp"><span>Peças</span>{seg("gtipo", [("soltas","Caixinhas soltas"),("bandeja","Bandeja única com divisórias")])}</div>
<div class="cps" style="margin-top:12px">{cp("Parede", num("gparede","mm",0.8))}{cp("Fundo", num("gfundo","mm",0.6))}{cp("Cantos arredondados", num("graio","mm",0))}{cp("Folga entre caixinhas", num("gfolga","mm",0,"0.1"))}{cp("Folga da gaveta (cada lado)", num("gmarg","mm",0,"0.5"))}</div>
<div class="cps" style="margin-top:12px">{cp("Cor 1", '<input id="cor1g" type="color">')}{cp("Cor 2 (alternada)", '<input id="cor2g" type="color">')}</div>
<p class="dica">Caixinhas soltas cabem em qualquer mesa e você pode reorganizar depois. A bandeja única sai numa peça só, mas precisa caber inteira na mesa da impressora.</p></section>
</div>{visor("Arraste para girar. No organizador, a prévia mostra as caixinhas como ficam dentro da gaveta.")}</main>'''
pagina('caixas', 'Caixas e Organizadores', 'Caixas com tampa e organizadores de gaveta sob medida para imprimir em 3D.', 'Faça uma caixa sob medida com tampa e divisórias, ou monte um organizador de gaveta em grade, com caixinhas que encaixam lado a lado.', corpo, SC3D + '<script type="module" src="/assets/caixa3d.js?v=2"></script>\n')
print('ok')

# ---------- Calculadora de Escala (versão simples: 2 campos) ----------
CSSU = '''<style>.abas3{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px}.abas3 button{border:1px solid #2a2d31;background:#0c0d0f;color:#c9ccca;border-radius:12px;min-height:46px;padding:0 16px;font:inherit;font-weight:700;cursor:pointer}.abas3 button[aria-selected=true]{background:#00e485;color:#04110a;border-color:#00e485}
.res4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px}.res4 div{background:#0c0d0f;border:1px solid #1d2023;border-radius:14px;padding:14px}.res4 small{display:block;color:#8c9096;font-size:13px}.res4 b{font-size:24px;font-weight:800}.res4 .dest b{color:var(--g)}
.copiar{border:1px solid #2a2d31;background:none;color:#c9ccca;border-radius:8px;min-height:32px;padding:0 10px;font:inherit;font-size:13px;cursor:pointer;margin-top:8px}.copiar:hover{color:#fff}</style>'''
CSSE = '''<style>.esc{max-width:520px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:clamp(18px,4vw,30px);display:grid;gap:14px}
.esc .lin{display:flex;align-items:center;justify-content:space-between;gap:10px}.esc .lin span{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#a1a5aa}
.un{display:flex;background:#0c0d0f;border:1px solid #2a2d31;border-radius:11px;padding:3px}.un button{border:0;background:none;color:#a1a5aa;border-radius:8px;min-width:42px;min-height:32px;font-weight:700;font-size:14px}.un button[aria-pressed=true]{background:var(--g);color:#04110a}
.grande{width:100%;background:#0c0d0f;border:1px solid #2a2d31;border-radius:16px;color:var(--ink);font:800 clamp(38px,9vw,54px)/1 Manrope,system-ui,sans-serif;text-align:center;padding:22px 12px;-moz-appearance:textfield}.grande::-webkit-inner-spin-button,.grande::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.grande::placeholder{color:#33373c}.grande:focus{border-color:var(--g);outline:none}
.seta{justify-self:center;width:38px;height:38px;border-radius:50%;border:1px solid #2a2d31;display:grid;place-items:center;color:#a1a5aa}
.resE{border:1px solid #00e48533;background:linear-gradient(180deg,#0d1a14,#0c0d0f);border-radius:18px;padding:22px 16px;text-align:center;margin-top:4px}.resE b{display:block;font-size:clamp(40px,10vw,58px);font-weight:800;color:var(--g);line-height:1.05}.resE.vazio b{color:#3a3e43}.resE p{margin:8px 0 0;color:#a1a5aa;font-size:15px}
.acoes{display:grid;grid-template-columns:1fr 1fr;gap:10px}.acoes button{min-height:48px;border-radius:13px;border:1px solid #2a2d31;background:#0c0d0f;color:#c9ccca;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px}.acoes button:hover{color:#fff;border-color:#3a3e43}.acoes .pri{background:var(--g);border-color:var(--g);color:#04110a}.acoes .pri:disabled{opacity:.35;cursor:default}
.esc .dica{text-align:center;margin:2px 0 0}</style>'''
UN = '<div class="un" role="group" aria-label="Unidade">' + ''.join(f'<button type="button" data-u="{u}" aria-pressed="{str(u=="mm").lower()}">{u}</button>' for u in ('mm','cm','m')) + '</div>'
corpo = CSSE + f'''<main class="wrap" style="padding:8px max(3vw,14px) 48px"><div class="esc">
<div class="lin"><span id="l1">Tamanho atual da peça</span>{UN.replace('class="un"','class="un" data-c="a"')}</div>
<input class="grande" id="ea" type="number" min="0" step="any" inputmode="decimal" placeholder="0" aria-labelledby="l1">
<div class="seta" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0-6-6m6 6 6-6"/></svg></div>
<div class="lin"><span id="l2">Tamanho que você quer</span>{UN.replace('class="un"','class="un" data-c="b"')}</div>
<input class="grande" id="eb" type="number" min="0" step="any" inputmode="decimal" placeholder="0" aria-labelledby="l2">
<div class="resE vazio" id="res" role="status"><b id="pct">--%</b><p id="txt">Preencha os dois tamanhos para ver a escala</p></div>
<div class="acoes"><button type="button" class="pri" id="cop" disabled>Copiar escala</button><button type="button" id="limpar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/></svg>Limpar</button></div>
<p class="dica">Use a mesma medida nos dois campos (ex.: a altura). No fatiador, selecione a peça, deixe a <b>escala uniforme</b> ligada (cadeado fechado) e digite a porcentagem.</p>
</div></main>'''
JS_ESC = r"""<script>
{const $=id=>document.getElementById(id),n=v=>parseFloat(String(v).replace(',','.'))||0,F={mm:1,cm:10,m:1000},u={a:'mm',b:'mm'},f=(v,d)=>v.toLocaleString('pt-BR',{maximumFractionDigits:d});let val='';
document.querySelectorAll('.un').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;u[g.dataset.c]=b.dataset.u;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));calc()}));
function calc(){const a=n($('ea').value)*F[u.a],b=n($('eb').value)*F[u.b],r=$('res');
 if(!a||!b){r.classList.add('vazio');$('pct').textContent='--%';$('txt').textContent='Preencha os dois tamanhos para ver a escala';$('cop').disabled=true;val='';return}
 const k=b/a,p=k*100;val=p.toFixed(2);r.classList.remove('vazio');$('pct').textContent=f(p,2)+'%';$('cop').disabled=false;
 $('txt').textContent=Math.abs(k-1)<1e-4?'Mesmo tamanho: não precisa mudar a escala':k>1?`A peça fica ${f(k,2)}× maior`:`A peça fica ${f((1-k)*100,1)}% menor`}
['ea','eb'].forEach(i=>$(i).addEventListener('input',calc));
$('cop').addEventListener('click',()=>{if(!val)return;navigator.clipboard&&navigator.clipboard.writeText(val);$('cop').textContent='Copiado ✓';setTimeout(()=>$('cop').textContent='Copiar escala',1500)});
$('limpar').addEventListener('click',()=>{$('ea').value='';$('eb').value='';calc();$('ea').focus()});
calc();}
</script>
"""
pagina('escala', 'Calculadora de Escala', 'Descubra a escala em % para ampliar ou reduzir uma peça no fatiador.', 'Coloque o tamanho atual e o tamanho que você quer: a calculadora mostra a porcentagem para digitar no fatiador.', corpo, JS_ESC)

# ---------- Checklist ----------
corpo = CSSU + '''<style>.ck{display:grid;gap:8px}.ck label{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:12px;background:#0c0d0f;border:1px solid #1d2023;cursor:pointer;font-size:15px;line-height:1.45}.ck label:hover{border-color:#2a2d31}.ck input{width:20px;height:20px;margin-top:1px;accent-color:#00e485;flex:none}.ck label:has(input:checked){border-color:#00e48555;background:#0d1a14}.ck label:has(input:checked) span{color:#8c9096;text-decoration:line-through}.ck small{display:block;color:#6e7378;font-size:13px;text-decoration:none!important;margin-top:2px}
.prog{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.prog .barra{flex:1;min-width:180px;height:10px;border-radius:99px;background:#1d2023;overflow:hidden}.prog .barra i{display:block;height:100%;background:#00e485;border-radius:99px;transition:width .2s}</style>
<main class="gen um"><div class="painel"><section class="bloco"><div class="prog"><b id="pt">0 de 0</b><div class="barra"><i id="pb"></i></div><button type="button" class="bx2" id="zerar">Começar de novo</button></div><p class="dica">Fica salvo neste navegador. Use antes de cada impressão importante.</p></section><div id="grupos" style="display:grid;gap:16px"></div></div></main>'''
JS_CK = r'''<script>
{const G=[['Antes de imprimir',[['Mesa limpa','Lave a placa com água e detergente ou passe álcool isopropílico. Nada de dedos na área de impressão.'],['Filamento seco','PETG, TPU e nylon absorvem umidade: estalos e fios indicam que precisa secar.'],['Filamento certo no fatiador','Tipo e marca do filamento iguais aos que estão na impressora.'],['Placa certa no fatiador','Textura, lisa ou de alta temperatura: a temperatura da mesa muda.'],['Bico certo no fatiador','0,4 mm, 0,2 mm… o diâmetro precisa bater com o instalado.'],['Peça bem apoiada','Maior face plana na mesa, suportes onde há balanço acima de 45°.'],['Brim ou aba para peças altas e finas','Evita que a peça descole ou tombe.'],['Carretel livre','Sem nós, sem enroscar no suporte, com filamento suficiente para a peça toda.']]],
['Primeiros minutos',[['Primeira camada bem espalhada','Linhas levemente achatadas e coladas umas nas outras, sem falhas.'],['Nada descolando nos cantos','Se levantar, pare e limpe a mesa ou aumente a temperatura dela.'],['Sem barulho de engrenagem pulando','Estalos na extrusora indicam entupimento ou temperatura baixa.']]],
['Depois de imprimir',[['Esperar a mesa esfriar','As peças soltam sozinhas com a mesa fria, sem forçar a placa.'],['Limpar restos da mesa e do bico','Deixa tudo pronto para a próxima.'],['Guardar o filamento','Em saco com sílica ou caixa seca, principalmente PETG e TPU.'],['Anotar as horas de impressão','Mantém a Manutenção em dia (Minha oficina → Manutenção).']]]];
const $=id=>document.getElementById(id);let st={};try{st=JSON.parse(localStorage.getItem('filow_checklist')||'{}')}catch(e){}
$('grupos').innerHTML=G.map(([t,it],gi)=>`<section class="bloco"><h2><span class="n">${gi+1}</span>${t}</h2><div class="ck">${it.map(([a,b],i)=>`<label><input type="checkbox" data-k="${gi}-${i}"${st[gi+'-'+i]?' checked':''}><span>${a}<small>${b}</small></span></label>`).join('')}</div></section>`).join('');
function prog(){const c=[...document.querySelectorAll('[data-k]')],k=c.filter(x=>x.checked).length;$('pt').textContent=k+' de '+c.length+(k===c.length?' · tudo certo!':'');$('pb').style.width=(k/c.length*100)+'%'}
document.addEventListener('change',e=>{if(!e.target.dataset.k)return;st[e.target.dataset.k]=e.target.checked;try{localStorage.setItem('filow_checklist',JSON.stringify(st))}catch(_){}prog()});
$('zerar').addEventListener('click',()=>{st={};try{localStorage.removeItem('filow_checklist')}catch(_){}document.querySelectorAll('[data-k]').forEach(x=>x.checked=false);prog()});prog();}
</script>
'''
pagina('checklist', 'Checklist de Impressão 3D', 'Checklist para imprimir em 3D sem erro.', 'O passo a passo para conferir antes, durante e depois de cada impressão e evitar as falhas mais comuns.', corpo, JS_CK)

# ---------- Combinação de cores ----------
corpo = CSSU + '''<style>.sws{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:14px}.sw2{border-radius:14px;overflow:hidden;border:1px solid #1d2023;background:#0c0d0f}.sw2 i{display:block;height:84px}.sw2 div{padding:10px 12px;font-size:13px;display:grid;gap:2px}.sw2 b{font-size:14px}.sw2 span{color:#8c9096}
.fils{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.fils button{width:34px;height:34px;border-radius:50%;border:2px solid #2a2d31;cursor:pointer}.fils button:hover{transform:scale(1.1)}
.mix{display:grid;gap:10px}.mixl{display:grid;grid-template-columns:56px minmax(0,1fr) 90px 40px;gap:10px;align-items:center}.mixl input[type=color]{width:56px;height:44px;border:0;background:none;cursor:pointer}.mixl .in{min-height:44px}.res5{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:16px}.res5 i{width:120px;height:120px;border-radius:18px;border:1px solid #2a2d31}</style>
<main class="gen um"><div class="painel">
<div class="abas3" role="tablist"><button type="button" role="tab" data-a="comb" aria-selected="true">Combinar cores</button><button type="button" role="tab" data-a="mist" aria-selected="false">Misturador de tintas</button></div>
<section class="bloco" data-p="comb"><h2>Escolha a cor principal</h2>
<div class="cps"><label class="cp"><span>Cor principal</span><div class="in"><input type="color" id="cbase" value="#00e485"><span class="u" id="cnome"></span></div></label><div class="cp"><span>Tipo de combinação</span><div class="seg" id="harm"><button type="button" data-v="comp" aria-pressed="true">Complementar</button><button type="button" data-v="ana" aria-pressed="false">Análoga</button><button type="button" data-v="tri" aria-pressed="false">Tríade</button><button type="button" data-v="mono" aria-pressed="false">Tons da mesma cor</button><button type="button" data-v="neutro" aria-pressed="false">Com neutros</button></div></div></div>
<p class="dica" style="margin-top:12px">Ou comece por uma cor comum de filamento:</p><div class="fils" id="fils"></div>
<div class="sws" id="sws"></div><p class="dica">Cada cor mostra o filamento comum mais parecido. Cores na tela variam um pouco do filamento real.</p></section>
<section class="bloco" data-p="mist" hidden><h2>Misture tintas e veja a cor final</h2><div class="mix" id="mix"></div>
<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button type="button" class="bx2" id="madd">+ Adicionar tinta</button></div>
<div class="res5"><i id="mres"></i><div><b style="font-size:20px" id="mhex"></b><p class="dica" id="mtxt" style="margin:4px 0 0"></p></div></div>
<p class="dica">Simulação aproximada de mistura de tintas (subtrativa), como acrílica para pintar peças. Sempre teste uma amostra pequena antes.</p></section>
</div></main>'''
JS_COR = r'''<script>
{const $=id=>document.getElementById(id);
const FIL=[['Branco','#f4f4f2'],['Preto','#1d1d1f'],['Cinza','#8e9089'],['Prata','#a6a9aa'],['Vermelho','#c12e1f'],['Laranja','#ff6a13'],['Amarelo','#f4d53f'],['Verde','#00ae42'],['Verde menta','#a6e3c5'],['Azul','#0a2989'],['Azul céu','#56b7e6'],['Ciano','#0086d6'],['Roxo','#5e43b7'],['Lilás','#ae96d4'],['Rosa','#f55a74'],['Rosa claro','#f7c0d0'],['Marrom','#7d6556'],['Bege','#d3c5a3'],['Dourado','#e4bd68'],['Bronze','#847d48'],['Vinho','#6a1b29'],['Turquesa','#00b1b7'],['Verde oliva','#6f7a3d'],['Verde limão','#8ec641'],['Verde escuro','#1e5b3a'],['Azul marinho','#1b2a4a'],['Magenta','#c2338f'],['Pêssego','#f4a988'],['Areia','#e5d3b3'],['Verde neon Filow','#00e485']];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toH=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
function hsl(h){let[r,g,b]=hx(h).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,H=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H*=60}return[H,s,l]}
function deHsl(H,s,l){H=((H%360)+360)%360;const k=n=>(n+H/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return toH([f(0),f(8),f(4)].map(v=>v*255))}
function lab(h){const l=hx(h).map(v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92});let x=(l[0]*.4124+l[1]*.3576+l[2]*.1805)/.95047,y=l[0]*.2126+l[1]*.7152+l[2]*.0722,z=(l[0]*.0193+l[1]*.1192+l[2]*.9505)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);return[116*y-16,500*(x-y),200*(y-z)]}
const FL=FIL.map(([n,x])=>[n,lab(x)]);
function perto(h){const c=lab(h);let m=null,d=1e9;for(const[n,q]of FL){const e=(c[0]-q[0])**2+(c[1]-q[1])**2+(c[2]-q[2])**2;if(e<d){d=e;m=n}}return m}
let harm='comp';
function comb(){const b=$('cbase').value,[H,S,L]=hsl(b);$('cnome').textContent=perto(b);let L2=[];
 if(harm==='comp')L2=[b,deHsl(H+180,S,L),deHsl(H,S,Math.min(.92,L+.3)),deHsl(H+180,S,Math.max(.12,L-.2))];
 if(harm==='ana')L2=[deHsl(H-30,S,L),b,deHsl(H+30,S,L),deHsl(H+60,S*.8,L)];
 if(harm==='tri')L2=[b,deHsl(H+120,S,L),deHsl(H+240,S,L)];
 if(harm==='mono')L2=[deHsl(H,S,Math.max(.1,L-.3)),deHsl(H,S,Math.max(.15,L-.15)),b,deHsl(H,S,Math.min(.9,L+.15)),deHsl(H,S,Math.min(.95,L+.3))];
 if(harm==='neutro')L2=[b,'#1d1d1f','#f4f4f2','#8e9089'];
 $('sws').innerHTML=L2.map(c=>`<div class="sw2"><i style="background:${c}"></i><div><b>${perto(c)}</b><span>${c.toUpperCase()}</span></div></div>`).join('')}
$('fils').innerHTML=FIL.map(([n,c])=>`<button type="button" title="${n}" style="background:${c}" data-c="${c}"></button>`).join('');
$('fils').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;$('cbase').value=b.dataset.c;comb()});
$('cbase').addEventListener('input',comb);
$('harm').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;harm=b.dataset.v;$('harm').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));comb()});
document.querySelector('.abas3').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('.abas3 button').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('[data-p]').forEach(s=>s.hidden=s.dataset.p!==b.dataset.a)});
let tintas=[['#f4d53f',1],['#0a2989',1]];
function rmix(){$('mix').innerHTML=tintas.map(([c,p],i)=>`<div class="mixl"><input type="color" value="${c}" data-i="${i}" data-k="c" aria-label="Cor da tinta ${i+1}"><span>${perto(c)}</span><label class="cp"><div class="in"><input type="number" min="0" step="1" value="${p}" data-i="${i}" data-k="p" aria-label="Partes"><span class="u">partes</span></div></label>${tintas.length>2?`<button type="button" class="copiar" data-rm="${i}" aria-label="Remover">×</button>`:'<span></span>'}</div>`).join('');calc()}
/* mistura no espaço RYB (vermelho, amarelo, azul), como tinta: amarelo + azul = verde */
function rgb2ryb([r,g,b]){const w=Math.min(r,g,b);r-=w;g-=w;b-=w;const mg=Math.max(r,g,b);let y=Math.min(r,g);r-=y;g-=y;if(b&&g){b/=2;g/=2}y+=g;b+=g;const my=Math.max(r,y,b);if(my){const n=mg/my;r*=n;y*=n;b*=n}return[r+w,y+w,b+w]}
function ryb2rgb([r,y,b]){const w=Math.min(r,y,b);r-=w;y-=w;b-=w;const my=Math.max(r,y,b);let g=Math.min(y,b);y-=g;b-=g;if(b&&g){b*=2;g*=2}r+=y;g+=y;const mg=Math.max(r,g,b);if(mg){const n=my/mg;r*=n;g*=n;b*=n}return[r+w,g+w,b+w]}
function calc(){const tot=tintas.reduce((s,[,p])=>s+(+p||0),0)||1;let acc=[0,0,0],esc=0;
 for(const[c,p]of tintas){const w=(+p||0)/tot,q=rgb2ryb(hx(c)),k=hx(c);acc=acc.map((a,i)=>a+w*q[i]);esc+=w*(1-Math.max(...k)/255)}
 let rgb=ryb2rgb(acc);const m=Math.max(...rgb)||1,alvo=255*(1-esc);rgb=rgb.map(v=>v*Math.min(1.6,alvo/m));
 const res=toH(rgb);$('mres').style.background=res;$('mhex').textContent=res.toUpperCase();$('mtxt').textContent='Parecido com: '+perto(res)+' · '+tintas.map(([c,p])=>`${p} ${p==1?'parte':'partes'} de ${perto(c).toLowerCase()}`).join(' + ')}
$('mix').addEventListener('input',e=>{const i=+e.target.dataset.i;if(isNaN(i))return;if(e.target.dataset.k==='c'){tintas[i][0]=e.target.value;e.target.nextElementSibling.textContent=perto(e.target.value)}else tintas[i][1]=Math.max(0,+e.target.value||0);calc()});
$('mix').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;tintas.splice(+b.dataset.rm,1);rmix()});
$('madd').addEventListener('click',()=>{if(tintas.length<6){tintas.push(['#f4f4f2',1]);rmix()}});
comb();rmix();}
</script>
'''
pagina('cores', 'Combinação de Cores', 'Combine cores de filamento e misture tintas para peças 3D.', 'Monte paletas que combinam para peças multicor, veja o filamento mais parecido com cada cor e simule misturas de tinta para pintar suas peças.', corpo, JS_COR)
print('ok2')

# ---------- Biblioteca (Minha oficina) ----------
CSSB = '''<style>.bib{max-width:1240px;margin:0 auto;padding:20px clamp(14px,3vw,40px) 60px;display:grid;gap:16px}
.bib .topo2{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.bib .busca{flex:1 1 240px;max-width:380px}
.gridB{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.cardB{background:var(--card);border:1px solid #1a1c1f;border-radius:16px;overflow:hidden;display:grid;grid-template-rows:auto 1fr}
.cardB .ft{aspect-ratio:4/3;background:#0e1512 center/cover no-repeat;display:grid;place-items:center;color:#3a4a42;border-bottom:1px solid #1a1c1f}
.cardB .cx{padding:12px 14px 14px;display:grid;gap:6px;align-content:start}
.cardB .tp{justify-self:start;font-size:11.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#22d3ee;background:#22d3ee14;border-radius:6px;padding:2px 7px}
.cardB h3{font-size:16px;font-weight:800;line-height:1.25;word-break:break-word}.cardB h3 input{width:100%;font:inherit;background:#0c0d0f;border:1px solid var(--g);border-radius:8px;color:var(--ink);padding:4px 8px}
.cardB .dt{font-size:12.5px;color:#6e7378}
.cardB .ac{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}
.cardB .ac a,.cardB .ac button{min-height:36px;border-radius:10px;border:1px solid #2a2d31;background:#0c0d0f;color:#c9ccca;padding:0 12px;font:inherit;font-size:13.5px;font-weight:700;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer}
.cardB .ac .ab{background:var(--g);border-color:var(--g);color:#04110a;flex:1;justify-content:center}
.cardB .ac .del[data-c]{border-color:#ff8a7a;color:#ff8a7a}
.vazioB{background:var(--card);border:1px dashed #2a2d31;border-radius:16px;padding:28px;text-align:center;color:#a1a5aa}.vazioB a{color:var(--g);font-weight:700}
.bloqB{max-width:560px;margin:10px auto;background:var(--card);border:1px solid #1a1c1f;border-radius:18px;padding:28px;text-align:center;display:grid;gap:12px;justify-items:center}
.bloqB button{min-height:46px;border-radius:12px;border:0;background:var(--g);color:#04110a;font-weight:800;padding:0 22px}
.peso{font-size:12.5px;color:#6e7378;margin:0}</style>'''
corpo = CSSB + f'''<main class="bib">
<div id="bloq" class="bloqB" hidden><h2>Sua biblioteca fica na conta</h2><p class="dica" style="margin:0">Entre ou crie uma conta grátis para guardar chaveiros, letreiros, QR codes, caixas e orçamentos e abrir de novo quando quiser, em qualquer aparelho.</p><button type="button" id="bEntrar">Entrar ou criar conta</button></div>
<div id="area" hidden>
<div class="topo2">{seg("aba", [("pecas","Peças 3D"),("orc","Orçamentos")])}<label class="cp busca"><div class="in"><input id="busca" type="search" placeholder="Buscar pelo nome"></div></label></div>
<div class="seg" id="filtro" style="margin-top:2px"></div>
<div id="lista" class="gridB" aria-live="polite"></div>
<p class="peso" id="peso"></p></div>
</main>'''
JS_BIB = r'''<script type="module">
import * as B from '/assets/bib.js?v=1';
const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dt = s => s ? new Date(s).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit', year: 'numeric'}) : '';
let aba = 'pecas', tipo = '', itens = [], orcs = [];
$('bEntrar').addEventListener('click', () => window.FilowConta && window.FilowConta.abrir('entrar'));
document.querySelector('.seg[data-k=aba]').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; aba = b.dataset.v; marca(); render() });
function marca(){ document.querySelectorAll('.seg[data-k=aba] button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === aba)); $('filtro').hidden = aba !== 'pecas' }
$('busca').addEventListener('input', render);
$('filtro').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tipo = b.dataset.v; render() });
const CUBO = '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>';
function render(){
 const q = $('busca').value.trim().toLowerCase();
 document.querySelectorAll('.seg[data-k=aba] button').forEach(b => b.textContent = (b.dataset.v === 'pecas' ? 'Peças 3D' : 'Orçamentos') + ` (${b.dataset.v === 'pecas' ? itens.length : orcs.length})`);
 if (aba === 'pecas'){
  const tipos = [...new Set(itens.map(i => i.tipo))];
  $('filtro').innerHTML = tipos.length > 1 ? [['', 'Todos'], ...tipos.map(t => [t, (B.TIPOS[t] || {}).nome || t])].map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${v === tipo}">${n}</button>`).join('') : '';
  const L = itens.filter(i => (!tipo || i.tipo === tipo) && (!q || String(i.nome).toLowerCase().includes(q)));
  $('lista').innerHTML = !itens.length ? `<div class="vazioB" style="grid-column:1/-1">Nada guardado ainda. Crie uma peça em <a href="/chaveiro/">Chaveiros</a>, <a href="/letreiro/">Letreiros</a>, <a href="/qrcode/">QR Code 3D</a> ou <a href="/caixas/">Caixas</a> e toque em <b>Salvar na biblioteca</b>.</div>`
   : L.map(i => `<article class="cardB" data-id="${i.id}"><div class="ft" ${i.foto ? `style="background-image:url('${i.foto}')"` : ''}>${i.foto ? '' : CUBO}</div><div class="cx"><span class="tp">${esc((B.TIPOS[i.tipo] || {}).nome || i.tipo)}</span><h3>${esc(i.nome || 'Sem nome')}</h3><span class="dt">Salvo em ${dt(i.atualizado_em)}</span>
    <div class="ac"><a class="ab" href="${(B.TIPOS[i.tipo] || {}).url || '/'}?b=${i.id}">Abrir</a><button type="button" data-a="ren">Renomear</button><button type="button" class="del" data-a="del">Excluir</button></div></div></article>`).join('') || '<div class="vazioB" style="grid-column:1/-1">Nenhum projeto com esse nome.</div>';
  $('peso').textContent = itens.length ? `${itens.length} de ${B.LIMITE} projetos. A biblioteca guarda só as configurações e uma miniatura (poucos KB por projeto); o arquivo 3D é refeito na hora ao abrir.` : '';
 } else {
  const L = orcs.filter(p => !q || String(p.o?.nome).toLowerCase().includes(q));
  $('lista').innerHTML = !orcs.length ? '<div class="vazioB" style="grid-column:1/-1">Nenhum orçamento salvo. Na <a href="/calculadora/">Calculadora de preço</a>, toque em <b>Salvar projeto</b>.</div>'
   : L.map(p => `<article class="cardB"><div class="cx"><span class="tp" style="color:#00e485;background:#00e48514">Orçamento</span><h3>${esc(p.o?.nome || 'Projeto')}</h3><span class="dt">${p.o?.qtd > 1 ? p.o.qtd + ' peças · ' : ''}${p.data ? 'Salvo em ' + dt(p.data) : ''}</span>
    <div class="ac"><a class="ab" href="/calculadora/?p=${encodeURIComponent(p.id)}#calculadora">Abrir na calculadora</a></div></div></article>`).join('') || '<div class="vazioB" style="grid-column:1/-1">Nenhum orçamento com esse nome.</div>';
  $('peso').textContent = '';
 }
}
$('lista').addEventListener('click', async e => {
 const b = e.target.closest('button[data-a]'); if (!b) return; const card = b.closest('[data-id]'), id = card.dataset.id, it = itens.find(x => x.id === id);
 if (b.dataset.a === 'del'){
  if (!b.dataset.c){ b.dataset.c = '1'; b.textContent = 'Confirmar?'; setTimeout(() => { if (b.isConnected){ delete b.dataset.c; b.textContent = 'Excluir' } }, 3000); return }
  b.disabled = true; try { await B.excluir(id); itens = itens.filter(x => x.id !== id); render() } catch(err){ b.disabled = false; b.textContent = 'Erro, tente de novo' }
 }
 if (b.dataset.a === 'ren'){
  const h = card.querySelector('h3'); h.innerHTML = `<input maxlength="80" value="${esc(it.nome)}" aria-label="Novo nome">`; const inp = h.querySelector('input'); inp.focus(); inp.select();
  const fim = async ok => { if (!inp.isConnected) return; const n = inp.value.trim(); if (ok && n && n !== it.nome){ try { await B.renomear(id, n); it.nome = n } catch(err){} } render() };
  inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') fim(true); if (ev.key === 'Escape') fim(false) }); inp.addEventListener('blur', () => fim(true));
 }
});
async function carregar(u){
 $('bloq').hidden = !!u; $('area').hidden = !u; if (!u) return;
 $('lista').innerHTML = '<div class="vazioB" style="grid-column:1/-1">Carregando…</div>';
 try { itens = await B.listar() || [] } catch(e){ itens = []; $('lista').innerHTML = '<div class="vazioB" style="grid-column:1/-1">Não foi possível carregar a biblioteca agora.</div>' }
 try { const {data} = await window.FilowConta.sb.from('dados_usuario').select('projetos').eq('user_id', u.id).maybeSingle(); orcs = (data && Array.isArray(data.projetos)) ? data.projetos : [] } catch(e){ orcs = [] }
 render();
}
marca();
(function liga(){ if (!window.FilowConta) return setTimeout(liga, 60); let uid; window.FilowConta.onUser(u => { const n = u ? u.id : null; if (n === uid) return; uid = n; carregar(u) }) })();
</script>
'''
pagina('biblioteca', 'Biblioteca', 'Seus projetos 3D e orçamentos guardados na conta.', 'Tudo o que você guardou: chaveiros, letreiros, QR codes, caixas e orçamentos da calculadora. Abra, renomeie ou apague quando quiser.', corpo, JS_BIB)
print('ok3')

# ---------- Assinar o Filow Pro ----------
CSSA = '''<style>.ass{max-width:980px;margin:0 auto;padding:20px clamp(14px,3vw,40px) 60px;display:grid;gap:18px}
.stt{border-radius:16px;padding:16px 18px;border:1px solid #1a1c1f;background:var(--card);display:flex;gap:12px;align-items:center;flex-wrap:wrap}.stt b{color:#fff}.stt.ok{border-color:#00e48555;background:#0d1a14}.stt:empty{display:none}
.pls{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.pl{position:relative;background:var(--card);border:1px solid #23262a;border-radius:20px;padding:24px;display:grid;gap:12px;align-content:start}
.pl.dest{border-color:#00e485;background:radial-gradient(120% 100% at 100% 0%,#0c3a2655,#0f1012 60%)}
.pl .sel{position:absolute;top:-11px;right:18px;background:#00e485;color:#04110a;font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 10px;text-transform:uppercase;letter-spacing:.04em}
.pl h2{font-size:20px;font-weight:800}.pl .v{font-size:36px;font-weight:800;letter-spacing:-.02em}.pl .v small{font-size:15px;color:#8c9096;font-weight:600}
.pl .de{color:#6e7378;text-decoration:line-through;font-size:15px;margin-right:6px}.pl .eq{color:#00e485;font-size:14px;font-weight:700;min-height:20px}
.pl ul{list-style:none;padding:0;margin:0;display:grid;gap:7px;font-size:14.5px;color:#c9ccca}.pl li::before{content:"✓ ";color:#00e485;font-weight:800}
.pl button{min-height:50px;border-radius:13px;border:1px solid #2a2d31;background:#0c0d0f;color:#eef0ee;font:inherit;font-weight:800;cursor:pointer}.pl.dest button{background:#00e485;border-color:#00e485;color:#04110a}
.cup{background:var(--card);border:1px solid #1a1c1f;border-radius:18px;padding:20px;display:grid;gap:10px}.cup h2{font-size:17px;font-weight:800}
.cup .ln{display:flex;gap:8px;flex-wrap:wrap}.cup .ln .cp{flex:1 1 220px}.cup .ln button{min-height:46px;border-radius:12px;border:0;background:#00e485;color:#04110a;font-weight:800;padding:0 20px;cursor:pointer}
.cmsg{font-size:14px;margin:0}.cmsg.ok{color:#00e485}.cmsg.er{color:#ff8a7a}
.pag{background:#0d1a14;border:1px solid #00e48555;border-radius:18px;padding:22px;display:grid;gap:12px}.pag h2{font-size:18px;font-weight:800}.pag p{margin:0;color:#c9ccca}
.pag a.zap{justify-self:start;min-height:48px;border-radius:13px;background:#25d366;color:#04110a;font-weight:800;padding:0 20px;display:inline-flex;align-items:center;gap:8px;text-decoration:none}
.faq{display:grid;gap:8px}.faq details{background:var(--card);border:1px solid #1a1c1f;border-radius:14px;padding:12px 16px}.faq summary{cursor:pointer;font-weight:700}.faq p{color:#a1a5aa;margin:8px 0 0;font-size:14.5px}</style>'''
corpo = CSSA + '''<main class="ass">
<div class="stt" id="stt"></div>
<div class="pls">
 <div class="pl" data-p="mensal"><h2>Mensal</h2><div class="v"><span class="de" hidden></span><span class="pv"></span> <small>/mês</small></div><div class="eq">Cancele quando quiser</div>
  <ul><li>Todas as ferramentas liberadas</li><li>Impressoras e filamentos salvos</li><li>Manutenção e biblioteca</li></ul><button type="button" data-assinar="mensal">Assinar mensal</button></div>
 <div class="pl dest" data-p="anual"><span class="sel">5% de desconto</span><h2>Anual</h2><div class="v"><span class="de" hidden></span><span class="pv"></span> <small>/ano</small></div><div class="eq" id="eqAnual"></div>
  <ul><li>Tudo do plano mensal</li><li>Um pagamento por ano</li><li>Preço garantido por 12 meses</li></ul><button type="button" data-assinar="anual">Assinar anual</button></div>
</div>
<div class="pag" id="pag" hidden><h2>Quase lá!</h2><p id="pagTx"></p><a class="zap" id="zap" target="_blank" rel="noopener">Falar com a Filow no WhatsApp</a><p style="font-size:13px;color:#8c9096">O pagamento automático pelo site está chegando. Enquanto isso, você paga por Pix pelo WhatsApp e a Filow libera sua conta.</p></div>
<section class="cup" id="cupom"><h2>Tem um cupom?</h2>
<div class="ln"><label class="cp"><div class="in"><input id="cod" type="text" placeholder="Digite o código" autocomplete="off" style="text-transform:uppercase"></div></label><button type="button" id="usar">Usar cupom</button></div>
<p class="cmsg" id="cmsg" role="status"></p></section>
<div class="faq">
<details><summary>O que continua grátis?</summary><p>A calculadora de preço com valores digitados à mão: tempo, gramas, preço do filamento e da impressora. Todo o resto faz parte do Filow Pro.</p></details>
<details><summary>Como funciona o cupom de meses grátis?</summary><p>Digite o código acima: o Pro é liberado na hora pelos meses do cupom. Se você já tem o plano, os meses são somados ao fim dele.</p></details>
<details><summary>E se eu não renovar?</summary><p>As ferramentas Pro ficam bloqueadas, mas nada é apagado: suas impressoras, filamentos, manutenção e biblioteca voltam quando você renovar.</p></details>
</div>
</main>'''
JS_ASS = r'''<script>
{const $=id=>document.getElementById(id),P=window.FilowPlano.PRECOS,brl=window.FilowPlano.brl,ZAP='558486489133';
let cupom=null;try{cupom=JSON.parse(sessionStorage.getItem('filow_cupom')||'null')}catch(e){}
const dt=s=>new Date(s).toLocaleDateString('pt-BR');
function preco(pl){const v=P[pl];if(cupom&&cupom.tipo==='desconto'&&(!cupom.plano||cupom.plano===pl))return Math.round(v*(100-cupom.valor))/100;return v}
function precos(){for(const pl of ['mensal','anual']){const c=document.querySelector(`.pl[data-p=${pl}]`),v=preco(pl),d=c.querySelector('.de');c.querySelector('.pv').textContent=brl(v);d.hidden=v===P[pl];d.textContent=brl(P[pl])}
 $('eqAnual').textContent=`Sai por ${brl(preco('anual')/12)} por mês`}
function status(){const c=window.FilowConta,u=c&&c.usuario,pl=c&&c.plano,s=$('stt');
 if(!u){s.className='stt';s.innerHTML='Para assinar ou usar um cupom, <a href="#" data-criar style="color:#00e485;font-weight:700">crie sua conta</a> ou <a href="#" data-entrar style="color:#00e485;font-weight:700">entre</a>.';return}
 if(pl&&pl.admin){s.className='stt ok';s.innerHTML='<b>Você é administrador:</b> todas as ferramentas estão liberadas.';return}
 if(pl&&pl.ativo){s.className='stt ok';s.innerHTML=`<b>Seu Filow Pro está ativo</b> até ${dt(pl.valido_ate)}${pl.plano==='cortesia'?' (cortesia)':''}. Assinar de novo soma o tempo ao fim do plano.`;return}
 s.className='stt';s.innerHTML=pl&&pl.valido_ate?`Seu Filow Pro venceu em ${dt(pl.valido_ate)}. Renove para liberar as ferramentas de novo.`:'Você está no plano grátis: só a calculadora manual está liberada.'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-assinar]');if(!b)return;const c=window.FilowConta;
 if(!c||!c.usuario){c&&c.abrir('criar');return}
 const pl=b.dataset.assinar,v=preco(pl),txt=`Olá! Quero assinar o Filow Pro ${pl} (${brl(v)}${cupom&&cupom.tipo==='desconto'?', cupom '+cupom.codigo:''}). Minha conta no site: ${c.usuario.email}`;
 $('pag').hidden=false;$('pagTx').innerHTML=`Plano <b>${pl}</b>: <b>${brl(v)}</b>${cupom&&cupom.tipo==='desconto'?` com o cupom <b>${cupom.codigo}</b>`:''}. Toque no botão abaixo para pagar por Pix com a Filow; a sua conta (${c.usuario.email}) é liberada assim que o pagamento for confirmado.`;
 $('zap').href=`https://wa.me/${ZAP}?text=${encodeURIComponent(txt)}`;$('pag').scrollIntoView({behavior:'smooth',block:'center'})});
async function usar(){const c=window.FilowConta,m=$('cmsg'),cod=$('cod').value.trim().toUpperCase();if(!cod)return;
 if(!c||!c.usuario){m.className='cmsg er';m.textContent='Entre ou crie sua conta para usar o cupom.';c&&c.abrir('criar');return}
 $('usar').disabled=true;m.className='cmsg';m.textContent='Conferindo…';
 try{const {data,error}=await c.sb.rpc('resgatar_cupom',{p_codigo:cod});if(error)throw error;
  if(!data.ok){m.className='cmsg er';m.textContent=data.motivo||'Cupom inválido.'}
  else if(data.tipo==='meses'){m.className='cmsg ok';m.textContent=`Pronto! ${data.valor} ${data.valor>1?'meses':'mês'} de Filow Pro liberados, até ${dt(data.valido_ate)}.`;cupom=null;sessionStorage.removeItem('filow_cupom');await c.recarregarPlano();status()}
  else{cupom={codigo:cod,tipo:'desconto',valor:+data.valor,plano:data.plano||null};sessionStorage.setItem('filow_cupom',JSON.stringify(cupom));m.className='cmsg ok';m.textContent=`Cupom aplicado: ${cupom.valor}% de desconto${cupom.plano?' no plano '+cupom.plano:''}. Os preços acima já estão com desconto.`;precos()}
 }catch(err){console.error(err);m.className='cmsg er';m.textContent='Não foi possível conferir o cupom agora. Tente de novo.'}
 $('usar').disabled=false}
$('usar').addEventListener('click',usar);$('cod').addEventListener('keydown',e=>{if(e.key==='Enter')usar()});
precos();
(function liga(){if(!window.FilowConta)return setTimeout(liga,60);window.FilowConta.onUser(status)})();
if(location.hash==='#cupom')setTimeout(()=>$('cod').focus(),300);}
</script>
'''
pagina('assinar', 'Filow Pro', 'Assine o Filow Pro e libere todas as ferramentas.', 'Libere todas as ferramentas: Minha oficina, Gerador 3D, otimizador, conversor e utilidades. A calculadora manual continua grátis.', corpo, JS_ASS, livre=True)

# ---------- Cupons (administração) ----------
CSSC = '''<style>.adm{max-width:1100px;margin:0 auto;padding:20px clamp(14px,3vw,40px) 60px;display:grid;gap:16px}
.adm table{width:100%;border-collapse:collapse;font-size:14px}.adm th{text-align:left;color:#8c9096;font-weight:700;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;padding:8px}.adm td{padding:10px 8px;border-top:1px solid #1d2023;vertical-align:middle}
.adm .tw{overflow-x:auto}.adm code{font-weight:800;color:#fff;font-size:14.5px}
.adm .mini{min-height:34px;border-radius:9px;border:1px solid #2a2d31;background:#0c0d0f;color:#c9ccca;padding:0 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}
.adm .mini[data-c]{border-color:#ff8a7a;color:#ff8a7a}
.adm .pri{min-height:46px;border-radius:12px;border:0;background:#00e485;color:#04110a;font-weight:800;padding:0 20px;cursor:pointer}
.adm .pres{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.off{opacity:.45}.ok2{color:#00e485}.er2{color:#ff8a7a}</style>'''
corpo = CSSC + f'''<main class="adm">
<div id="neg" class="bloco" hidden><h2>Somente administradores</h2><p class="dica" style="margin:0">Esta página é da equipe Filow.</p></div>
<div id="tudo" hidden>
<section class="bloco"><h2><span class="n">1</span>Criar cupom</h2>
<div class="pres"><button type="button" class="mini" data-pre="desconto,10,FILAMENTO">Cliente de filamento · 10% off</button><button type="button" class="mini" data-pre="meses,1,IMPRESSORA1M">Comprou impressora · 1 mês</button><button type="button" class="mini" data-pre="meses,2,IMPRESSORA2M">2 meses</button><button type="button" class="mini" data-pre="meses,3,IMPRESSORA3M">3 meses</button></div>
<div class="cps">{cp("Código", '<input id="cCod" type="text" maxlength="30" style="text-transform:uppercase" autocomplete="off"><button type="button" class="mini" id="cGerar" style="margin-left:6px">Gerar</button>')}
<label class="cp"><span>Tipo</span><div class="in"><select id="cTipo"><option value="desconto">Desconto em %</option><option value="meses">Meses grátis</option></select></div></label>
{cp("Valor", num("cVal","",1,"1").replace('<span class="u"></span>','<span class="u" id="cUn">%</span>'))}
<label class="cp" id="cPlCp"><span>Vale no plano</span><div class="in"><select id="cPl"><option value="">Mensal e anual</option><option value="mensal">Só mensal</option><option value="anual">Só anual</option></select></div></label></div>
<div class="cps" style="margin-top:12px">{cp("Quantas pessoas podem usar", '<input id="cMax" type="number" min="1" step="1" placeholder="Sem limite">')}{cp("Vale até", '<input id="cAte" type="date">')}{cp("Nota (para quem é)", '<input id="cNota" type="text" maxlength="80" placeholder="Ex.: clientes de filamento">')}</div>
<div style="display:flex;gap:10px;align-items:center;margin-top:14px;flex-wrap:wrap"><button type="button" class="pri" id="cSalvar">Salvar cupom</button><span id="cMsg" class="dica" style="margin:0"></span></div>
<p class="dica">Cada pessoa usa cada cupom uma vez. Meses grátis são liberados na hora em /assinar/; desconto vale no pagamento.</p></section>
<section class="bloco"><h2><span class="n">2</span>Cupons</h2><div class="tw"><table><thead><tr><th>Código</th><th>Benefício</th><th>Usos</th><th>Validade</th><th>Nota</th><th></th></tr></thead><tbody id="lista"></tbody></table></div></section>
<section class="bloco"><h2><span class="n">3</span>Liberar plano manualmente</h2>
<p class="dica" style="margin:0 0 12px">Para quem pagou por Pix no WhatsApp ou ganhou cortesia. A pessoa precisa ter conta no site.</p>
<div class="cps">{cp("E-mail da conta", '<input id="lEmail" type="email" autocomplete="off">')}<label class="cp"><span>Plano</span><div class="in"><select id="lPl"><option value="mensal">Mensal (30 dias)</option><option value="anual">Anual (365 dias)</option><option value="cortesia">Cortesia</option></select></div></label>{cp("Dias", num("lDias","dias",1,"1"))}</div>
<div style="display:flex;gap:10px;align-items:center;margin-top:14px;flex-wrap:wrap"><button type="button" class="pri" id="lBt">Liberar</button><span id="lMsg" class="dica" style="margin:0"></span></div></section>
<section class="bloco"><h2><span class="n">4</span>Assinantes</h2><div class="tw"><table><thead><tr><th>E-mail</th><th>Plano</th><th>Válido até</th><th>Origem</th></tr></thead><tbody id="ass"></tbody></table></div></section>
</div></main>'''
JS_CUP = r'''<script>
{const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),dt=s=>s?new Date(s).toLocaleDateString('pt-BR'):'—';
const C=()=>window.FilowConta;let cupons=[];
function tipoUI(){const m=$('cTipo').value==='meses';$('cUn').textContent=m?'meses':'%';$('cPlCp').hidden=m;$('cVal').max=m?24:100}
$('cTipo').addEventListener('change',tipoUI);
$('cGerar').addEventListener('click',()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='FILOW-';for(let i=0;i<5;i++)s+=a[Math.floor(Math.random()*a.length)];$('cCod').value=s});
document.querySelector('.pres').addEventListener('click',e=>{const b=e.target.closest('[data-pre]');if(!b)return;const [t,v,c]=b.dataset.pre.split(',');$('cTipo').value=t;$('cVal').value=v;$('cCod').value=c;$('cNota').value=t==='meses'?'Clientes que compraram impressora':'Clientes de filamento';tipoUI()});
$('lPl').addEventListener('change',()=>{$('lDias').value=$('lPl').value==='anual'?365:30});$('lDias').value=30;
async function carregar(){
 const [a,b]=await Promise.all([C().sb.rpc('admin_cupons'),C().sb.rpc('admin_assinantes')]);
 cupons=a.data||[];
 $('lista').innerHTML=cupons.length?cupons.map(c=>`<tr class="${c.ativo?'':'off'}"><td><code>${esc(c.codigo)}</code></td><td>${c.tipo==='meses'?`${+c.valor} ${+c.valor>1?'meses':'mês'} grátis`:`${+c.valor}% off${c.plano?' ('+c.plano+')':''}`}</td><td>${c.usos}${c.usos_max?' / '+c.usos_max:''}</td><td>${dt(c.valido_ate)}</td><td>${esc(c.nota||'')}</td>
  <td style="display:flex;gap:6px;flex-wrap:wrap"><button class="mini" data-a="msg" data-c2="${esc(c.codigo)}">Copiar mensagem</button><button class="mini" data-a="tog" data-c2="${esc(c.codigo)}">${c.ativo?'Pausar':'Ativar'}</button><button class="mini" data-a="del" data-c2="${esc(c.codigo)}">Excluir</button></td></tr>`).join(''):'<tr><td colspan="6" class="dica">Nenhum cupom ainda.</td></tr>';
 const A=b.data||[];$('ass').innerHTML=A.length?A.map(x=>`<tr><td>${esc(x.email)}</td><td>${esc(x.plano||'')}</td><td class="${new Date(x.valido_ate)>new Date()?'ok2':'er2'}">${dt(x.valido_ate)}</td><td>${esc(x.origem||'')}</td></tr>`).join(''):'<tr><td colspan="4" class="dica">Ninguém assinou ainda.</td></tr>'}
$('cSalvar').addEventListener('click',async()=>{const m=$('cMsg'),cod=$('cCod').value.trim().toUpperCase();
 if(!/^[A-Z0-9_-]{3,30}$/.test(cod)){m.className='dica er2';m.textContent='Código: 3 a 30 letras, números, - ou _.';return}
 const p={codigo:cod,tipo:$('cTipo').value,valor:$('cVal').value,plano:$('cTipo').value==='meses'?'':$('cPl').value,usos_max:$('cMax').value,valido_ate:$('cAte').value?$('cAte').value+'T23:59:59-03:00':'',nota:$('cNota').value,ativo:true};
 if(!(+p.valor>0)){m.className='dica er2';m.textContent='Informe o valor.';return}
 const {error}=await C().sb.rpc('admin_salvar_cupom',{p});if(error){m.className='dica er2';m.textContent='Não salvou: '+error.message;return}
 m.className='dica ok2';m.textContent=`Cupom ${cod} salvo ✓`;carregar()});
$('lista').addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const c=cupons.find(x=>x.codigo===b.dataset.c2);if(!c)return;
 if(b.dataset.a==='msg'){const t=c.tipo==='meses'?`Presente da Filow: ${+c.valor} ${+c.valor>1?'meses':'mês'} grátis do Filow Pro! Crie sua conta em makernova.com.br/assinar e use o cupom ${c.codigo}.`:`Cupom Filow: ${+c.valor}% de desconto no Filow Pro. Acesse makernova.com.br/assinar e use o código ${c.codigo}.`;try{await navigator.clipboard.writeText(t);b.textContent='Copiado ✓'}catch(err){prompt('Copie a mensagem:',t)}setTimeout(()=>b.textContent='Copiar mensagem',1500)}
 if(b.dataset.a==='tog'){await C().sb.rpc('admin_salvar_cupom',{p:{...c,ativo:!c.ativo,valor:String(c.valor),usos_max:c.usos_max??'',valido_ate:c.valido_ate??'',plano:c.plano??''}});carregar()}
 if(b.dataset.a==='del'){if(!b.dataset.c){b.dataset.c='1';b.textContent='Confirmar?';setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.textContent='Excluir'}},3000);return}await C().sb.rpc('admin_excluir_cupom',{p_codigo:c.codigo});carregar()}});
$('lBt').addEventListener('click',async()=>{const m=$('lMsg'),em=$('lEmail').value.trim(),d=Math.round(+$('lDias').value);if(!em||!(d>0)){m.className='dica er2';m.textContent='Preencha o e-mail e os dias.';return}
 const {data,error}=await C().sb.rpc('liberar_plano',{p_email:em,p_dias:d,p_plano:$('lPl').value});
 if(error){m.className='dica er2';m.textContent=/Nenhuma conta/.test(error.message)?'Não existe conta com esse e-mail. Peça para a pessoa criar a conta primeiro.':'Não liberou: '+error.message;return}
 m.className='dica ok2';m.textContent=`Liberado até ${dt(data)} ✓`;$('lEmail').value='';carregar()});
tipoUI();
(function liga(){if(!window.FilowConta)return setTimeout(liga,60);window.FilowConta.onUser(u=>{const adm=!!(u&&C().plano&&C().plano.admin);$('neg').hidden=adm;$('tudo').hidden=!adm;if(adm)carregar()})})();}
</script>
'''
pagina('cupons', 'Cupons e assinantes', 'Administração de cupons e planos.', 'Crie cupons de desconto ou de meses grátis, libere planos manualmente e veja quem assina.', corpo, JS_CUP, livre=True)
print('ok4')
