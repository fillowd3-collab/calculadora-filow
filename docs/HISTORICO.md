# Histórico de alterações: Ferramentas Filow

Entradas da mais recente para a mais antiga. Cada uma diz **o que mudou** e **por quê**, e as mais técnicas dizem também **onde**.
O registro completo, linha a linha, está no histórico do Git (`git log`) do repositório `fillowd3-collab/calculadora-filow`.

---

## 10/12/2026

- **Conversor mantém as configurações do projeto.** Problema: ao abrir o arquivo convertido, o fatiador trocava impressão e filamento pelo padrão da impressora nova. Causa: o projeto continuava dizendo que os perfis de impressão/filamento eram do sistema e compatíveis só com a impressora antiga (`inherits_group`, `print_compatible_printers`). Agora eles viram perfis do próprio projeto, com " (convertido)" no nome e compatíveis com a impressora de destino. Onde: `destravarPerfis` em `conversor/index.html`.

## 09/12/2026

- **Catálogo reorganizado em duas abas.** **Geek & Nerd**: Estatuetas 3D, Animais 3D, Chaveiros (3D e normais), TCG (por edição, com esgotado) e Funko Pop & Blokees. **Impressão 3D**: Impressoras (por marca e modelo, disponível ou não), Filamentos (marca → tipo → cores) e Insumos (bicos, mesas, adesivos, ferramentas). Itens esgotados ganham selo e botão "Avise-me".
- **Impressoras reais no catálogo.** Bambu Lab (A1, A1C, A1 Mini C, A1 Mini, A2L, A2LC, P1S, P2S como "Consulte e reserve"; P3C, X2D, H2D, H2S, H2C, H3C "Sob encomenda"), Flashforge (AD5X com e sem fechamento, C5, C5 Pro), Snapmaker U1 e Walmaker linha Z. Nenhuma a pronta entrega por enquanto (aviso no topo da categoria). Novo campo `status` nos itens: `pronta`, `reserva`, `encomenda`, `indisponivel`.
- **Fotos oficiais nas impressoras.** Campo `img` com o link da foto do fabricante (CDN da Bambu Lab `store.bblcdn.com` e Shopify da Flashforge e da Snapmaker). Escolhidas fotos sem selos de promoção dos EUA. Walmaker removida do catálogo a pedido do dono. Regra do dono: impressoras fechadas aparecem **com AMS** na foto (C5 Pro com o IFS); só A1, A1 Mini e A2L aparecem sem AMS. Se um link quebrar, o card fica sem foto (não quebra a página).
- **Filamentos: marcas reais.** Bambu Lab, Flashforge, Sunlu e Multifila, ainda sem cores ("Cores e tipos em breve" + botão "Consultar"). O dono manda as cores e fotos quando chegar o carregamento. Marca sem `tipos` aparece como cartão "em breve".
- **P1S esgotada.**
- **Filamentos por tipo com foto.** Cada marca mostra os tipos mais comuns como cards com foto oficial: Bambu Lab (PLA Basic, PLA Matte, PLA Silk+, PETG HF, ABS, TPU 95A HF), Flashforge (HS PLA, PLA Silk+, HS PETG, ABS Pro), Sunlu (PLA, PLA+, Silk PLA+, PETG, ABS, TPU 90A) e Multfila (PLA, PLA Matte, PLA Silk, PETG, ABS, TPU — sem foto: a loja online deles estava fora do ar). Nome corrigido para "Multfila". Cores entram dentro de cada tipo quando o dono mandar o carregamento.
- **TCG por coleção:** Escuridão Absoluta, Reinado Delta e Caos Ascendente têm cada uma Booster Individual, Blister Triplo e Blister Quádruplo. O Box Display e o Combo de Booster 30 Anos não aparecem no site: o dono compra para vender o booster avulso (Booster Individual). Foto do booster individual da Caos Ascendente é a do display (não havia foto do pacote avulso).
- **TCG real:** primeiro pedido (Reinado Delta, Escuridão Absoluta, Caos Ascendente, Celebração 30 Anos, Coleção Parceiros Iniciais e Sleeve Central Shield), agrupado por edição, marcados como disponíveis, com fotos das embalagens (links do site do fornecedor supertcg.com.br, produtos oficiais Copag). Status `chegando` (selo "Chega dia X", botão "Reservar") fica disponível para próximos pedidos. Preço de venda ainda não definido ("Consulte o preço"); o valor pago ao fornecedor NÃO vai para o site.
- **Produtos agora ficam em `catalogo/produtos.js`**, separado da página, para facilitar a edição. Ainda são exemplos.
## 08/12/2026, noite (portal e catálogo)

