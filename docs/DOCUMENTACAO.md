# Ferramentas Filow (makernova.com.br): documentação técnica completa

> **Para quem é este documento:** um programador ou outra IA que precise entender, manter, consertar ou refazer o site do zero.
> Ele é atualizado a cada mudança. O histórico detalhado de alterações está em [`HISTORICO.md`](HISTORICO.md).
>
> **Última atualização:** 08/12/2026.

---

## 1. Visão geral

| Item | Valor |
|---|---|
| Empresa | FILOW LTDA, CNPJ 47.306.874/0001-35, loja geek/maker no Partage Norte Shopping, Natal/RN |
| Slogan | **Colecione, Crie, Explore** |
| O que é o site | Portal gratuito de ferramentas para quem imprime em 3D (clientes da Filow) |
| Endereço atual | https://makernova.com.br (domínio **provisório**, de teste; será trocado antes da divulgação, ver §10) |
| Contato | fillowd3@gmail.com (com **dois "l"**) |
| Instagram | @filow.lab |

**Ferramentas no ar:**

1. **Minha oficina** (só com conta): Minhas impressoras, Meus filamentos, Manutenção e Biblioteca.
2. **Precificação:** Calculadora de preço (o modo "Avançado: arquivo fatiado" fica dentro dela). Novos itens desse grupo entram no fim da lista.
3. **Ferramentas 3D:** Otimizador de projetos 3MF e Conversor de 3MF.
4. **Gerador 3D:** Chaveiros, Letreiros, QR Code 3D e Caixas e organizadores (geram arquivos 3MF/STL no navegador).
5. **Utilidades:** Calculadora de escala (tamanho atual → tamanho desejado = % para o fatiador), Combinação de cores (com misturador de tintas) e Checklist de impressão.
6. **Configurações:** perfil com foto, conta, preferências, plano e pagamento, dados (LGPD).

**Tecnologia:**

- O site é **estático**: HTML, CSS e JavaScript puros, sem framework e sem etapa de build.
- Tudo o que mexe em arquivo (3MF, G-code) roda **no navegador** do usuário. Nenhum arquivo é enviado para servidor.
- Contas e dados salvos ficam no **Supabase** (Postgres e autenticação).

---

## 2. Onde está cada coisa

| Peça | Onde | Observações |
|---|---|---|
| Código do site | GitHub: **`fillowd3-collab/calculadora-filow`** | Repositório **público**. **Nunca** coloque segredos nele. |
| Hospedagem | **GitHub Pages**, a partir do branch `main` (raiz) | O branch `gh-pages` é mantido igual ao `main` (sempre publicamos nos dois). |
| Domínio | **makernova.com.br**, registrado na **GoDaddy** | O arquivo `CNAME` do repositório contém `makernova.com.br`. "Enforce HTTPS" está ligado no GitHub Pages. |
| DNS (GoDaddy) | 4 registros **A**: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; registro **CNAME** `www` → `fillowd3-collab.github.io` | São os IPs oficiais do GitHub Pages. |
| Banco e contas | **Supabase**, organização "Filow", projeto "Filow" (plano gratuito, região sa-east-1, São Paulo) | Ref `pkdldbawbvvgkuwczlom`, URL `https://pkdldbawbvvgkuwczlom.supabase.co` |
| Login com Google | **Google Cloud**, projeto "Filow" (ID `possible-coast-517115-j4`), conta fillowd3@gmail.com | Google Auth Platform. App publicado "Em produção", público Externo. |
| Calculadora pessoal do dono | Arquivo `Calculadora 3D FILOW.html` (nesta pasta da área de trabalho) e um artifact privado no Claude | Versão **com os dados pessoais** do dono (impressoras e preços reais). Não vai para o GitHub. |

### Chaves e credenciais

- **Chave publicável do Supabase:** `sb_publishable__htV09ojt00YczXr35UJFA_Axhr0h9J`. É **pública por natureza**, fica no código do navegador, e a proteção dos dados é feita pelas regras RLS do banco.
- **ID do cliente Google (OAuth):** `50450320260-cunskt999g66j6vegqmhv0o7uqjn7prk.apps.googleusercontent.com`. Também é público.
- **Chaves secretas:**
  - O login com Google **não usa chave secreta**, porque usa o método "ID token" (§6.2).
  - Existem duas chaves secretas criadas no Google Cloud (uma termina em `-jof`, a outra em `BsJ7`). Elas **não estão em uso** e podem ser apagadas no Google Cloud (Clientes → Site makernova → ⓘ → Chaves secretas).
- **Nunca** coloque no repositório a chave `service_role`/secret do Supabase, a senha do banco nem chaves secretas do Google.

---

## 3. Estrutura de arquivos do repositório

