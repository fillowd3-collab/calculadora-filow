/* ===================================================================
   PRODUTOS DO CATÁLOGO FILOW
   -------------------------------------------------------------------
   É só editar este arquivo para mudar o que aparece em /catalogo/.

   Cada produto:
     { nome:'Nome do produto', desc:'Texto curto', preco:89.9, disp:true }
       preco: número em reais (ex.: 89.9) ou null para "Consulte o preço"
       disp:  true = disponível | false = esgotado / indisponível
              (se não escrever disp, conta como disponível)
       img:   (opcional) caminho da foto, ex.: '/catalogo/img/bambu-a1.webp'
              sem img aparece o ícone da categoria
       status (opcional, usado nas impressoras):
              'pronta'    = pronta entrega
              'reserva'   = consultar valor e reservar
              'encomenda' = sob encomenda
              'chegando'  = ainda vai chegar (use junto chega:'15/12')
              'indisponivel'

   Filamentos são diferentes: marca → tipos → cores
     { nome:'Preto', hex:'#111111', disp:true }

   ATENÇÃO: os itens abaixo são EXEMPLOS. Troque pelos produtos reais.
   =================================================================== */
window.CATALOGO = [

/* ------------------------- ABA 1: GEEK & NERD ------------------------- */
{ id:'geek', nome:'Geek & Nerd', cor:'#ff6b9d',
  txt:'Estatuetas, animais articulados, chaveiros, cartas TCG, Funko Pop e Blokees.',
  categorias:[

  { id:'estatuetas', nome:'Estatuetas 3D', icone:'estatua', cor:'#b58cff',
    txt:'Estatuetas impressas em 3D e pintadas.',
    grupos:[ { itens:[
      { nome:'Estatueta de anime 30 cm', desc:'Personagem de anime, impressa e pintada à mão.', preco:null },
      { nome:'Estatueta de anime 20 cm', desc:'Versão menor, ótima para a mesa.', preco:null },
      { nome:'Busto de personagem', desc:'Busto detalhado com base.', preco:null },
      { nome:'Estatueta sob encomenda', desc:'O personagem que você quiser.', preco:null }
    ]}]
  },

  { id:'animais', nome:'Animais 3D', icone:'pata', cor:'#ff9f43',
    txt:'Animais impressos em 3D, muitos deles articulados.',
    grupos:[ { itens:[
      { nome:'Dragão articulado', desc:'Mexe cada parte do corpo.', preco:null },
      { nome:'Polvo articulado', desc:'Tentáculos que se mexem.', preco:null },
      { nome:'Axolote articulado', desc:'Várias cores.', preco:null },
      { nome:'Gato decorativo', desc:'Para mesa ou estante.', preco:null, disp:false }
    ]}]
  },

  { id:'chaveiros', nome:'Chaveiros', icone:'chave', cor:'#00e485',
    txt:'Chaveiros impressos em 3D e chaveiros tradicionais.',
    grupos:[
      { nome:'Chaveiros 3D', itens:[
        { nome:'Chaveiro com nome', desc:'Nome ou palavra na cor que você escolher.', preco:null },
        { nome:'Chaveiro de personagem 3D', desc:'Personagens geek impressos em 3D.', preco:null },
        { nome:'Chaveiro articulado', desc:'Dragão, peixe e outros que se mexem.', preco:null }
      ]},
      { nome:'Chaveiros normais', itens:[
        { nome:'Chaveiro de anime (acrílico)', desc:'Vários personagens.', preco:null },
        { nome:'Chaveiro de metal', desc:'Personagens e símbolos geek.', preco:null },
        { nome:'Chaveiro de pelúcia', desc:'Pequeno e fofo.', preco:null, disp:false }
      ]}
    ]
  },

  { id:'tcg', nome:'TCG', icone:'tcg', cor:'#ff6b9d',
    txt:'Cartas Pokémon por edição e acessórios.',
    grupos:[
      { nome:'Escuridão Absoluta', itens:[
        { nome:'Booster Individual Escuridão Absoluta', desc:'Pacote avulso.', img:'https://supertcg.com.br/wp-content/uploads/2026/04/blister-unitario-escuridao-absoluta-1.webp' },
        { nome:'Blister Triplo Escuridão Absoluta', img:'https://supertcg.com.br/wp-content/uploads/2026/05/blister-triplo-pokemon-tcg-escuridao-absoluta.webp' },
        { nome:'Blister Quádruplo Escuridão Absoluta', img:'https://supertcg.com.br/wp-content/uploads/2026/05/blister-quadruplo-pokemon-tcg-escuridao-absoluta.webp' }
      ]},
      { nome:'Reinado Delta', itens:[
        { nome:'Booster Individual Reinado Delta', desc:'Pacote avulso.', img:'https://supertcg.com.br/wp-content/uploads/2026/08/booster-unitario-reinado-delta-pokemon-tcg-pt-br.webp' },
        { nome:'Blister Triplo Reinado Delta', img:'https://supertcg.com.br/wp-content/uploads/2026/08/blister-triplo-reinado-delta-pt-br-copag-oficial.webp' },
        { nome:'Blister Quádruplo Reinado Delta', img:'https://supertcg.com.br/wp-content/uploads/2026/09/blister-quadruplo-reinado-delta-pt-br-copag.webp' }
      ]},
      { nome:'Caos Ascendente', itens:[
        { nome:'Booster Individual Caos Ascendente', desc:'Pacote avulso.', img:'https://supertcg.com.br/wp-content/uploads/2026/04/booster-box-display-expansao-caos-ascendente-megaevolucao-pokemon-tcg.webp' },
        { nome:'Blister Triplo Caos Ascendente', desc:'Megaevolução', img:'https://supertcg.com.br/wp-content/uploads/2026/04/blister-triplo-caos-ascendente-megaevolucao-pokemon-tcg-pt-br.webp' },
        { nome:'Blister Quádruplo Caos Ascendente', desc:'Megaevolução', img:'https://supertcg.com.br/wp-content/uploads/2026/04/blister-quadruplo-caos-ascendente-toxel-pokemon-tcg.webp' }
      ]},
      { nome:'Celebração 30 Anos Pokémon', itens:[
        { nome:'Booster Individual Celebração 30 Anos', desc:'Pacote avulso.', img:'https://supertcg.com.br/wp-content/uploads/2026/07/Combo-de-Booster-Celebracao-30-Anos-Pokemon.webp' },
        { nome:'Blister Duplo Celebração 30 Anos', img:'https://supertcg.com.br/wp-content/uploads/2026/07/2-pack-celebracao-30-anos-pokemon-pt-br.webp' },
        { nome:'Baralho de Batalha Celebração 30 Anos', img:'https://supertcg.com.br/wp-content/uploads/2026/07/baralho-de-batalha-celebracoes-30-anosespeon-umbreon.webp' }
      ]},
      { nome:'Coleções', itens:[
        { nome:'Coleção Parceiros Iniciais', desc:'Sortida: Série 1, 2, 3 ou Heróis Excelsos.', img:'https://supertcg.com.br/wp-content/uploads/2026/06/box-colecao-parceiros-iniciais-series-2.webp' }
      ]},
      { nome:'Acessórios TCG', itens:[
        { nome:'Sleeve Central Shield Básico', desc:'Protetor de cartas transparente, 100 unidades.', img:'https://supertcg.com.br/wp-content/uploads/2026/05/protetor-cartas-sleeve-central-shield-basico-100-un.webp' }
      ]}
    ]
  },

  { id:'funko', nome:'Funko Pop & Blokees', icone:'caixa', cor:'#ffd43b',
    txt:'Bonecos colecionáveis.',
    grupos:[
      { nome:'Funko Pop', itens:[
        { nome:'Funko Pop — anime', desc:'Troque pelo personagem.', preco:null },
        { nome:'Funko Pop — filmes e séries', desc:'Troque pelo personagem.', preco:null },
        { nome:'Funko Pop — games', desc:'Troque pelo personagem.', preco:null, disp:false }
      ]},
      { nome:'Blokees', itens:[
        { nome:'Blokees — linha exemplo', desc:'Troque pela linha/personagem.', preco:null }
      ]}
    ]
  }
  ]
},

/* ----------------------- ABA 2: IMPRESSÃO 3D ----------------------- */
{ id:'impressao', nome:'Impressão 3D', cor:'#4da3ff',
  txt:'Impressoras, filamentos e insumos para imprimir em 3D.',
  categorias:[

  { id:'impressoras', nome:'Impressoras', icone:'impressoras', cor:'#4da3ff',
    txt:'Separadas por marca e modelo.',
    grupos:[
      { nome:'Bambu Lab', itens:[
        { nome:'A1', status:'reserva', img:'https://store.bblcdn.com/s7/default/4ba6711c8f9f4029a1e24de021e42b40/A1.png__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'A1C', status:'reserva', img:'https://store.bblcdn.com/s7/default/114fa74660ed4262b26612ae6b486644/A1_2.png__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'A1 Mini C', status:'reserva', img:'https://store.bblcdn.com/s7/default/eabd0f80e1b94ac8bbbf246968526f14/Group48097_2.png__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'A1 Mini', status:'reserva', img:'https://store.bblcdn.com/s7/default/a7e052a0cc0e4edfbdc1e952658bf3f5/Group48089.png__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'A2L', status:'reserva', img:'https://store.bblcdn.com/s7/default/153ff1889b584464aac65c6bcd5edb9e/1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'A2LC', status:'reserva', img:'https://store.bblcdn.com/s7/default/6504e42fcc3d4b88a901978f1f55f35b/2.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'P1S', disp:false, img:'https://store.bblcdn.com/s7/default/7abb7477d233498b82a02dc93dd069df/P1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'P2S', status:'reserva', img:'https://store.bblcdn.com/s7/default/714a547594a340f985aa7f6b097c0d98/4.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'P3C', status:'encomenda', img:'https://store.bblcdn.com/s7/qktwm/147b584ba8ed4cf1be7def1360590d84/1-1-compressed.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'X2D', status:'encomenda', img:'https://store.bblcdn.com/s7/default/d7e566a4833e4ff288cae22803d2868a/3-new.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H2D', status:'encomenda', img:'https://store.bblcdn.com/s7/default/db5df3cac5bf4ac69b46ad85d3e932a6/1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H2S', status:'encomenda', img:'https://store.bblcdn.com/s7/default/00e2260d0d9447569a7adc3512b7c4d7/H2S-9.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H2C', status:'encomenda', img:'https://store.bblcdn.com/s7/default/8e7435ab5f0c4d1d9879d047e72d34b5/1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H3C', status:'encomenda', img:'https://store.bblcdn.com/s7/qmpte/3a94e237822441a58e466f7c10afd918/1-1-compressed.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' }
      ]},
      { nome:'Flashforge', itens:[
        { nome:'AD5X com fechamento', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/ad5x_-_0000_cbb36464-822f-4d50-a04d-3e79e5b0b561.jpg?v=1764231784&width=640' },
        { nome:'AD5X sem fechamento', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/2_e056a136-84ac-4e31-a419-350d8b6b1626.png?v=1778229301&width=640' },
        { nome:'C5', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/C5_eadb2383-b228-4156-859a-941208190733.png?v=1778299244&width=640' },
        { nome:'C5 Pro', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/4_63b89711-4394-4e75-b0a1-ef2782b02891.png?v=1778291853&width=640' }
      ]},
      { nome:'Snapmaker', itens:[
        { nome:'U1', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0063/3552/9029/files/U1__1.webp?v=1763625676&width=640' }
      ]}
    ]
  },

  { id:'filamentos', nome:'Filamentos', icone:'filamentos', cor:'#00e485',
    txt:'Os tipos mais comuns de cada marca. Cores conforme o estoque.',
    marcas:[
      { nome:'Bambu Lab', tipos:[
        { nome:'PLA Basic', img:'https://store.bblcdn.com/s7/default/18de47bcc5d9405596014400afd8a661/PLA_Basic_White.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80', cores:[] },
        { nome:'PLA Matte', img:'https://store.bblcdn.com/s7/default/2ada3acd0e9b45d08469531d61a98bc8/PLA_Matte_white.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80', cores:[] },
        { nome:'PLA Silk+', img:'https://store.bblcdn.com/s7/default/8ffced148867425fb0d6d3fb59de0f37/PLA_Silk_8_d3d9592f-96fd-4456-8a9c-fbe9996b41ce.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80', cores:[] },
        { nome:'PETG HF', img:'https://store.bblcdn.com/s7/default/834a8ad1816747b290e1d6c0ea018942/PETGHF_6.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80', cores:[] },
        { nome:'ABS', img:'https://store.bblcdn.com/s7/default/69834a7536c540e489913a0f8e707e5e/ABSsilver.png__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80', cores:[] },
        { nome:'TPU 95A HF', img:'https://store.bblcdn.com/s7/default/681f386ccce64332b2eca2cab35dc75d/TPUHF_1.png__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80', cores:[] }
      ]},
      { nome:'Flashforge', tipos:[
        { nome:'HS PLA', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/HS-PLA_White_72d89254-dc42-4429-9a02-4b5af690a91f.jpg?v=1756433050&width=640', cores:[] },
        { nome:'PLA Silk+', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/Silk_Gold.jpg?v=1796800418&width=640', cores:[] },
        { nome:'HS PETG', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/Yellow_ab47aa8d-1816-429f-a459-7f847df553ec.png?v=1758534583&width=640', cores:[] },
        { nome:'ABS Pro', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/Yellow_3b712074-7bdf-4599-a36a-172883d3a3b2.png?v=1758539559&width=640', cores:[] }
      ]},
      { nome:'Sunlu', tipos:[
        { nome:'PLA', img:'https://media.sunlu.com/prod/20260318/9a3f8236-4038-415a-a8d0-ae9b7b9791ee.jpg?x-oss-process=image/resize,m_lfit,w_640', cores:[] },
        { nome:'PLA+', img:'https://media.sunlu.com/prod/20260318/bb75c9e5-6a4f-45f4-8baa-35db8bf4fd5e.jpg?x-oss-process=image/resize,m_lfit,w_640', cores:[] },
        { nome:'Silk PLA+', img:'https://media.sunlu.com/prod/20260807/0a63130a-0d71-467c-91a4-c8ae25028768.jpg?x-oss-process=image/resize,m_lfit,w_640', cores:[] },
        { nome:'PETG', img:'https://media.sunlu.com/prod/20260320/29cf23ea-4955-4e04-8bd8-783855f63ea3.jpg?x-oss-process=image/resize,m_lfit,w_640', cores:[] },
        { nome:'ABS', img:'https://media.sunlu.com/prod/20261202/a6be3675-90f1-4b63-80c8-bcfa926e48c3.jpg?x-oss-process=image/resize,m_lfit,w_640', cores:[] },
        { nome:'TPU 90A', img:'https://media.sunlu.com/prod/20260320/44e645ce-2260-4a7e-a0a1-ffa4cd5b49b3.jpg?x-oss-process=image/resize,m_lfit,w_640', cores:[] }
      ]},
      { nome:'Multfila', tipos:[
        { nome:'PLA', cores:[] },
        { nome:'PLA Matte', cores:[] },
        { nome:'PLA Silk', cores:[] },
        { nome:'PETG', cores:[] },
        { nome:'ABS', cores:[] },
        { nome:'TPU', cores:[] }
      ]}
      /* Quando chegar o carregamento, coloque as cores em cada tipo:
         cores:[ { nome:'Preto', hex:'#111111' }, { nome:'Branco', hex:'#f4f4f2', disp:false } ] */
    ]
  },

  { id:'insumos', nome:'Insumos', icone:'ferramentas', cor:'#ffd43b',
    txt:'Bicos, mesas, adesivos, ferramentas e peças de reposição.',
    grupos:[
      { nome:'Bicos', itens:[
        { nome:'Bico 0,4 mm (latão)', preco:null },
        { nome:'Bico 0,6 mm (aço endurecido)', preco:null, disp:false }
      ]},
      { nome:'Mesas', itens:[
        { nome:'Mesa magnética PEI', preco:null },
        { nome:'Mesa texturizada', preco:null }
      ]},
      { nome:'Adesivos', itens:[
        { nome:'Cola em bastão para mesa', preco:null },
        { nome:'Spray adesivo para mesa', preco:null }
      ]},
      { nome:'Ferramentas', itens:[
        { nome:'Kit de espátulas', preco:null },
        { nome:'Alicate de corte rente', preco:null },
        { nome:'Agulhas de limpeza de bico', preco:null }
      ]}
    ]
  }
  ]
}
];
