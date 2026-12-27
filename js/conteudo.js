/* =====================================================================
   CONTEÚDO DO GUIA · STUDIO SOUL HOUSING
   Todo o texto fica aqui, em português (pt) e inglês (en).
   SEGURANÇA: nunca colocar código da porta ou dados de hóspedes.
   O número da vaga aparece a pedido da Laila (27/12/2026). O Wi-Fi aparece a pedido da Laila (revisão de 26/12/2026):
   qualquer pessoa com o link consegue ler. Para tirar do site, apague
   só a linha "wifi" logo abaixo; o guia volta a dizer que os dados
   chegam pelo chat.
   ===================================================================== */
const GUIA = {
  wifi: { rede: "AP 208 - 5G", senha: "Soul1234#" },
  whatsapp: "5561991117916",
  whatsappTexto: "(61) 99111-7916",
  pdf: { pt: ["guia-soul-housing-pt.pdf", "Guia Soul Housing — Português.pdf"], en: ["soul-housing-guest-guide-en.pdf", "Soul Housing Guest Guide — English.pdf"] },
  airbnb: "https://www.airbnb.com.br/h/soulhousing",
  mapa: "Soul Housing & Shop, CRNW 510 Bloco B, Noroeste, Brasília",
  atendimento: [8, 22],

  ui: {
    inicio: { pt: "Início", en: "Home" },
    studio: { pt: "O Studio", en: "The studio" },
    conheca: { pt: "Conheça o Studio", en: "Take a look around" },
    wifiT: { pt: "Internet Wi-Fi", en: "Wi-Fi internet" },
    rede: { pt: "Rede", en: "Network" },
    senha: { pt: "Senha", en: "Password" },
    copiar: { pt: "Copiar senha", en: "Copy password" },
    copiado: { pt: "Senha copiada", en: "Password copied" },
    copieVoce: { pt: "Senha selecionada", en: "Password selected" },
    pedirBerco: { pt: "Solicitar o berço", en: "Request the crib" },
    verTodas: { pt: "Ver todas as fotos", en: "See all photos" },
    seguinte: { pt: "Ver", en: "See" },
    info: { pt: "Informações", en: "Stay info" },
    infoCurto: { pt: "Estadia", en: "Stay" },
    regras: { pt: "Regras", en: "House rules" },
    explorar: { pt: "Explorar", en: "Explore" },
    contato: { pt: "Contato", en: "Contact" },
    ola: { pt: "Bem-⁠vindo ao Soul Housing", en: "Welcome to Soul Housing" },
    sub: { pt: "Seu espaço de conforto e praticidade em Brasília.", en: "Your comfortable, easy place to stay in Brasília." },
    busca: { pt: "O que você precisa encontrar?", en: "What do you need to find?" },
    buscar: { pt: "Buscar", en: "Search" },
    fechar: { pt: "Fechar", en: "Close" },
    sugestoes: { pt: "Mais procurados", en: "Most searched" },
    resultados: { pt: "Resultados", en: "Results" },
    vazio: { pt: "Nada com esse nome no guia.", en: "Nothing by that name in this guide." },
    vazioDica: { pt: "Tente uma palavra mais curta ou pergunte à Lucy.", en: "Try a shorter word, or ask Lucy." },
    verCheckin: { pt: "Ver meu check-in", en: "See my check-in" },
    sobre: { pt: "Sobre o Studio", en: "About the studio" },
    sobreTxt: { pt: "Um studio moderno e mobiliado no Noroeste, com quarto, sala e cozinha equipada. Mercados, padarias, cafés e restaurantes ficam por perto, e boa parte do dia dá para resolver a pé.", en: "A modern, furnished studio in Noroeste, with a bedroom, living room and equipped kitchen. Grocery stores, bakeries, cafés and restaurants are close by, and much of your day can be done on foot." },
    verFotos: { pt: "Ver as fotos", en: "See the photos" },
    ambientes: { pt: "Ambiente por ambiente", en: "Room by room" },
    momento: { pt: "Em que momento da estadia você está?", en: "Where are you in your stay?" },
    mapa: { pt: "Abrir no mapa", en: "Open in Maps" },
    passo: { pt: "Ver passo a passo", en: "See each step" },
    lista: { pt: "Abrir a lista de saída", en: "Open the check-out list" },
    perto: { pt: "No térreo do prédio", en: "On the building's ground floor" },
    pertoSub: { pt: "Farmácia, almoço e pizza sem precisar de carro.", en: "Pharmacy, lunch and pizza, no car needed." },
    verBairro: { pt: "Ver o bairro", en: "See the neighbourhood" },
    falar: { pt: "Falar com Lucy", en: "Message Lucy" },
    falarZap: { pt: "Falar com Lucy no WhatsApp", en: "Message Lucy on WhatsApp" },
    online: { pt: "Atendendo agora, até as 22h", en: "Available now, until 10 pm" },
    offline: { pt: "Responde das 8h às 22h", en: "Replies from 8 am to 10 pm" },
    recomecar: { pt: "Recomeçar", en: "Start over" },
    pronto: { pt: "Tudo certo. Boa viagem!", en: "All set. Have a safe trip!" },
    feito: { pt: "de", en: "of" },
    todos: { pt: "Todos", en: "All" },
    anterior: { pt: "Foto anterior", en: "Previous photo" },
    proxima: { pt: "Próxima foto", en: "Next photo" },
    ampliar: { pt: "Ampliar foto", en: "Enlarge photo" },
    pdf: { pt: "Baixar em PDF", en: "Download PDF" },
    pular: { pt: "Ir para o conteúdo", en: "Skip to content" }
  },

  atalhos: [
    { icone: "key-round", rota: "info-chegar", t: { pt: "Check-in", en: "Check-in" } },
    { icone: "wifi", rota: "info-usar-wifi", t: { pt: "Wi-Fi", en: "Wi-Fi" } },
    { icone: "car", rota: "info-chegar-garagem", t: { pt: "Garagem", en: "Parking" } },
    { icone: "log-out", rota: "info-sair", t: { pt: "Check-out", en: "Check-out" } },
    { icone: "compass", rota: "explorar-noroeste", t: { pt: "Explorar o bairro", en: "Explore nearby" } },
    { icone: "message-circle", rota: "contato", t: { pt: "Falar com Lucy", en: "Message Lucy" } }
  ],

  momentos: {
    chegar: {
      nome: { pt: "Vou chegar", en: "Arriving" }, hora: { pt: "15h", en: "3 pm" },
      rotulo: { pt: "Check-in a partir das", en: "Check-in from" },
      linhas: [
        { icone: "id-card", rota: "info-chegar", t: { pt: "Tenha um documento com foto em mãos", en: "Have a photo ID ready" } },
        { icone: "smartphone", rota: "info-chegar-senha", t: { pt: "A senha da porta chega pelo chat às 15h", en: "Your door code arrives by chat at 3 pm" } },
        { icone: "car", rota: "info-chegar-garagem", t: { pt: "Há uma vaga coberta no subsolo", en: "There is one covered space underground" } }
      ]
    },
    aqui: {
      nome: { pt: "Estou aqui", en: "Staying" },
      linhas: [
        { icone: "wifi", rota: "info-usar-wifi", t: { pt: "Conectar ao Wi-Fi", en: "Connect to the Wi-Fi" } },
        { icone: "coffee", rota: "info-usar-capsulas", t: { pt: "Fazer um café", en: "Make a coffee" } },
        { icone: "wind", rota: "info-usar-ar", t: { pt: "Ar-condicionado", en: "Air conditioning" } },
        { icone: "trash-2", rota: "info-regras-lixo", t: { pt: "Onde deixar o lixo", en: "Where to take the rubbish" } },
        { icone: "moon", rota: "info-regras-silencio", t: { pt: "Silêncio das 22h às 7h", en: "Quiet hours, 10 pm to 7 am" } }
      ]
    },
    sair: {
      nome: { pt: "Vou sair", en: "Leaving" }, hora: { pt: "12h", en: "12 pm" },
      rotulo: { pt: "Check-out até as", en: "Check-out by" },
      linhas: []
    }
  },

  info: {
    chegar: { nome: { pt: "Chegar", en: "Arrive" }, titulo: { pt: "Sua chegada", en: "Your arrival" } },
    usar: { nome: { pt: "Usar", en: "Use" }, titulo: { pt: "O que tem no Studio", en: "What's in the studio" } },
    regras: { nome: { pt: "Regras", en: "Rules" }, titulo: { pt: "Regras da casa", en: "House rules" } },
    sair: { nome: { pt: "Sair", en: "Leave" }, titulo: { pt: "Antes de sair", en: "Before you leave" } }
  },

  chegada: {
    passos: [
      { t: { pt: "Vá até a recepção do condomínio", en: "Go to the building's front desk" }, d: { pt: "A portaria funciona 24 horas.", en: "It is staffed 24 hours a day." } },
      { t: { pt: "Apresente um documento oficial com foto", en: "Show an official photo ID" } },
      { t: { pt: "Faça o cadastro de acesso", en: "Register for access" } },
      { t: { pt: "Cadastre a biometria facial", en: "Register your face" }, d: { pt: "É ela que libera sua entrada e saída do prédio.", en: "It lets you in and out of the building." } },
      { id: "senha", t: { pt: "Abra a porta com a sua senha", en: "Open the door with your code" }, d: { pt: "A senha numérica chega pelo chat da plataforma de hospedagem às 15h, no dia do check-in.", en: "The numeric code arrives through your booking platform's chat at 3 pm on check-in day." } }
    ],
    endereco: { t: { pt: "Endereço", en: "Address" }, linhas: ["Soul Housing & Shop", "CRNW 510, Bloco B, Lote 2", "Setor Noroeste, Brasília, DF"] },
    garagem: { t: { pt: "Garagem", en: "Parking" }, d: { pt: "Uma vaga coberta, no subsolo. É a vaga 170, com o número pintado no chão.", en: "One covered space, underground. It is space 170, with the number painted on the floor." } }
  },

  usar: [
    { id: "cozinha", icone: "cooking-pot", foto: "cozinha", nome: { pt: "Cozinha", en: "Kitchen" }, itens: [
      { id: "capsulas", icone: "coffee", foto: "cafe-bandeja", t: { pt: "Cafeteira Três Corações", en: "Três Corações coffee machine" }, d: { pt: "As cápsulas de cortesia ficam à sua espera no check-in.", en: "Complimentary capsules are waiting for you at check-in." }, k: "café cápsula expresso espresso coffee capsule pod" },
      { id: "cafeteira", icone: "coffee", foto: "cozinha-cafeteira2", t: { pt: "Cafeteira tradicional", en: "Drip coffee maker" }, k: "café coado filtro coffee" },
      { id: "chaleira", icone: "cooking-pot", foto: "cozinha-chaleira2", t: { pt: "Chaleira elétrica", en: "Electric kettle" }, k: "chá água quente tea hot water" },
      { id: "microondas", icone: "microwave", foto: "cozinha-microondas", t: { pt: "Micro-ondas", en: "Microwave" }, k: "microondas esquentar heat" },
      { id: "agua", icone: "droplets", foto: "cozinha-agua", t: { pt: "Filtro de água gelada", en: "Chilled water filter" }, k: "beber drinking purificador cold water" },
      { id: "cooktop", icone: "cooking-pot", foto: "cozinha-cooktop", t: { pt: "Cooktop de quatro bocas", en: "Four-burner cooktop" }, k: "fogao cozinhar gas stove hob cook" },
      { id: "panelas", icone: "cooking-pot", foto: "cozinha-panelas", t: { pt: "Panelas e frigideira", en: "Pots and frying pan" }, d: { pt: "Na gaveta da bancada.", en: "In the drawer under the counter." }, k: "panela cacarola pan" },
      { id: "loucas", icone: "utensils", foto: "cozinha-loucas", t: { pt: "Pratos, copos e taças", en: "Plates, glasses and wine glasses" }, d: { pt: "No armário acima da pia.", en: "In the cupboard above the sink." }, k: "louca prato copo taca vinho dishes" },
      { id: "talheres", icone: "utensils", foto: "cozinha-talheres", t: { pt: "Talheres e utensílios", en: "Cutlery and utensils" }, d: { pt: "Na gaveta ao lado do cooktop.", en: "In the drawer by the cooktop." }, k: "garfo faca colher tesoura abridor fork knife spoon" } ] },
    { id: "conforto", icone: "wind", foto: "quarto-armario", nome: { pt: "Conforto", en: "Comfort" }, itens: [
      { id: "ar", icone: "wind", foto: "quarto-tv", t: { pt: "Ar-condicionado", en: "Air conditioning" }, d: { pt: "São dois aparelhos: um no quarto e um na sala.", en: "Two units: one in the bedroom, one in the living room." }, k: "ar condicionado frio calor climatização ac cooling" },
      { id: "cama", icone: "bed-double", foto: "quarto-aberto", t: { pt: "Cobertor", en: "Blanket" }, d: { pt: "Fica no armário do quarto.", en: "In the bedroom wardrobe." }, k: "cobertor manta coberta frio roupa de cama blanket throw bedding" },
      { id: "berco", icone: "baby", foto: "berco", t: { pt: "Berço para bebê", en: "Baby crib" }, d: { pt: "Para solicitar um berço, entre em contato com a anfitriã antes da chegada para confirmar a disponibilidade e organizar sua estadia.", en: "To request a crib, contact your host before you arrive to confirm availability and plan your stay." }, k: "berco bebe crianca nenem infantil baby cot child infant" } ] },
    { id: "tecnologia", icone: "wifi", foto: "quarto-tv", nome: { pt: "Tecnologia", en: "Tech" }, itens: [
      { id: "wifi", icone: "wifi", t: { pt: "Wi-Fi", en: "Wi-Fi" }, d: { pt: "O nome da rede e a senha são enviados pelo chat da plataforma.", en: "The network name and password are sent by your booking platform's chat." }, k: "internet senha rede wifi password network" },
      { id: "tv", icone: "tv", foto: "quarto-televisao", t: { pt: "Televisão", en: "TV" }, d: { pt: "Com acesso a plataformas de streaming.", en: "With access to streaming platforms." }, k: "tv televisão streaming filme series netflix youtube movies" } ] },
    { id: "lavanderia", icone: "washing-machine", foto: "lavadora", nome: { pt: "Lavanderia", en: "Laundry" }, itens: [
      { id: "lavar", icone: "washing-machine", t: { pt: "Máquina de lavar", en: "Washing machine" }, d: { pt: "Fica na cozinha.", en: "In the kitchen." }, k: "roupa lavar laundry clothes lavadora" },
      { id: "limpeza", icone: "sparkles", foto: "lavanderia-armario", t: { pt: "Produtos de limpeza", en: "Cleaning supplies" }, d: { pt: "No armário da lavanderia, na cozinha.", en: "In the laundry cupboard, in the kitchen." }, k: "sabão detergente vassoura soap broom" } ] },
    { id: "banho", icone: "bath", foto: "banheiro", nome: { pt: "Banho", en: "Bathroom" }, itens: [
      { id: "shampoo", icone: "droplets", foto: "banheiro-frascos", t: { pt: "Sabonete, shampoo e condicionador", en: "Soap, shampoo and conditioner" }, rotulos: [{ pt: "Condicionador", en: "Conditioner" }, { pt: "Shampoo", en: "Shampoo" }], k: "banheiro chuveiro higiene shower toiletries" },
      { id: "secador", icone: "wind", foto: "banheiro-secador", t: { pt: "Secador de cabelo", en: "Hair dryer" }, k: "cabelo hair hairdryer" } ] }
  ],

  regras: [
    { id: "silencio", icone: "moon", t: { pt: "Silêncio das 22h às 7h", en: "Quiet from 10 pm to 7 am" }, k: "barulho som música noise horário quiet hours" },
    { id: "fumar", icone: "cigarette-off", t: { pt: "Não é permitido fumar", en: "No smoking" }, k: "cigarro fumante vape smoke" },
    { id: "festas", icone: "party-popper", t: { pt: "Sem festas ou comemorações", en: "No parties or celebrations" }, k: "aniversário evento party" },
    { id: "visitas", icone: "users", t: { pt: "Visitas só com autorização", en: "Visitors need approval" }, d: { pt: "Combine antes com a Lucy.", en: "Please check with Lucy first." }, k: "amigos convidados guests friends" },
    { id: "pets", icone: "paw-print", t: { pt: "Um pet pequeno, de até 6 kg", en: "One small pet, up to 6 kg" }, d: { pt: "O limite é de um animal por hospedagem.", en: "The limit is one animal per stay." }, k: "cachorro gato animal dog cat pet" },
    { id: "lixo", icone: "trash-2", t: { pt: "Lixo na lixeira do andar", en: "Rubbish goes in the hallway bin" }, d: { pt: "Há lixeiras no banheiro e na cozinha. A coletiva fica no andar, ao lado do elevador.", en: "There are bins in the bathroom and kitchen. The shared one is on your floor, next to the lift." }, k: "lixeira reciclagem trash garbage bin" }
  ],

  saida: [
    { icone: "sparkles", t: { pt: "Desligar as luzes", en: "Turn off the lights" } },
    { icone: "wind", t: { pt: "Desligar os dois aparelhos de ar-⁠condicionado", en: "Turn off both air conditioners" } },
    { icone: "door-open", t: { pt: "Fechar a janela", en: "Close the window" } },
    { icone: "trash-2", t: { pt: "Recolher o lixo", en: "Collect the rubbish" } },
    { icone: "trash-2", t: { pt: "Levar o lixo à lixeira do andar, ao lado do elevador", en: "Take it to the bin on your floor, next to the lift" } }
  ],

  /* Fotos do Studio, por ambiente */
  fotos: [
    { id: "quarto", nome: { pt: "Quarto", en: "Bedroom" }, f: [
      ["quarto", "Cama de casal", "Double bed"],
      ["quarto-janela", "Cama e janela", "Bed and window"],
      ["quarto-armario", "Cama e armário", "Bed and wardrobe"],
      ["quarto-luz", "Luz de cabeceira", "Bedside lamp"],
      ["quarto-aberto", "Armário por dentro", "Inside the wardrobe"],
      ["quarto-cabides", "Cabides", "Hangers"],
      ["quarto-parede", "TV, ar e banheiro", "TV, AC and bathroom"],
      ["quarto-toalhas", "Toalhas", "Towels"],
      ["quarto-televisao", "Televisão", "TV"],
      ["quarto-controles", "Controles", "Remotes"],
      ["berco-v", "Berço", "Crib"] ] },
    { id: "sala", nome: { pt: "Sala", en: "Living room" }, f: [
      ["sala", "Sala e mesa", "Living and dining"],
      ["sala-vertical", "Sofá e quadro", "Sofa and artwork"],
      ["sala-ampla", "Sala inteira", "The whole room"],
      ["sala-parede", "Aparador e ar", "Sideboard and AC"],
      ["sala-sofa", "Sofá-cama fechado", "Sofa bed, closed"],
      ["sofa", "Almofada e manta", "Cushion and throw"],
      ["sofa-cama", "Sofá-cama aberto", "Sofa bed, open"],
      ["sala-aparador", "Aparador", "Sideboard"],
      ["sala-jantar", "Da mesa ao sofá", "From table to sofa"],
      ["sala-folhas", "Folhagem", "Greenery"],
      ["sala-quadros", "Quadros", "Artwork"],
      ["sala-enfeite", "Livro e enfeite", "Book and ornament"] ] },
    { id: "mesa", nome: { pt: "Mesa", en: "Dining" }, f: [
      ["mesa-posta", "Mesa e entrada", "Table and entrance"],
      ["mesa-vertical", "Lugar para o café", "Breakfast spot"],
      ["mesa", "Mesa para quatro", "Table for four"],
      ["mesa-pao", "Café servido", "Breakfast served"],
      ["mesa-cafe", "Café da manhã", "Breakfast"],
      ["mesa-tacas", "Taças e xícaras", "Glasses and cups"] ] },
    { id: "cozinha", nome: { pt: "Cozinha", en: "Kitchen" }, f: [
      ["cozinha", "Cozinha", "Kitchen"],
      ["cozinha-ampla", "Cozinha inteira", "The whole kitchen"],
      ["cozinha-bancada", "Pia e bancada", "Sink and counter"],
      ["cozinha-lado", "Geladeira e lavadora", "Fridge and washer"],
      ["cozinha-loucas", "Copos, taças e pratos", "Glasses and plates"],
      ["cozinha-talheres", "Talheres e utensílios", "Cutlery and utensils"],
      ["cozinha-panelas", "Panelas e frigideira", "Pots and pan"],
      ["cozinha-cooktop", "Cooktop", "Cooktop"],
      ["cozinha-eletros", "Cafeteira, chaleira e micro-ondas", "Coffee maker, kettle, microwave"],
      ["cafe-bandeja", "Cafeteira de cápsulas", "Capsule coffee machine"],
      ["cozinha-cafeteira2", "Cafeteira tradicional", "Drip coffee maker"],
      ["cozinha-agua", "Filtro de água", "Water filter"],
      ["cozinha-chaleira2", "Chaleira elétrica", "Electric kettle"],
      ["cozinha-microondas", "Micro-ondas", "Microwave"],
      ["lavadora", "Máquina de lavar", "Washing machine"] ] },
    { id: "banheiro", nome: { pt: "Banheiro", en: "Bathroom" }, f: [
      ["banheiro", "Bancada", "Counter"],
      ["banheiro-armarios", "Armários e secador", "Cabinets and hair dryer"],
      ["banheiro-pia", "Pia", "Sink"],
      ["banheiro-inteiro", "Banheiro inteiro", "The whole bathroom"],
      ["banheiro-frascos", "Condicionador e shampoo", "Conditioner and shampoo"],
      ["banheiro-box", "Box", "Shower"],
      ["banheiro-toalha", "Toalha de rosto", "Hand towel"] ] },
    { id: "predio", nome: { pt: "Prédio", en: "Building" }, f: [
      ["fachada", "Entrada do prédio", "Building entrance"],
      ["lobby", "Lobby", "Lobby"],
      ["garagem-inteira", "Garagem no subsolo", "Underground parking"] ] }
  ],
  condominio: { t: { pt: "O condomínio", en: "The building" }, d: { pt: "Lobby, garagem e portaria 24 horas. O prédio não tem academia, piscina ou área de lazer para hóspedes.", en: "Lobby, parking and a 24-hour front desk. The building has no gym, pool or leisure area for guests." } },

  filtros: [
    { id: "todos", nome: { pt: "Todos", en: "All" } }, { id: "cafe", nome: { pt: "Cafés", en: "Cafés" }, icone: "croissant" }, { id: "rest", nome: { pt: "Restaurantes", en: "Restaurants" }, icone: "utensils" },
    { id: "merc", nome: { pt: "Mercados", en: "Groceries" }, icone: "shopping-basket" }, { id: "farm", nome: { pt: "Farmácias", en: "Pharmacies" }, icone: "pill" }, { id: "acad", nome: { pt: "Academias", en: "Gyms" }, icone: "dumbbell" }, { id: "loja", nome: { pt: "Lojas", en: "Shops" }, icone: "shirt" }
  ],
  /* no: true = no complexo Soul Housing & Shop. e = endereço. m = busca no mapa.
     Nomes e endereços conferidos no Google Maps em 26/12/2026. */
  lugares: [
    { n: "Regali Della Cucina", c: "rest", no: true, foto: "regali", m: "Regali Della Cucina Noroeste Brasília", d: { pt: "Cozinha italiana", en: "Italian" } },
    { n: "Drogasil", c: "farm", no: true, foto: "drogasil", m: "Drogasil CRNW 510 Noroeste Brasília", d: { pt: "Farmácia", en: "Pharmacy" } },
    { n: "Ricco Burger", c: "rest", no: true, foto: "ricco", m: "Ricco Burger Noroeste Brasília", d: { pt: "Hambúrguer", en: "Burgers" } },
    { n: "Pizzas Dom Bosco", c: "rest", no: true, foto: "dombosco", m: "Pizzaria Dom Bosco Noroeste Brasília", d: { pt: "Pizza", en: "Pizza" } },
    { n: "Koni", c: "rest", no: true, foto: "koni", m: "Koni CRNW 510 Noroeste Brasília", d: { pt: "Japonês, poke e bowls", en: "Japanese, poke and bowls" } },
    { n: "Spoleto", c: "rest", no: true, foto: "spoleto", m: "Spoleto CRNW 510 Noroeste Brasília", d: { pt: "Cozinha italiana", en: "Italian" } },
    { n: "Peça Rara", c: "loja", no: true, foto: "pecarara", m: "Peça Rara Brechó Noroeste Brasília", d: { pt: "Brechó", en: "Second-hand clothing" } },
    { n: "Casa de Marias", foto: "marias", c: "cafe", no: true, e: "CRNW 510, Noroeste", m: "Casa de Marias CRNW 510 Noroeste Brasília", d: { pt: "Padaria e restaurante. Pães artesanais, croissants, sanduíches, bolos, cafés e sucos.", en: "Bakery and restaurant. Artisan breads, croissants, sandwiches, cakes, coffee and juices." } },
    { n: "Vasco Neto", c: "acad", no: true, foto: "vasconeto-fachada", m: "Academia Vasco Neto CRNW 510 Noroeste Brasília", d: { pt: "Academia", en: "Gym" } },
    { n: "Padoca Brasília", c: "cafe", e: "CRNW 503, Bloco B", m: "Padoca Brasília CRNW 503 Noroeste Brasília", d: { pt: "Padaria", en: "Bakery" } },
    { n: "Casa Almeria", c: "cafe", e: "CLNW 2/3", m: "Casa Almeria Noroeste Brasília", d: { pt: "Café da manhã e restaurante", en: "Breakfast and restaurant" } },
    { n: "Matri Pizzeria", c: "rest", e: "CLNW 2/3", m: "Matri Pizzeria Noroeste Brasília", d: { pt: "Pizzaria", en: "Pizzeria" } },
    { n: "Memorável Burguer", c: "rest", e: "CLNW 10/11, Bloco J", m: "Memorável Burguer Noroeste Brasília", d: { pt: "Hambúrguer", en: "Burgers" } },
    { n: "Foster's Burger", c: "rest", e: "Bloco K, loja 9", m: "Foster's Burger Noroeste Brasília", d: { pt: "Hambúrguer", en: "Burgers" } },
    { n: "Norū Sushi", c: "rest", m: "Norū Sushi Noroeste Brasília", d: { pt: "Japonês", en: "Japanese" } },
    { n: "Genèse", c: "rest", e: "Ed. NEO Residências", m: "Genèse Restaurante Noroeste Brasília", d: { pt: "Cozinha brasileira", en: "Brazilian" } },
    { n: "Casa Josefina", c: "rest", e: "CLNW 2/3, Ed. Rb.One", m: "Casa Josefina Noroeste Brasília", d: { pt: "Cozinha brasileira", en: "Brazilian" } },
    { n: "Alfred's Bar", c: "rest", e: "CRNW 509, Bloco B", m: "Alfred's Bar Noroeste Brasília", d: { pt: "Bar e grill", en: "Bar and grill" } },
    { n: "Bellavia", c: "merc", m: "Bellavia Noroeste Brasília", d: { pt: "Supermercado. Dá para ir a pé", en: "Supermarket, within walking distance" } },
    { n: "Big Box", c: "merc", e: "SHCNW Trecho 2, Lote A", m: "Big Box Noroeste Brasília", d: { pt: "Supermercado", en: "Supermarket" } },
    { n: "Ultra", c: "acad", e: "CRNW 509, Bloco B", m: "Ultra Academia Noroeste Brasília", d: { pt: "Academia", en: "Gym" } },
    { n: "Evolve", c: "acad", e: "CRNW 511, Bloco A", m: "Academia Evolve Noroeste Brasília", d: { pt: "Academia", en: "Gym" } }
  ],
  passeios: [
    { n: { pt: "Catedral Metropolitana", en: "Metropolitan Cathedral" }, foto: "bsb-catedral", d: { pt: "Colunas curvas de Niemeyer e vitrais de Marianne Peretti.", en: "Niemeyer's curved columns and Marianne Peretti's stained glass." }, m: "Catedral Metropolitana de Brasília" },
    { n: { pt: "Congresso Nacional", en: "National Congress" }, foto: "bsb-congresso", d: { pt: "As duas torres e as duas cúpulas, no fim da Esplanada.", en: "The twin towers and two domes at the end of the Esplanade." }, m: "Congresso Nacional, Brasília" },
    { n: { pt: "Lago Paranoá", en: "Lake Paranoá" }, foto: "bsb-lago", d: { pt: "Bares e restaurantes na orla. Bom para o fim de tarde.", en: "Lakeside bars and restaurants. Lovely in the late afternoon." }, m: "Pontão do Lago Sul, Brasília" },
    { n: { pt: "Museu Nacional", en: "National Museum" }, foto: "bsb-museu", d: { pt: "A cúpula branca ao lado da Catedral.", en: "The white dome next to the Cathedral." }, m: "Museu Nacional da República, Brasília" },
    { n: { pt: "Palácio Itamaraty", en: "Itamaraty Palace" }, foto: "bsb-itamaraty", d: { pt: "Arcos de concreto sobre o espelho d'água.", en: "Concrete arches over a reflecting pool." }, m: "Palácio Itamaraty, Brasília" },
    { n: { pt: "Torre de TV", en: "TV Tower" }, foto: "bsb-eixo", d: { pt: "Mirante sobre o Eixo Monumental e feira de artesanato ao lado.", en: "A viewpoint over the Monumental Axis, with a craft fair beside it." }, m: "Torre de TV de Brasília" },
    { n: { pt: "Ponte JK", en: "JK Bridge" }, foto: "bsb-ponte", d: { pt: "Três arcos sobre o lago.", en: "Three arches across the lake." }, m: "Ponte JK, Brasília" },
    { n: { pt: "Estádio Mané Garrincha", en: "Mané Garrincha Stadium" }, foto: "bsb-estadio", d: { pt: "Jogos e grandes shows.", en: "Football and major concerts." }, m: "Estádio Nacional Mané Garrincha, Brasília" }
  ],
  /* Pôr do sol: o horário é calculado sozinho, todo dia, para Brasília */
  poente: {
    hoje: { pt: "Pôr do sol hoje em Brasília", en: "Sunset today in Brasília" },
    t: { pt: "O céu de Brasília merece uma pausa no fim do dia", en: "Brasília's sky is worth a pause at the end of the day" },
    linha: { pt: "Hoje o sol se põe às", en: "Today the sun sets at" },
    onde: { pt: "Onde ver", en: "Where to watch" },
    alt: { pt: "O Congresso Nacional em silhueta contra o céu alaranjado do pôr do sol", en: "The National Congress in silhouette against an orange sunset sky" },
    lugares: [["Pontão do Lago Sul", "Pontão do Lago Sul, Brasília"], ["Ermida Dom Bosco", "Ermida Dom Bosco, Brasília"], ["Praça do Cruzeiro", "Praça do Cruzeiro, Brasília"]]
  },
  creditos: { pt: "Fotos de Brasília: @telmofilho, @aanapaes, @anitamonteiro, @slumki, @jballa, @gfrshoots, @danielpcosta, @roinuj16 e @weigler, via Unsplash.", en: "Brasília photos: @telmofilho, @aanapaes, @anitamonteiro, @slumki, @jballa, @gfrshoots, @danielpcosta, @roinuj16 and @weigler, via Unsplash." },

  textos: {
    noroeste: { pt: "Noroeste", en: "Noroeste" }, brasilia: { pt: "Brasília", en: "Brasília" },
    explorarT: { pt: "O bairro fica na porta", en: "The neighbourhood is at your door" },
    bsbT: { pt: "Descubra Brasília", en: "Discover Brasília" },
    complexo: { pt: "No Soul Housing & Shop", en: "At Soul Housing & Shop" }, arredores: { pt: "Pelo Noroeste", en: "Around Noroeste" },
    nenhumPredio: { pt: "", en: "" },
    delivery: { pt: "Prefere pedir? O iFood entrega aqui.", en: "Rather order in? iFood delivers here." },
    contatoT: { pt: "Precisa de ajuda?", en: "Need a hand?" },
    contatoD: { pt: "Lucy Magalhães é a sua anfitriã.", en: "Lucy Magalhães is your host." },
    chat: { pt: "Chat do Airbnb", en: "Airbnb chat" }, chatD: { pt: "Senhas e dados da reserva chegam por aqui.", en: "Codes and booking details arrive here." },
    portaria: { pt: "Portaria 24 horas", en: "24-hour front desk" }, portariaD: { pt: "Fica na recepção do prédio.", en: "In the building lobby." },
    zapBerco: { pt: "Olá, Lucy! Gostaria de solicitar o berço para a minha estadia no Soul Housing.", en: "Hi, Lucy! I'd like to request the crib for my stay at Soul Housing." },
    zap: { pt: "Olá, Lucy! Estou consultando o guia do Soul Housing e gostaria de uma informação.", en: "Hi, Lucy! I'm using the Soul Housing guide and would like some information." }
  },

  /* Termos extras da busca */
  busca: [
    { icone: "key-round", rota: "info-chegar", t: { pt: "Check-in", en: "Check-in" }, s: { pt: "A partir das 15h", en: "From 3 pm" }, k: "checkin chegada entrada horario chegar arrival arrive hora biometria facial documento recepção cadastro" },
    { icone: "log-out", rota: "info-sair", t: { pt: "Check-out", en: "Check-out" }, s: { pt: "Até as 12h, com lista do que conferir", en: "By 12 pm, with a checklist" }, k: "checkout saida sair horario departure leave ir embora hora" },
    { icone: "key-round", rota: "info-chegar-senha", t: { pt: "Senha da porta", en: "Door code" }, s: { pt: "Chega pelo chat às 15h", en: "Sent by chat at 3 pm" }, k: "fechadura codigo chave acesso lock key code password" },
    { icone: "car", rota: "info-chegar-garagem", t: { pt: "Garagem", en: "Parking" }, s: { pt: "Uma vaga coberta no subsolo", en: "One covered space underground" }, k: "vaga carro estacionamento estacionar subsolo car garage" },
    { icone: "map-pin", rota: "info-chegar-endereco", t: { pt: "Endereço e localização", en: "Address and location" }, s: { pt: "CRNW 510, Bloco B, Noroeste", en: "CRNW 510, Bloco B, Noroeste" }, k: "mapa onde fica localizacao uber como chegar map directions taxi" },
    { icone: "moon", rota: "info-regras", t: { pt: "Regras da casa", en: "House rules" }, s: { pt: "Silêncio, visitas, pets e lixo", en: "Quiet hours, visitors, pets and rubbish" }, k: "regras proibido permitido pode rules allowed" },
    { icone: "message-circle", rota: "contato", t: { pt: "WhatsApp da Lucy", en: "Lucy's WhatsApp" }, s: { pt: "Das 8h às 22h", en: "8 am to 10 pm" }, k: "whatsapp contato telefone ajuda anfitria falar emergencia problema help phone host contact" },
    { icone: "phone", rota: "contato-portaria", t: { pt: "Portaria", en: "Front desk" }, s: { pt: "Funciona 24 horas", en: "Open 24 hours" }, k: "porteiro recepcao condominio reception doorman concierge" },
    { icone: "bed-double", rota: "studio", t: { pt: "Fotos do Studio", en: "Photos of the studio" }, s: { pt: "Por ambiente", en: "Room by room" }, k: "galeria imagens quarto sala banheiro gallery pictures bedroom" },
    { icone: "dumbbell", rota: "explorar-noroeste-acad", t: { pt: "Academias", en: "Gyms" }, s: { pt: "Explorar o Noroeste", en: "Explore Noroeste" }, k: "academia treino ginastica gym fitness workout" },
    { icone: "utensils", rota: "explorar-noroeste-rest", t: { pt: "Restaurantes", en: "Restaurants" }, s: { pt: "Explorar o Noroeste", en: "Explore Noroeste" }, k: "comer almoco jantar comida ifood delivery food dinner lunch bar" },
    { icone: "shirt", rota: "explorar-noroeste-loja", t: { pt: "Lojas", en: "Shops" }, s: { pt: "Peça Rara, no prédio", en: "Peça Rara, in the building" }, k: "brecho roupa roupas moda compras loja clothes thrift vintage" },
    { icone: "pill", rota: "explorar-noroeste-farm", t: { pt: "Farmácia", en: "Pharmacy" }, s: { pt: "Drogasil, no prédio", en: "Drogasil, in the building" }, k: "remedio drogaria drugstore medicine" },
    { icone: "shopping-basket", rota: "explorar-noroeste-merc", t: { pt: "Mercados", en: "Groceries" }, s: { pt: "Bellavia e Big Box", en: "Bellavia and Big Box" }, k: "mercado supermercado compras supermarket shopping grocery" },
    { icone: "croissant", rota: "explorar-noroeste-cafe", t: { pt: "Cafés e padarias", en: "Cafés and bakeries" }, s: { pt: "Explorar o Noroeste", en: "Explore Noroeste" }, k: "padaria cafe da manha pao breakfast bakery coffee" },
    { icone: "compass", rota: "inicio-sol", t: { pt: "Pôr do sol", en: "Sunset" }, s: { pt: "O horário de hoje e onde ver", en: "Today's time and where to watch" }, k: "por do sol entardecer fim de tarde ceu sunset sky evening" },
    { icone: "compass", rota: "explorar-brasilia", t: { pt: "Passeios em Brasília", en: "Things to do in Brasília" }, s: { pt: "Arquitetura, lago e mirantes", en: "Architecture, lake and viewpoints" }, k: "turismo passeio monumento visitar tourism sightseeing museum" }
  ],
  populares: [0, 3, 1, 5, 6, 4]
};