```
/
├── index.html                 Página inicial (portal: slogan, porta "Catálogo", porta "Ferramentas", loja física)
├── catalogo/index.html        Catálogo de produtos da loja (filtro por categoria, busca, pedido pelo WhatsApp)
├── privacidade.html           Política de privacidade (LGPD)
├── CNAME                      Domínio do GitHub Pages
├── favicon.svg / favicon.ico / favicon-48.png / apple-touch-icon.png
├── assets/
│   ├── menu.js / menu.css     Menu lateral comum a todas as páginas (lista de ferramentas = CATS)
│   ├── conta.js / conta.css   Login/cadastro comum (Supabase + Google), janela de conta
│   ├── tema.css               Ajustes do tema visual comuns (grade no fundo, cabeçalhos)
│   ├── zip3mf.js              Leitor/gravador de ZIP (3MF) no navegador
│   ├── manutencao.js          Lógica da manutenção + alerta fixo em todas as páginas
│   ├── gerador3d.js           Motor 3D dos geradores (texto → polígonos → peças → 3MF/STL)
│   ├── texto3d.js / qr3d.js / caixa3d.js   Lógica de cada gerador
│   ├── gerador.css            Layout comum dos geradores e utilidades
│   ├── lib/                   Bibliotecas hospedadas no próprio site (ver §5.10)
│   └── perfis/                Perfis de máquina das impressoras (usados pelo Conversor)
│       ├── indice.json        Índice: modelo → nome do perfil no Bambu Studio (bs) / Orca (orca), mesa, altura, nº de bicos
│       ├── bs/<modelo>.json   Perfil "achatado" do Bambu Studio
│       └── orca/<modelo>.json Perfil "achatado" do OrcaSlicer
├── calculadora/index.html     Calculadora de preço (abas Calculadora, Filamentos, Impressoras, Painel)
├── otimizador/index.html      Otimizador de projetos 3MF
├── conversor/index.html       Conversor de 3MF entre impressoras
├── manutencao/index.html      Sugestão de manutenção por horas de uso
├── chaveiro/ letreiro/ qrcode/ caixas/   Geradores 3D (páginas geradas por ferramentas/gerar_paginas.py)
├── biblioteca/            Biblioteca da Minha oficina (também gerada por gerar_paginas.py)
│   (assets/bib.js = acesso à tabela public.biblioteca)
├── escala/ cores/ checklist/  Utilidades (também geradas por ferramentas/gerar_paginas.py)
├── configuracoes/index.html   Configurações da conta
├── previa/a|b|c|d/            Prévias de visual (não aparecem no menu; podem ser apagadas)
├── supabase/                  SQL para recriar o banco (rodar em ordem: 01, 02, 03)
├── ferramentas/index.html     Lista de todas as ferramentas (destaque + busca + cards por categoria; era a página inicial até 08/12/2026)
├── ferramentas/gerar_perfis_impressoras.py   Script que gera assets/perfis a partir dos repositórios dos fatiadores
├── ferramentas/gerar_paginas.py   Gera as páginas dos geradores 3D e utilidades a partir de um molde comum
└── docs/                      Esta documentação + histórico
```

**Cache:** os arquivos comuns são carregados com `?v=N`, por exemplo `/assets/menu.js?v=13`. Ao mudar um arquivo de `assets/`, **aumente o número em todas as páginas** que o usam, senão os navegadores continuam com a versão antiga.

---

## 4. Identidade visual

- **Tema (desde 08/12/2026): "geek/colecionador"**, escuro, inspirado em caixa de colecionável: cores chapadas, contorno grosso (2–3 px), **sombra dura deslocada** (ex.: `4px 4px 0 #000`), títulos em **Archivo** pesado e largo (`font-stretch:112%`, peso 900). **Sem** brilho neon, **sem** degradês e **sem** grade no fundo (o dono achou o visual anterior "com cara de IA").
- Tudo isso fica em `assets/tema.css` (carregado depois dos outros CSS em todas as páginas do menu), que sobrepõe os estilos das páginas. A página inicial e o catálogo têm o estilo escrito na própria página.
- Botões principais (`.b1`, `.pri`): verde chapado, contorno preto, sombra dura. Etiqueta "Novo": adesivo amarelo `#ffd23f` levemente torto.
- **Cores:**
  - fundo `#09090b`;
  - cards `#0f1012`;
  - menu `#0d0e10`;
  - linhas `#1a1c1f` / `#1d2023`;
  - destaque verde Filow `#00e485`;
  - preto da marca `#1e1e1e`.
- **Cores das categorias** (no menu e nos cards):
  - Minha oficina `#38bdf8`;
  - Precificação `#00e485`;
  - Ferramentas 3D `#fb7185`;
  - Utilidades `#d38cff`.
- **Fontes:** Archivo (títulos, Google Fonts, larguras 100–125, pesos 700–900) e Manrope (texto, pesos 400 a 800).
- **Logo:** "filow" (sem ".lab"), em SVG embutido. O viewBox correto é `306 185 940 420`; um viewBox menor corta o "f". O logo sempre leva para `/`.
- **Fundo:** cor chapada, sem grade.
- **Página inicial (`/`):** título "Colecione, Crie, **Explore.**" e duas portas: Catálogo (azul `#4da3ff`) e Ferramentas (verde).
- **Lista de ferramentas (`/ferramentas/`):**
  - etiqueta "Colecione · Crie · Explore";
  - título "Calcule. Imprima. **Lucre.**";
  - etiquetas de marcas de impressora.
- **Cores das categorias do catálogo:** Impressões 3D `#00e485`, Impressoras `#4da3ff`, Filamentos `#ff9f43`, Materiais 3D `#b58cff`, Ferramentas `#ffd43b`, TCG `#ff6b9d`.
- **Tom dos textos:** português do Brasil, direto, sem jargão.

---

## 5. As ferramentas, uma por uma

### 5.1 Menu lateral (`assets/menu.js`, `assets/menu.css`)

- A lista de ferramentas fica na constante **`CATS`**, que é a mesma lista usada nos cards da página inicial. Formato de cada grupo: `{id, n:nome, c:cor, i:ícone, conta?:1, t:[itens]}`.
- **Item:** `{n, d:descrição, h:link, i:ícone, cor, novo?, breve?, conta?}`.
- **Ordem atual:** Minha oficina, Precificação, Ferramentas 3D, Gerador 3D, Utilidades. Depois vêm o link fixo "Configurações", a área da conta no rodapé e os links Privacidade e Instagram.
- **Comportamento:**
  - no computador, o menu pode ser recolhido (`filow_menu_mini`);
  - no celular, vira uma barra no topo com gaveta "Menu";
  - os grupos abertos ficam salvos em `filow_menu_abertos`;
  - a função `marcar()` destaca a página atual.
- **Ícones:** objeto `I` com caminhos SVG (estilo de linha, 24×24).
- **Sem conta:** o `body` recebe a classe `visitante` (posta por `conta.js`), e itens com `conta:1` mostram um cadeado.

### 5.2 Contas (`assets/conta.js`, `assets/conta.css`)

- Cria a janela `dialog#dlgConta` com:
  - as abas **Entrar** e **Criar conta**;
  - o botão oficial do Google;
  - e-mail e senha;
  - o consentimento LGPD;
  - "Esqueci minha senha" e a definição de nova senha.