- **Visual novo, estilo "geek/colecionador", no site inteiro.** O dono achou o site com cara de feito por IA. Saíram o brilho neon, os degradês, a grade no fundo e as ilustrações genéricas; entraram cores chapadas, contorno grosso, sombra dura deslocada, títulos em Archivo pesado e adesivos (como embalagem de colecionável). Página inicial e catálogo foram redesenhados; as ferramentas mudaram via `assets/tema.css` (`?v=11`).
- **Página inicial sem menu lateral.** A pedido do dono, o menu das ferramentas não aparece mais na página inicial: ela ganhou uma barra simples no topo (logo, Catálogo, Ferramentas, A loja e Entrar). O menu lateral continua em todas as outras páginas.
- **Página inicial nova (portal).** O endereço principal agora mostra "Colecione, Crie, Explore." e duas portas: **Catálogo** (produtos da loja) e **Ferramentas**. Tem o botão "Entrar ou criar conta" e a faixa da loja física (Partage Norte, WhatsApp, Instagram). Motivo: o site atende dois públicos, o cliente da loja e quem imprime em 3D.
- **Lista de ferramentas mudou para `/ferramentas/`.** É a antiga página inicial, sem mudanças. Cada ferramenta continua no mesmo endereço (`/calculadora/`, `/otimizador/`…), então nenhum link antigo quebrou.
- **Catálogo em `/catalogo/`.** Seis categorias (Impressões 3D, Impressoras, Filamentos, Materiais 3D, Ferramentas e manutenção, Itens TCG), busca, filtro e botão "Pedir" pelo WhatsApp. Os produtos ainda são **exemplos**, sem preço ("Consulte o preço").
- **Menu:** novos links "Catálogo" e "Ferramentas" logo abaixo de "Início"; a barra do celular diz "Filow". `menu.js` passou para `?v=17` em todas as páginas (e em `ferramentas/gerar_paginas.py`).

## 08/12/2026, noite

- **Administrador definido:** a conta do dono (emanuelthalysson2@gmail.com) entrou em `public.admins` (acesso total, Painel Filow e Cupons).
- **Plano Filow Pro e cupons (pronto, falta só conectar a plataforma de pagamento).**
  - Grátis só a calculadora manual; o resto pede o Pro, com cadeado no menu e convite para assinar.
  - Preços com a taxa por fora: R$ 15,90/mês e R$ 179,99/ano (para a Filow receber R$ 15 e R$ 171).
  - Nova página `/assinar/` (planos, cupom, pagamento por Pix via WhatsApp por enquanto) e `/cupons/` (só admin: criar cupons de desconto ou de 1 a 3 meses grátis, liberar plano por e-mail, ver assinantes).
  - Banco: `supabase/05-plano-pro-e-cupons.sql` (já executado).
