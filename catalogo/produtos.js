/* ===================================================================
   PRODUTOS DO CATÁLOGO FILOW
   -------------------------------------------------------------------
   É só editar este arquivo para mudar o que aparece em /catalogo/.

   Cada produto:
     { nome:'Nome do produto', desc:'Texto curto', preco:89.9, disp:true }
       preco: número em reais (ex.: 89.9) ou null para "Consulte o preço"
       disp:  true = disponível | false = esgotado / indisponível
              (se não escrever disp, conta como disponível)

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
    txt:'Separadas por marca. Veja o que está disponível.',
    grupos:[
      { nome:'Bambu Lab', itens:[
        { nome:'A1 Mini', preco:null, disp:true },
        { nome:'A1', preco:null, disp:true },
        { nome:'P1S', preco:null, disp:false }
      ]},
      { nome:'Flashforge', itens:[
        { nome:'AD5X', preco:null, disp:true },
        { nome:'Adventurer 5M', preco:null, disp:false }
      ]},
      { nome:'Creality', itens:[
        { nome:'Ender-3 V3 SE', preco:null, disp:true }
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