- **API global:**
  - `window.FilowConta = {sb, usuario, abrir(modo), onUser(cb), status(texto), perfil(u), avatarHTML(p), atualizar}`;
  - `perfil(u)` devolve `{nome, foto, email, inicial, google, senha}`.
- **Nome e foto:**
  - nome = `user_metadata.nome`, ou `full_name`/`name` (vindos do Google), ou o começo do e-mail;
  - foto = `user_metadata.foto`, ou `avatar_url`/`picture` (do Google);
  - `foto: 'nenhuma'` significa "remover foto".
- **Âncoras:** `#entrar` e `#criar-conta` na URL abrem a janela. Depois do login, a pessoa **continua na mesma página**.
- **Menu:** o rodapé do menu (`#contaLado`) mostra foto, nome, e-mail e o botão Sair, ou o botão "Entrar / Criar conta". Clicar na foto leva para `/configuracoes/`.
- **Biblioteca:** supabase-js **2.110.0** (UMD do jsDelivr).

### 5.3 Calculadora de preço (`calculadora/index.html`)

- **Abas:** `#calculadora`, `#filamentos`, `#impressoras` e `#painel` (Painel só para administradores).
- **Modos:** "Manual" e "Avançado: arquivo fatiado" (`#avancado`, guardado em `calc3d_modo`). O modo avançado lê `.gcode.3mf`, `.3mf` fatiado ou `.gcode`, tira daí o tempo, os gramas por filamento e cor e a impressora, e preenche o cálculo.
- **Fórmula (função `calc`)**, usada para o **lote inteiro**. Tempo e gramas são do projeto inteiro; o preço é dividido pela quantidade de peças.
  - material = Σ(gramas/1000 × R$/kg) × (1 + purga%)
  - energia = W/1000 × horas × R$/kWh (pode ser desligada)
  - máquina = (valor ÷ vida útil em h + manutenção R$/h) × horas
  - falhas = (material + energia + máquina) × taxa% (pode ser desligada)
  - mão de obra = (modelagem h + acabamento h × qtd) × R$/h (pode ser desligada; os campos são em horas + minutos)
  - extras = R$ por peça × qtd
  - preço por peça = arredondamento( custo × (1 + margem%) ÷ (1 − taxa do cartão%) ÷ qtd )
- **Preço padrão por tipo de filamento:** quem tem conta pode definir um R$/kg padrão por tipo (`calc3d_padrao`), que é o usado no cálculo. O dono usa PLA 100, PETG 90, PLA Matte 105 e PLA Silk 115.
- **Catálogo de impressoras:** constante `CATALOGO` com 8 marcas e 49 modelos (`[modelo, bicos, tipo, mesa, watts]`).
- **Sem conta (visitante):**
  - as abas Filamentos e Impressoras ficam **bloqueadas** e mostram o convite `#v-bloq`;
  - na calculadora, cada filamento vira tipo + R$/kg + gramas, com sugestões de preço (`SUG`);
  - a impressora vira modelo + valor pago + vida útil (padrão 30.000 h) + watts + manutenção (objeto `cur.imp`, `impId = null`).
  - Funções: `paraVisitante()`, `renderLinhasVis()`, `renderVisImp()`, `aplicarModo(logado)`.
  - A detecção inicial de login olha se existe a chave `sb-*-auth-token` no localStorage, para não piscar.
- **Com conta:**
  - filamentos, impressoras, preços padrão e projetos salvos sincronizam com a tabela `dados_usuario` (upsert com espera de ~0,9 s);
  - ao entrar, os dados da nuvem são carregados (`aplicarRemoto`).
- **Painel Filow** (administradores):
  - chama `rpc('estatisticas')`, que traz contas, contas ativas, impressoras e filamentos mais cadastrados e filamentos mais usados;
  - para virar administrador, o `user_id` precisa estar na tabela `public.admins` (§6.1).

### 5.4 Otimizador de projetos 3MF (`otimizador/index.html`)

- **Quatro passos:** Projeto, Melhorias, Impressora, Baixar.
- **Funciona com:** projetos do Bambu Studio, OrcaSlicer e derivados (Creality Print, Flashforge Orca, Snapmaker Orca).
- **Atalhos:** 11 atalhos por tipo de peça (detalhe, boneco, mini, dia a dia, chaveiro, mecânica, peça pesada, grande, vaso, rápido, rascunho).
- **Ajuste fino:**
  - grupos de **escolha única**: tipo, camada (de 0,08 a 0,28, conforme o bico), paredes, formato e % de preenchimento, velocidade;
  - grupos de **escolha múltipla**: suporte, mesa, acabamento, resistência, cores (só multicor), especiais (vaso, imprimir por objeto);
  - cada opção mostra "já está assim" quando o projeto já tem aquela configuração.
- **O que muda no arquivo:**
  - edita `Metadata/project_settings.config` (JSON) e pode limpar ajustes por objeto em `model_settings.config`;
  - remove o fatiamento antigo (`plate_*.gcode`, `.md5`, `slice_info.config`).

### 5.5 Conversor de 3MF (`conversor/index.html`)

- **Objetivo:** levar um projeto para outra impressora **sem perder** as configurações de impressão e de filamento, as peças, as cores e as placas.
- **Passo 2 (impressora de destino):**
  - **catálogo por marca** (8 marcas, 48 modelos com perfil; a Anycubic Kobra 4 aparece desativada por não ter perfil);
  - os perfis vêm de `assets/perfis/` e saem dos **perfis oficiais** do Bambu Studio (`bs`) e do OrcaSlicer (`orca`);
  - se o projeto é do Bambu Studio, o site usa o perfil `bs` quando ele existe; senão, usa o `orca`;
  - opção avançada: enviar um "projeto modelo" da impressora de destino, que fica salvo em `filow_destinos`.