- **Biblioteca na Minha oficina.** Novo item "Biblioteca": guarda chaveiros, letreiros, QR codes e caixas (botão "Salvar na biblioteca" em cada gerador) e mostra os orçamentos da calculadora. Abrir, renomear e excluir. Fica leve porque guarda só as configurações e uma miniatura; o arquivo 3D é refeito ao abrir. Nova tabela `public.biblioteca` (`supabase/04-biblioteca.sql`, já executado no Supabase).
- **Organizador de gaveta.** A página Caixas virou "Caixas e organizadores": além da caixa com tampa, monta uma grade para gavetas. Arrasta para juntar quadrados, toca para separar, e baixa caixinhas soltas (todas no mesmo passo, encaixando alinhadas) ou uma bandeja única com divisórias.
- **Calculadora de escala mais simples.** Agora são só dois campos grandes, "Tamanho atual da peça" e "Tamanho que você quer", cada um com mm/cm/m. O resultado em % aparece em destaque, com "Copiar escala" e "Limpar". Saíram as abas de miniatura, porcentagem e metros ↔ gramas, a pedido, para ficar fácil de preencher. Onde: bloco "Calculadora de Escala" em `ferramentas/gerar_paginas.py`.

## 08/12/2026, tarde

- **Novas ferramentas: Gerador 3D e Utilidades.**
  - Novo grupo **Gerador 3D** no menu: **Chaveiros**, **Letreiros**, **QR Code 3D** (link, WhatsApp ou Wi-Fi) e **Caixas** (tampa de encaixe e divisórias). Cada um mostra a peça em 3D e baixa 3MF (cores separadas) ou STL.
  - **Utilidades** agora tem **Calculadora de escala** (com metros ↔ gramas de filamento), **Combinação de cores** (com misturador de tintas) e **Checklist de impressão**; saíram os itens "em breve".
  - Motor 3D em `assets/gerador3d.js`; bibliotecas e fontes hospedadas em `assets/lib/`; páginas geradas por `ferramentas/gerar_paginas.py`.
  - Página inicial: etiquetas "Com conta" e "Novo" lado a lado nos cards.
- **Manutenção: link "Como fazer" em cada tarefa.** Cada tarefa leva ao guia oficial do fabricante da impressora (Bambu Lab por tarefa; Flashforge, Creality, Anycubic, Elegoo, Snapmaker e Qidi por modelo).
- **Manutenção com pontos fixos e alerta.**
  - Cada tarefa vence em múltiplos do intervalo (50 h, 100 h…).
  - Revisão inicial para impressoras com muitas horas: "fiz todas" faz o site avisar só das próximas; "não" mostra cada ponto passado para marcar feito ou não feito.
  - Novo alerta fixo em todas as páginas: contador vermelho no menu e aviso no canto da tela (`assets/manutencao.js`).
- **Precificação com um item só.** Saiu o item "Arquivo fatiado" do menu, porque era a mesma calculadora; o modo avançado continua dentro dela. O grupo fica pronto para receber novos itens no fim.
- **Documentação.**
  - Criada a pasta `docs/`, com esta documentação técnica e o histórico.
  - Os SQL do banco foram para `supabase/` e o script de perfis para `ferramentas/`.
  - Uma cópia de tudo fica na área de trabalho do dono, na pasta "Site Filow".
- **Manutenção (nova ferramenta, em Minha oficina).** Página `/manutencao/`:
  - sugere o que limpar, lubrificar, regular ou trocar em cada impressora cadastrada, conforme as horas de uso e o tipo da máquina;
  - a pessoa responde "Sim, já fiz" ou "Ainda não" e depois "Fiz agora";
  - os registros ficam na nova coluna `dados_usuario.manutencao` (SQL `03-manutencao.sql`).
- **Minha oficina no topo do menu.** O grupo agora é o primeiro do menu e da página inicial.
- **Título da página inicial:** mudou para "Calcule. Imprima. Lucre.".
- **Grupo "Minha oficina" criado.** "Minhas impressoras" e "Meus filamentos" saíram de "Precificação" e foram para esse grupo novo, só para quem tem conta. Os cards mostram a etiqueta "Com conta" para visitantes.
- **Grupo "Impressão 3D" renomeado** para "Precificação", com ícone de etiqueta de preço.
- **Calculadora sem conta.**
  - Visitantes preenchem à mão o tipo, o R$/kg e os gramas de cada filamento, e o modelo, o valor pago, a vida útil, os watts e a manutenção da impressora.
  - As abas Filamentos e Impressoras ficam bloqueadas, com convite para criar conta.
