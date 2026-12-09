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
    txt:'Cartas colecionáveis por edição e acessórios para jogar.',
    grupos:[
      { nome:'Pokémon TCG', itens:[
        { nome:'Edição exemplo 1 — booster', desc:'Troque pelo nome da edição.', preco:null },
        { nome:'Edição exemplo 2 — booster', desc:'Troque pelo nome da edição.', preco:null, disp:false },
        { nome:'Edição exemplo 3 — box', desc:'Troque pelo nome da edição.', preco:null }
      ]},
      { nome:'Acessórios TCG', itens:[
        { nome:'Sleeves (protetores)', desc:'Protegem as cartas.', preco:null },
        { nome:'Deck box', desc:'Caixa para levar o deck.', preco:null },
        { nome:'Fichário para cartas', desc:'Organiza a coleção.', preco:null }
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
        { nome:'P1S', status:'reserva', img:'https://store.bblcdn.com/s7/default/7abb7477d233498b82a02dc93dd069df/P1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'P2S', status:'reserva', img:'https://store.bblcdn.com/s7/default/a83b8a21be45431682b72f8ae206e4fe/1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'P3C', status:'encomenda', img:'https://store.bblcdn.com/s7/qktwm/25090f2dcb8847cd8c77a5ad53d8186d/1-2-compressed.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'X2D', status:'encomenda', img:'https://store.bblcdn.com/s7/default/40dfe73491624a24bad7f8466be06d38/1-new.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H2D', status:'encomenda', img:'https://store.bblcdn.com/s7/default/7261e16b657f45c884671a9877b8eee5/1.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H2S', status:'encomenda', img:'https://store.bblcdn.com/s7/default/00e2260d0d9447569a7adc3512b7c4d7/H2S-9.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H2C', status:'encomenda', img:'https://store.bblcdn.com/s7/default/46261d7d0a484f7c9b8f9b8b0bd424bc/3.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' },
        { nome:'H3C', status:'encomenda', img:'https://store.bblcdn.com/s7/qmpte/3a94e237822441a58e466f7c10afd918/1-1-compressed.jpg__op__resize,m_lfit,w_640__op__format,f_auto__op__quality,q_80' }
      ]},
      { nome:'Flashforge', itens:[
        { nome:'AD5X com fechamento', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/ad5x_-_0000_cbb36464-822f-4d50-a04d-3e79e5b0b561.jpg?v=1764231784&width=640' },
        { nome:'AD5X sem fechamento', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/2_e056a136-84ac-4e31-a419-350d8b6b1626.png?v=1778229301&width=640' },
        { nome:'C5', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/C5_eadb2383-b228-4156-859a-941208190733.png?v=1778299244&width=640' },
        { nome:'C5 Pro', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0591/8641/3646/files/4_--2.png?v=1778291853&width=640' }
      ]},
      { nome:'Snapmaker', itens:[
        { nome:'U1', status:'reserva', img:'https://cdn.shopify.com/s/files/1/0063/3552/9029/files/U1__1.webp?v=1763625676&width=640' }
      ]},
      { nome:'Walmaker', itens:[
        { nome:'Linha Z', status:'reserva' }
      ]}
    ]
  },

  { id:'filamentos', nome:'Filamentos', icone:'filamentos', cor:'#00e485',
    txt:'Por marca e tipo. Toque na cor para pedir.',
    marcas:[
      { nome:'Marca exemplo A', tipos:[
        { nome:'PLA', cores:[
          { nome:'Preto', hex:'#111111' }, { nome:'Branco', hex:'#f4f4f2' }, { nome:'Vermelho', hex:'#d62828' },
          { nome:'Azul', hex:'#2563eb' }, { nome:'Verde', hex:'#16a34a', disp:false }, { nome:'Cinza', hex:'#8b8f94' }
        ]},
        { nome:'PLA Silk', cores:[
          { nome:'Dourado', hex:'#d4a72c' }, { nome:'Prata', hex:'#c0c4c8' }, { nome:'Cobre', hex:'#b8673a', disp:false }
        ]},
        { nome:'PETG', cores:[
          { nome:'Preto', hex:'#111111' }, { nome:'Transparente', hex:'#dfe7ea' }
        ]}
      ]},
      { nome:'Marca exemplo B', tipos:[
        { nome:'PLA Matte', cores:[
          { nome:'Preto', hex:'#1b1b1b' }, { nome:'Bege', hex:'#d8c3a5' }, { nome:'Rosa', hex:'#f4a6c0' }
        ]},
        { nome:'TPU', cores:[
          { nome:'Preto', hex:'#111111', disp:false }
        ]}
      ]}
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