- **Regra da troca:**
  - a função `maquina(k)` decide o que é configuração "de máquina": prefixos como `machine_`, `printer_`, `printable_`, `nozzle_` (exceto temperatura do bico), `retract`, `z_hop`, `bed_`, além de uma lista `EXATAS`;
  - o arquivo final tem as configurações do projeto **sem** as de máquina, mais as de máquina do destino;
  - `inherits_group` e `printer_settings_id` passam a apontar para o perfil de sistema do destino;
  - **perfis de impressão e filamento ficam "do projeto"** (`destravarPerfis`, desde 10/12/2026): as posições de impressão e filamento em `inherits_group` e `different_settings_to_system` ficam vazias; `print_settings_id` e `filament_settings_id` ganham o sufixo " (convertido)" (sem o "@BBL P1S" etc.); `compatible_printers`, `compatible_prints` e as condições ficam vazias; `print_compatible_printers` passa a ter só a impressora de destino. Sem isso, o Bambu Studio / Orca viam o perfil como "só da impressora antiga" e trocavam tudo pelo padrão da nova;
  - do perfil do catálogo não são copiados `version`, `_comment`, `name`, `from`, `setting_id`, `instantiation` e `inherits`;
  - listas por bico são ajustadas quando muda o número de bicos;
  - opcionalmente, centraliza as peças na mesa nova (pela matriz de transformação em `3D/3dmodel.model`) e ajusta a altura de camada ao bico.
- **Avisos que o Conversor mostra:**
  - mesa ou altura menor no destino;
  - troca de bico;
  - número diferente de bicos;
  - várias placas;
  - fatiador diferente, por exemplo um projeto do Bambu Studio convertido para Flashforge, que deve ser aberto no Orca.
- **Como regenerar os perfis** (quando saírem impressoras novas):
  1. clone os repositórios `bambulab/BambuStudio` e `SoftFever/OrcaSlicer` (basta a pasta `resources/profiles`) em `/tmp/bambu` e `/tmp/orca`;
  2. rode `python3 ferramentas/gerar_perfis_impressoras.py`;
  3. gere o `indice.json` (mesa, altura, nº de bicos) como descrito no histórico de 08/12.
  - O script resolve a herança (`inherits`) **dentro da pasta da mesma marca** e junta os modelos de G-code (`include`).

### 5.6 Manutenção (`manutencao/index.html` + `assets/manutencao.js`)

- **Requisitos:** precisa de conta e de impressoras cadastradas. Lê `dados_usuario.impressoras` (as horas de uso ficam em `usadas`) e `dados_usuario.manutencao`.
- **Lógica compartilhada** (`assets/manutencao.js`, objeto `window.FilowManut`):
  - `perfil(nome)` classifica a impressora pelo nome:
    - Bambu com hastes de carbono (X1/P1/P2S);
    - Bambu série A (guias de aço);
    - Bambu série H / X2D;
    - fechada (tem filtro);
    - multicor;
    - demais (FDM genérica).
  - `tarefas(p)` monta a lista de tarefas com o intervalo em horas de cada uma.
  - `avalia(t, horas, registro, resp)` calcula a situação de uma tarefa.
  - `resumo(imps, reg)` lista o que está pendente.
  - `verificar()` busca os dados e atualiza os alertas.
- **Pontos fixos:**
  - cada tarefa vence em **múltiplos do intervalo**: o ponto *k* fica em *k* × intervalo horas (ex.: mesa em 50, 100, 150… h);
  - **ponto atual** K = arredondar para baixo(horas ÷ intervalo);
  - a tarefa fica **pendente** ("Fazer agora") se o ponto K ainda não foi marcado como feito;
  - fica **em breve** se faltam ≤ 15% do intervalo para o próximo ponto, e **em dia** nos outros casos.
- **Revisão inicial:** se a impressora já tem horas acima do menor intervalo e ainda não tem registro, a página pergunta "Você fez todas as manutenções corretamente até agora?".
  - **Sim:** todos os pontos já passados contam como feitos (`base = K` para cada tarefa) e o site só avisa dos próximos.
  - **Não / não sei:** todos os pontos passados aparecem no **Histórico** de cada tarefa, para marcar ✓ feito, ✗ não feito ou deixar "?". Há botões para marcar todos de uma vez.
- **Botões:**
  - "Fiz": marca o ponto atual como feito e guarda a data e as horas;
  - "Não fiz": marca como não feito, e a tarefa continua pendente;
  - "Já fiz este": marca o próximo ponto adiantado;
  - "Refazer a revisão": apaga as respostas da impressora.
- **Formato do registro** (`dados_usuario.manutencao`):
  `{ [idImpressora]: { resp:'sim'|'nao', t:{ [idTarefa]: { base:k, c:{ [k]:'f'|'n' }, ult:{h, em} } } } }`.
  O formato antigo (`{h, em}` / `{nao:true}`) é convertido sozinho por `normaliza()`.
- **Alerta fixo em todas as páginas** (para quem tem conta):
  - **contador vermelho pulsante** no item "Manutenção" do menu, no cabeçalho do grupo "Minha oficina" e no botão "Menu" do celular;
  - **aviso no canto da tela** listando as pendências, com o botão "Ver manutenção". Quem fechar o aviso não o vê de novo na mesma sessão, até surgir uma pendência nova.
  - Para funcionar, as páginas carregam `/assets/manutencao.js` depois de `conta.js`.
- **Intervalos usados:**
  - mesa 50 h; bico por fora 50 h; correias 200 h;
  - hastes de carbono 100 h (sem óleo!); guias de aço da A1 150 h; guias 300 h; fuso Z 500 h;
  - cold pull 250 h; extrusora 300 h; ventoinhas 300 h; PTFE 500 h; parafusos 500 h; firmware 300 h;
  - bico 1.000 h; wiper 300 h; filtro de carvão 700 h; multicor e sílica 300 h;
  - placa 2.000 h; correias 4.000 h.
  - Base: wikis da Bambu Lab, guias da Prusa e da Qidi e prática de oficina.