- **Slogan.** "Colecione · Crie · Explore" entrou no destaque da página inicial e no rodapé das ferramentas.
- **Conversor de 3MF.**
  - O passo "Impressora de destino" virou um **catálogo por marca**: 8 marcas e 48 modelos com os perfis oficiais do Bambu Studio e do OrcaSlicer, em `assets/perfis/`.
  - O envio de um "projeto modelo" passou a ser uma opção avançada.
- **Configurações (nova página).**
  - perfil com foto (Storage `avatares`) e nome;
  - conta (senha, sair);
  - preferências;
  - plano e pagamento (só a interface, "em breve");
  - baixar ou excluir os dados (LGPD; SQL `02-fotos-e-exclusao-de-conta.sql`).
  - A foto e o nome aparecem no rodapé do menu.

## 08/12/2026, meio-dia

- **Login com Google.**
  - Primeiro foi feito por redirecionamento (OAuth), que exigia a chave secreta.
  - Trocado pelo **botão oficial do Google com ID token** (`signInWithIdToken`), que não precisa de chave secreta.
  - Configurados o projeto "Filow" no Google Cloud (cliente "Site makernova") e o provedor Google no Supabase.
  - Se o Google não estiver pronto, o site avisa em vez de abrir uma página de erro.
- **Privacidade.** O e-mail de contato foi corrigido para fillowd3@gmail.com e entrou um trecho sobre o login com Google.
- **Novo visual em todo o site:** "grafite premium com toque neon".
  - Fonte Manrope, cores mais profundas e grade suave no fundo.
  - Menu lateral redesenhado e página inicial com destaque.
  - Cabeçalhos das ferramentas no mesmo estilo.
  - Escolhido entre as prévias A, B, C e D (pasta `previa/`). O dono preferiu a A com toques da C, e com menos neon.

## 08/12/2026, manhã

- **Logo.** O "f" não é mais cortado (viewBox `306 185 940 420`), o logo leva para o início e o ícone da aba (favicon) foi refeito.
- **Conversor de 3MF (primeira versão).** Troca a impressora de um projeto mantendo impressão, filamentos e peças, usando um projeto modelo da impressora de destino.
- **Menu lateral por categorias.** Inspirado no Cordeiro Flow, com versão recolhível e gaveta no celular; nova página inicial e favicon.
- **Otimizador de projetos 3MF.** Quatro passos, 11 atalhos por tipo de peça e ajuste fino com escolha única e múltipla, mostrando "já está assim".
- **Página inicial enxuta.** Saíram as categorias Pedidos, Gestão e Aprender.

## 08/12/2026, madrugada

- **Login comum a todo o site** (`assets/conta.js`). Entrar ou criar conta sem sair da página atual.
- **Contas de usuário (Supabase).**
  - tabelas `dados_usuario`, `perfis` e `admins` com RLS;
  - Painel Filow para administradores (estatísticas somadas);
  - política de privacidade (LGPD).
- **Janela de cadastro.** Ganhou mais espaço e teve o layout corrigido.

## 07/12/2026

- **Quantidade de peças.** Tempo e gramas passam a ser do projeto inteiro, e o preço é dividido pela quantidade de peças.
- **Domínio próprio:** makernova.com.br, via GoDaddy e GitHub Pages.
- **Página inicial de ferramentas.** A calculadora foi para `/calculadora/`, com busca por categoria.
- **Celular.** Barra de preço fixa, abas ajustadas e barra de custos com cores sólidas.
- **Modo avançado.** Importa o arquivo fatiado e detecta a impressora.
- **Mão de obra** em horas e minutos, e liga/desliga para energia, falhas e mão de obra.
- **Identidade.** Cores e logo da Filow, com o logo só "filow".
- **Calculadora de impressão 3D (primeira versão).**
  - cadastro de filamentos e impressoras, com catálogo de modelos;
  - preço padrão por tipo de filamento;
  - projetos salvos e orçamento para copiar.