- **Links "Como fazer":**
  - cada tarefa tem um link para o guia **oficial do fabricante**, escolhido pela função `guia(nomeImpressora, idTarefa)` em `assets/manutencao.js`;
  - para a Bambu Lab há guia por tarefa: limpeza da placa, hastes de carbono, correias, cold pull, fuso Z, extrusora, wiper, filtro, PTFE, AMS e troca de hotend;
  - para as outras marcas (Flashforge, Creality, Anycubic, Elegoo, Snapmaker, Qidi), aponta para a página de manutenção do modelo e, quando existe, para o guia específico;
  - sem fabricante reconhecido (por exemplo, WonderMaker), usa o guia geral da Prusa;
  - os links foram conferidos em 08/12/2026; se um fabricante mudar o endereço, ajuste em `guia()`.
- **Atualizar horas:** grava `usadas` na impressora dentro de `dados_usuario.impressoras`.

### 5.7 Configurações (`configuracoes/index.html`)

- **Perfil:**
  - nome (`user_metadata.nome`);
  - foto: a imagem é cortada em quadrado de 256 px (JPEG) e enviada para o bucket `avatares/<id>/foto-<data>.jpg`; o link público fica em `user_metadata.foto`;
  - há a opção "Usar foto do Google".
- **Conta:** mostra o e-mail e a forma de login, permite criar ou trocar a senha (`updateUser({password})`) e sair.
- **Preferências:** menu recolhido e "limpar dados deste navegador" (chaves `calc3d_*` e `filow_destinos`).
- **Plano e pagamento:** só a **interface** existe, com o plano Grátis atual e o "Filow Pro, em breve". **Ainda não há cobrança** (ver §10).
- **Seus dados (LGPD):**
  - "Baixar meus dados" gera um JSON;
  - "Excluir conta" pede que a pessoa digite EXCLUIR, apaga as fotos e chama `rpc('excluir_minha_conta')`.

### 5.8 Página inicial (`index.html`), lista de ferramentas (`ferramentas/index.html`) e catálogo (`catalogo/index.html`)

- **Página inicial (portal):** **sem o menu lateral** (decisão do dono: o menu das ferramentas só aparece para quem entra nas ferramentas). Tem barra própria no topo com logo, links Catálogo / Ferramentas / A loja e botão "Entrar" (`data-entrar`); depois do login o botão vira "Olá, <nome> · Minhas ferramentas" (via `FilowConta.onUser`). Não carrega `menu.js` nem `manutencao.js`. Depois vêm o slogan, duas portas grandes (Catálogo → `/catalogo/`, Ferramentas → `/ferramentas/`) e a faixa da loja física (endereço, WhatsApp, Instagram). Página livre (`data-livre`).
- **Lista de ferramentas (`/ferramentas/`):** o destaque (hero), a busca (atalho de teclado "/") e os cards gerados a partir de `window.FilowMenu.CATS`. Cards com `conta:1` mostram a etiqueta "Com conta" para visitantes. A pasta `ferramentas/` também guarda os scripts Python (não aparecem no site).
- **Catálogo (`/catalogo/`):** os produtos ficam em **`catalogo/produtos.js`** (`window.CATALOGO`), separado da página para ser fácil de editar. Duas abas: **Geek & Nerd** (Estatuetas 3D, Animais 3D, Chaveiros [grupos "Chaveiros 3D" e "Chaveiros normais"], TCG [grupos por jogo/edições + acessórios], Funko Pop & Blokees) e **Impressão 3D** (Impressoras [grupos = marcas, itens = modelos], Filamentos [marcas → tipos → cores, com `hex`], Insumos [grupos Bicos, Mesas, Adesivos, Ferramentas]). Cada item: `{nome, desc, preco, disp, status}`; `status` (impressoras): `pronta` (Pronta entrega), `reserva` (Consulte e reserve), `encomenda` (Sob encomenda), `indisponivel`; categoria pode ter `aviso` (faixa branca no topo); `preco:null` mostra "Consulte o preço"; `disp:false` mostra "Esgotado" (impressoras: "Indisponível") e troca "Pedir" por "Avise-me". Cor de filamento esgotada aparece riscada. Busca procura em todas as abas. Âncoras: `/catalogo/#geek`, `#impressao` ou o id da categoria (`#tcg`, `#filamentos`…). Botões abrem o WhatsApp (84 8648-9133) com o produto na mensagem. **Os produtos atuais são exemplos**: trocar pelos reais, com preço (exigência do Procon) e foto. Ao mudar `produtos.js`, subir o `?v=` dele em `catalogo/index.html`. Página livre (`data-livre`).
- **Menu:** logo abaixo de "Início" ficam os links fixos "Catálogo" e "Ferramentas".

### 5.9 Privacidade (`privacidade.html`)

- Política LGPD da FILOW LTDA.
- Explica que, no login com Google, o site recebe só nome, e-mail e foto.

---

### 5.10 Gerador 3D (Chaveiros, Letreiros, QR Code 3D, Caixas)

- **Como funciona:** tudo no navegador, sem servidor. As páginas são geradas por `ferramentas/gerar_paginas.py` (edite o script e rode de novo, não edite o HTML na mão).
- **Motor comum (`assets/gerador3d.js`, módulo ES):**
  - fontes TTF lidas com **opentype.js** → contornos achatados (curvas em segmentos) → polígonos limpos e unidos com **Clipper** (escala 1 mm = 1000);
  - funções de polígono: `uniao`, `bool('menos'|'uniao'|'inter')`, `offset` (contorno em volta das letras), `semFuros`, `retArred`, `circulo`, `mover`, `limites`;
  - `extrudar(polígonos, z0, altura)` → peça 3D com **three.js** (`ExtrudeGeometry`); `caixa()` para blocos;
  - `cena(elemento)` → prévia 3D girável (OrbitControls);
  - `baixar3MF(objetos, nome)` → 3MF com **um objeto por cor** (ex.: base e letras), centralizado em (100, 100); `baixarSTL` → STL binário com tudo junto.
- **Chaveiros e Letreiros (`assets/texto3d.js`):** a página define `data-tipo` (chaveiro/letreiro) e o script ajusta os valores iniciais. Opções:
  - texto em várias linhas, 6 fontes, altura das letras, espaçamento, alinhamento;
  - base em contorno das letras (offset) ou retângulo arredondado; espessura e margem;
  - chaveiro: argola à esquerda, no topo ou sem; letreiro: furos para pendurar;
  - letras em relevo ou rentes à base (para troca de cor).
- **QR Code 3D (`assets/qr3d.js`):** usa `assets/lib/qrcode.js` (correção de erro M, UTF-8). Conteúdo: link, WhatsApp (`wa.me`, adiciona 55 se o número tiver até 11 dígitos) ou Wi-Fi (`WIFI:T:…;S:…;P:…;`). Placa ou chaveiro, legenda opcional, aviso quando cada quadradinho fica menor que 1,2 mm.
- **Caixas e organizadores (`assets/caixa3d.js`):** dois modos no topo da página.
  - **Caixa com tampa:** medidas internas, parede, fundo, cantos, divisórias (colunas × linhas, altura em %), tampa de encaixe com folga ajustável; a tampa sai ao lado da caixa, já virada para imprimir.
  - **Organizador de gaveta:** medidas internas da gaveta, altura das caixinhas, colunas × linhas da grade. O passo é (medida − 2 × folga da gaveta) ÷ colunas/linhas, igual para todas as caixinhas, por isso elas encaixam alinhadas. Editor de grade: arrastar junta quadrados num retângulo (caixa maior; caixas cortadas pelo retângulo voltam a quadrados soltos); tocar numa caixa grande separa; botões Desfazer (até 40 passos) e Separar tudo. Layout em `est.bins` = lista de `[col0, lin0, col1, lin1]` (linha 0 = fundo da gaveta, +Y). Saída: **caixinhas soltas** (um objeto por caixinha no 3MF, com folga entre elas e cores alternadas na prévia; usar "Organizar" no fatiador) ou **bandeja única** (uma peça com paredes externas e divisórias nas bordas internas das caixas). Avisa quando passa de 250 mm.
- **Salvar na biblioteca:** todos os geradores têm o botão (ver §5.12). `G.salvoDaURL(tipo)` carrega `?b=<id>` antes de montar os controles; `G.ligarBiblioteca({tipo, vis, est, nome})` cria o botão e grava `est` + miniatura (`vis.foto()`, JPEG 360×270).
- **Bibliotecas em `assets/lib/`** (hospedadas no site, sem depender de CDN):
  - three.js (`three/three.module.js`, `three.core.js`, `OrbitControls.js`) — licença MIT;
  - opentype.js 1.3.4 (`opentype.module.js`) — MIT;
  - Clipper 6.4.2 (`clipper.js`, global `ClipperLib`) — Boost;
  - qrcode-generator (`qrcode.js`, global `qrcode`) — MIT;
  - fontes do Google Fonts (`fontes/*.ttf`: Archivo Black, Fredoka, Baloo 2, Bebas Neue, Rubik Mono One, Pacifico) — licença SIL Open Font License, uso livre, inclusive comercial.

### 5.11 Utilidades

- **Calculadora de escala (`/escala/`):** versão simples, com dois campos grandes ("Tamanho atual da peça" e "Tamanho que você quer"), cada um com unidade mm/cm/m independente. Mostra a escala em % (2 casas), uma frase ("fica 1,5× maior" ou "fica 40% menor") e os botões "Copiar escala" (copia o número com ponto, ex. 150.00) e "Limpar". Até 08/12/2026 tinha abas de miniatura, porcentagem e metros ↔ gramas, que foram removidas para simplificar (ficam no histórico do Git, commit aab45c1).
- **Combinação de cores (`/cores/`):** harmonias (complementar, análoga, tríade, tons, com neutros) a partir de uma cor ou de uma lista de cores comuns de filamento; o nome da cor mais parecida usa distância no espaço Lab. O **misturador de tintas** mistura no espaço RYB (como tinta: amarelo + azul = verde) e escurece conforme as tintas escuras; é uma aproximação.
- **Checklist de impressão (`/checklist/`):** 15 itens em três etapas, salvos no navegador (`filow_checklist`).

### 5.12 Biblioteca (`biblioteca/index.html` + `assets/bib.js`)

- Item **Biblioteca** no grupo Minha oficina (só com conta; sem conta mostra um convite para entrar).
- Aba **Peças 3D:** cards com miniatura, tipo, nome e data; filtro por tipo, busca, **Abrir** (volta ao gerador com `?b=<id>` e todas as configurações), **Renomear** e **Excluir** (com confirmação).
- Aba **Orçamentos:** lista os projetos da calculadora (`dados_usuario.projetos`); "Abrir na calculadora" usa `/calculadora/?p=<id>` (função `abrirDaURL` na calculadora).
- **Peso:** guarda só as configurações (~1 KB) e a miniatura (~10 a 20 KB). O 3MF/STL é refeito ao abrir. Limite de 300 itens por conta (gatilho `limite_biblioteca`), nome até 80 caracteres, dados até 100 KB, foto até 120 KB.

### 5.13 Plano Filow Pro e cupons (`assets/plano.js`, `/assinar/`, `/cupons/`)

- **Grátis:** só a calculadora de preço com valores digitados à mão (visitante ou conta sem plano). **Tudo o resto exige o Pro:** Minha oficina (impressoras, filamentos, manutenção, biblioteca), Gerador 3D, otimizador, conversor e utilidades.
- **Preços (decisão do dono, 08/12/2026):** a Filow quer receber **R$ 15/mês** e **R$ 171/ano** (12 × 15 com 5% de desconto). Taxas ficam por fora, somadas ao preço. Com a taxa mais alta do Mercado Pago online (cartão na hora, 4,98%; Pix 0,99%):
  - Mensal: 15 ÷ (1 − 0,0498) = 15,79 → **R$ 15,90** (no cartão sobram R$ 15,11; no Pix, R$ 15,74).
  - Anual: 171 ÷ 0,9502 = 179,96 → **R$ 179,99** (no cartão sobram R$ 171,03).
  - **Impostos não estão incluídos** (dependem do regime da FILOW; ver com o contador). Se mudar, altere em três lugares: `PRECOS` em `assets/plano.js`, textos de `/assinar/` (gerados) e, quando o pagamento existir, a função do servidor.
- **Bloqueio:** `assets/plano.js` entra em todas as páginas pagas, depois do `conta.js`. Sem plano, esconde o `<main>` e mostra o convite (Assinar / Tenho um cupom / Criar conta). Páginas livres têm `<body data-livre>` (calculadora, assinar, configurações, cupons). O menu marca as ferramentas pagas com cadeado (`body.sem-pro`, item com classe `pro`; a calculadora tem `livre:1`). Na calculadora, "logado" passou a significar "tem Pro".
- **Conta (`conta.js` v12):** depois do login chama `rpc('meu_plano')` → `{ativo, admin, plano, valido_ate}`; expõe `FilowConta.plano`, `FilowConta.pro`, `FilowConta.recarregarPlano()`; marca `body.sem-pro` e `body.admin`; guarda `filow_pro` no navegador para não piscar. Selo "PRO" ao lado do nome.
- **`/assinar/`:** cards mensal/anual, status do plano, campo de cupom. Pagamento online **ainda não conectado**: "Assinar" abre o WhatsApp da Filow (84 8648-9133) com plano, valor, cupom e e-mail da conta; a Filow recebe o Pix e libera em `/cupons/`.
- **Cupons:** tipo `desconto` (% sobre o preço, opcionalmente só mensal ou só anual; mostrado em `/assinar/` e enviado na mensagem) ou `meses` (1 a 24 meses grátis, liberados na hora pelo `resgatar_cupom`). Cada pessoa usa cada cupom uma vez; limite de usos e validade opcionais.
- **`/cupons/` (só administradores; link "Cupons" no menu aparece para admin):** criar cupom (atalhos: cliente de filamento 10%, impressora 1/2/3 meses), lista com pausar/excluir/copiar mensagem para o cliente, liberar plano por e-mail (mensal 30 dias, anual 365, cortesia) e lista de assinantes.
- **Servidor:** a biblioteca só grava com `tem_plano()` (RLS). As demais travas são na página (site estático): suficiente para o público, não é segurança forte.
- **Falta (quando escolher a plataforma de pagamento):** função no servidor (Edge Function do Supabase) que cria o pagamento e outra que recebe a confirmação e chama `estender_plano` (30 ou 365 dias); usar o cupom de desconto no valor cobrado.

## 6. Banco de dados e autenticação (Supabase)

Para recriar, rode no **SQL Editor** do Supabase, em ordem: `supabase/01-schema.sql`, `02-fotos-e-exclusao-de-conta.sql`, `03-manutencao.sql`, `04-biblioteca.sql` e `05-plano-pro-e-cupons.sql`.

### 6.1 Tabelas e funções

| Objeto | Conteúdo | Segurança |
|---|---|---|
| `public.dados_usuario` | `user_id` (pk), `filamentos`, `impressoras`, `padrao`, `projetos`, `manutencao` (todos jsonb), `atualizado_em` | RLS: cada pessoa só lê e grava a própria linha |
| `public.biblioteca` | `id`, `user_id`, `tipo` (chaveiro/letreiro/qrcode/caixas), `nome`, `dados` jsonb (configurações do gerador), `foto` (miniatura JPEG em data URL), `criado_em`, `atualizado_em` | RLS: cada pessoa só lê/grava/apaga as próprias linhas; máx. 300 por conta |
| `public.assinaturas` | `user_id`, `plano` (mensal/anual/cortesia), `valido_ate`, `origem` | RLS: cada pessoa só lê a própria; só funções do servidor gravam |
| `public.cupons` / `public.cupons_usados` | código, tipo (desconto/meses), valor, plano, usos/limite, validade, ativo, nota / quem usou | Sem acesso direto; só pelas funções |
| `meu_plano()`, `tem_plano()` | Plano da pessoa logada (admin conta como ativo) | autenticados |
| `verificar_cupom(codigo)`, `resgatar_cupom(codigo)` | Confere / usa cupom (meses somam ao fim do plano) | autenticados |
| `admin_cupons()`, `admin_salvar_cupom(jsonb)`, `admin_excluir_cupom(codigo)`, `admin_assinantes()`, `liberar_plano(email, dias, plano)` | Administração | só admins (`liberar_plano` também pelo SQL Editor) |
| `estender_plano(user, dias, plano, origem)` | Soma dias ao plano | interna (sem acesso pelo site) |
| `public.perfis` | `user_id`, `email`, `aceite_privacidade_em`, `criado_em` | Criada pelo gatilho `ao_criar_usuario` → `novo_usuario()` |
| `public.admins` | `user_id` dos administradores | Sem acesso público. Para incluir: `insert into public.admins(user_id) select id from auth.users where email='EMAIL';` |
| `eh_admin()` | true/false | security definer |
| `estatisticas()` | Totais para o Painel Filow | Só administradores |
| `excluir_minha_conta()` | Apaga o próprio usuário (e, em cascata, os dados) | Só autenticados |
| Storage `avatares` | Fotos de perfil, público, até 1 MB, JPG/PNG/WEBP | Cada pessoa só envia/apaga na pasta com o próprio id |

### 6.2 Configuração de autenticação (no painel do Supabase)

- **Site URL:** `https://makernova.com.br`. **Redirect URLs:** `https://makernova.com.br/**`. Na troca de domínio, ajuste os dois.
- **E-mail e senha:** ligado. "Confirm email" está **ligado** (quem se cadastra precisa confirmar pelo e-mail). Decisão pendente: desligar, ou configurar um SMTP próprio (por exemplo, Resend) para os e-mails não caírem no limite do plano gratuito.
- **Google:** ligado, com o ID do cliente no campo "Client IDs".
  - O site usa o **botão oficial do Google** (Google Identity Services, `accounts.google.com/gsi/client`) em modo pop-up e entra com `sb.auth.signInWithIdToken({provider:'google', token, nonce})`.
  - O nonce é gerado no navegador e enviado ao Google já em SHA-256.
  - **Por isso não é preciso chave secreta.** O login por redirecionamento (OAuth) **não** funciona sem a chave secreta, então não volte para ele sem configurá-la.
- **Google Cloud:**
  - **Cliente:** "Site makernova" (Aplicativo da Web), com:
    - origens JS: `https://makernova.com.br` e `https://www.makernova.com.br`;
    - URI de redirecionamento: `https://pkdldbawbvvgkuwczlom.supabase.co/auth/v1/callback`.
  - **Branding:** página inicial e link de privacidade preenchidos; domínios autorizados `makernova.com.br` e `pkdldbawbvvgkuwczlom.supabase.co`.
  - **Público:** Externo, em produção.

### 6.3 Dados guardados no navegador (localStorage)

| Chave | Conteúdo |
|---|---|
| `calc3d_fil`, `calc3d_imp`, `calc3d_padrao`, `calc3d_proj` | Filamentos, impressoras, preços padrão, projetos salvos |
| `calc3d_atual` | Último cálculo aberto (também guarda a impressora manual do visitante) |
| `calc3d_modo` | Manual ou avançado |
| `calc3d_cad_v` | Versão do cadastro inicial |
| `filow_destinos` | Impressoras de destino salvas no Conversor (modo avançado) |
| `filow_menu_mini`, `filow_menu_abertos`, `filow_aviso_otim` | Preferências de interface |
| `filow_checklist` | Itens marcados na Checklist de impressão |
| `sb-pkdldbawbvvgkuwczlom-auth-token` | Sessão do Supabase |

---

## 7. Como publicar uma alteração

```bash
git clone https://github.com/fillowd3-collab/calculadora-filow.git
cd calculadora-filow
# edite os arquivos
# se mudou algo em assets/, aumente o ?v=N nas páginas
git add -A && git commit -m "Descrição da mudança"
git push origin main
git push origin main:gh-pages
```

- O GitHub Pages publica em 1 a 2 minutos. Para ver a versão nova, use Ctrl + F5.
- **Teste local:** `python3 -m http.server 8000` na raiz e abra `http://localhost:8000`. O login real precisa do domínio, porque o Google só aceita as origens cadastradas.

---

## 8. Como refazer tudo do zero (recuperação)

1. **Código:** baixe este repositório (ou use a cópia `site/` desta pasta da área de trabalho).
2. **GitHub:** crie um repositório, envie o código e, em Settings → Pages, escolha Branch `main`, pasta `/ (root)`. Coloque o domínio em "Custom domain" e ligue "Enforce HTTPS".
3. **DNS:** os 4 registros A e o CNAME `www` da §2.
4. **Supabase:**
   - crie o projeto e rode os 3 SQLs;
   - em Authentication → URL Configuration, configure o Site URL e as Redirect URLs;
   - ligue o Google com o Client ID;
   - copie a **URL** e a **chave publicável** novas para `assets/conta.js` (constantes `SB_URL` e `SB_KEY`).
5. **Google Cloud:** crie um cliente OAuth Web com as origens do domínio e coloque o Client ID em `assets/conta.js` (`G_CLIENT`) e no Supabase.
6. **Administrador:** depois de criar a sua conta no site, rode o `insert into public.admins …` da §6.1.

---

## 9. Regras e decisões do dono (não mudar sem perguntar)

- O site deve ser **parecido, mas não igual**, ao cordeiroflow.com (referência de layout com menu lateral).
- **Sem conta:** a calculadora funciona com preenchimento manual. **Minha oficina** (impressoras, filamentos, manutenção) é **só para quem tem conta**.
- O login **não pode** tirar a pessoa da página em que ela está.
- Quantidade de peças: tempo e gramas informados são do **projeto inteiro** e o total é dividido pelas peças.
- Mão de obra em horas **e** minutos. Energia, falhas e mão de obra têm botão de liga/desliga.
- Barra de custos com cores sólidas. Pensado primeiro para o celular.
- Logo só "filow" (sem ".lab"). Slogan "Colecione, Crie, Explore". Título da lista de ferramentas "Calcule. Imprima. Lucre.".
- A página inicial é um portal com duas portas (Catálogo e Ferramentas) e **não mostra o menu lateral**; as ferramentas ficam em `/ferramentas/`, e cada ferramenta continua no seu endereço (`/calculadora/` etc.).
- A versão pública **não leva** os dados pessoais do dono.

---

## 10. Pendências e próximos passos

- [ ] **Trocar o domínio** antes da divulgação: GitHub Pages (CNAME), DNS, Supabase (Site URL e Redirect URLs), Google Cloud (origens e branding), `privacidade.html`. Pensar em redirecionar makernova.com.br para o domínio novo.
- [x] **Administrador:** emanuelthalysson2@gmail.com (dono) está em `public.admins` desde 08/12/2026.
- [ ] **Pagamento automático:** escolher a plataforma (sugestão: Mercado Pago) e ligar ao plano Pro (§5.13).
- [ ] **"Confirm email" do Supabase:** desligar, ou configurar SMTP próprio.
- [ ] **Plano Pro e cobrança:** definir preço e benefícios; recomendação de cobrança: Asaas (Pix, boleto, cartão recorrente), com o Mercado Pago como alternativa. Integração ainda não feita.
- [ ] **Apagar as duas chaves secretas** sem uso no Google Cloud.
- [ ] **Testar com arquivos 3MF reais** no Otimizador e no Conversor (até agora, só testes com projetos de exemplo).
- [ ] **Próximos geradores possíveis:** Logo 3D (SVG/PNG → peça), Jarros, Troféus e medalhas, Coleira pet — reaproveitam o motor `gerador3d.js`.
- [ ] **Testar** os arquivos dos geradores no Bambu Studio / Orca com impressões reais.
- [ ] **Ideia:** ao salvar um projeto na calculadora, somar as horas à impressora, para a Manutenção andar sozinha.
- [ ] **Limpeza:** apagar a pasta `previa/`, que não é mais usada.
