export const BUSINESS = {
  slug: 'pizza-pasta-santa-cruz',
  name: 'Pizza & Pasta Santa Cruz',
  shortName: 'Santa Cruz',
  tagline: 'Cozinha italiana artesanal no centro de Braga — pizzas com tomate San Marzano, pastas frescas, burrata e sobremesas da casa.',
  city: 'Braga',
  neighborhood: 'Braga · Cozinha Italiana Artesanal',
  address: 'R. de São Marcos 124 · 4700-308 Braga',
  hoursText: 'Todos os dias · 12h–16h e 19h–23h',
  openHours: { start: 12, end: 23 },
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 12h',
  rating: '4,7',
  ratingLabel: '4,7 no Google · Braga',
  whatsapp: '351966451541',
  whatsappDisplay: '+351 966 451 541',
  mapsUrl:
    'https://www.google.com/maps/place/Pizza+e+Pasta+Santa+Cruz/data=!4m7!3m6!1s0xd24ffa6d9d1ff6b:0xf0aa7ebfa3d83701!8m2!3d41.5497835!4d-8.4241572!16s%2Fg%2F11yfkj3j8m!19sChIJa__R2ab_JA0RATfYo79-qvA?authuser=0&hl=pt-PT',
  heroImage: '/images/hero-santacruz.webp',
  searchPlaceholder: 'Pesquisar pizza, pasta, burrata, carbonara, tiramisù...',
  emptySearchHint: 'Experimente procurar por Margherita, Braga Speciale, Carbonara, Lasagne ou Tiramisù.',
  primaryCta: { label: 'Pizzas Artesanais', categoryId: 'pizzas', i18n: { en: 'Artisan Pizzas', es: 'Pizzas Artesanales' } },
  secondaryCta: { label: 'Pastas Frescas', categoryId: 'pastas', i18n: { en: 'Fresh Pastas', es: 'Pastas Frescas' } },
  orderTypes: [
    { id: 'mesa', label: 'Mesa / Esplanada', i18n: { en: 'Table / Terrace', es: 'Mesa / Terraza' } },
    { id: 'retirada', label: 'Take-away', i18n: { en: 'Take-away', es: 'Recogida' } },
    { id: 'delivery', label: 'Entrega', i18n: { en: 'Delivery', es: 'Envío' } },
  ],
  payments: ['MB Way', 'Multibanco', 'Dinheiro'],
  paymentSummary: 'MB Way · Multibanco · Dinheiro',
  deliveryFeeNote: 'Confirme disponibilidade e taxa de entrega no WhatsApp consoante a zona em Braga.',
  highlights: [
    'Pizzas artesanais com tomate San Marzano e mozzarella Fior di Latte',
    'Pastas frescas preparadas na hora (Carbonara, Lasagne, Tartufo)',
    'Pedido direto no WhatsApp — zero comissões de plataformas',
  ],
  tutorialTitle: 'Como funciona a ementa da Pizza & Pasta Santa Cruz',
  tutorialSteps: [
    {
      iconName: 'Utensils',
      title: '1. Explore a ementa em PT, EN ou ES',
      text: 'Ideal para clientes locais e turistas em Braga: escolha entradas, pizzas artesanais, pastas frescas e sobremesas em segundos.',
    },
    {
      iconName: 'ShoppingBag',
      title: '2. Mesa, Take-away ou Entrega',
      text: 'Funciona com QR Code nas mesas/esplanada e também para recolha na loja ou encomendas pelo WhatsApp.',
    },
    {
      iconName: 'MessageCircle',
      title: '3. Encomenda organizada no WhatsApp',
      text: 'O pedido chega completo no WhatsApp oficial do restaurante, sem comissões de plataformas externas.',
    },
  ],
}

export const CATEGORIES = [
  { id: 'entradas', name: 'Entradas', i18n: { en: 'Starters', es: 'Entrantes' } },
  { id: 'pizzas', name: 'Pizzas', i18n: { en: 'Pizzas', es: 'Pizzas' } },
  { id: 'pastas', name: 'Pastas', i18n: { en: 'Fresh Pastas', es: 'Pastas' } },
  { id: 'sobremesas', name: 'Sobremesas', i18n: { en: 'Desserts', es: 'Postres' } },
  { id: 'bebidas', name: 'Bebidas', i18n: { en: 'Drinks', es: 'Bebidas' } },
]

export const CROSS_SELL_DRINK_IDS = ['vinho-casa', 'super-bock', 'refri-33cl', 'agua-50cl']
export const FEATURED_IDS = ['burrata', 'braga-speciale', 'carbonara-pasta', 'tagliatelle-tartufo']

const eurFormatter = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })

export function formatBRL(value) {
  return eurFormatter.format(Number(value) || 0).replace(/\u00a0/g, ' ')
}

export function isOpenNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Lisbon',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date())
    const h = Number(parts.find((p) => p.type === 'hour')?.value || 0)
    const m = Number(parts.find((p) => p.type === 'minute')?.value || 0)
    const now = h + m / 60
    return (now >= 12 && now <= 16) || (now >= 19 && now <= 23)
  } catch {
    return true
  }
}

export const ITEMS = [
  // ENTRADAS
  {
    id: 'burrata',
    category: 'entradas',
    featured: true,
    tag: 'Chef',
    name: 'Burrata ai Verde & Prosciutto',
    desc: 'Burrata cremosa com pesto genovese, presunto italiano, rúcula, tomate cherry e creme balsâmico.',
    price: 6.0,
    image: '/images/burrata.webp',
  },
  {
    id: 'pane-aglio-bacon',
    category: 'entradas',
    name: "Pane All'Aglio · Mozzarella e Bacon",
    desc: 'Massa de pizza artesanal com manteiga de alho, mozzarella, bacon e orégãos.',
    price: 4.0,
    image: '/images/pane-aglio-bacon.webp',
  },
  {
    id: 'pane-aglio',
    category: 'entradas',
    name: "Pane All'Aglio (Partilha)",
    desc: 'Massa de pizza artesanal crocante com manteiga de alho e orégãos.',
    price: 9.5,
    image: '/images/pane-aglio.webp',
  },

  // PIZZAS
  {
    id: 'braga-speciale',
    category: 'pizzas',
    featured: true,
    tag: 'Assinatura',
    name: 'Braga Speciale',
    desc: 'Tomate San Marzano, mozzarella, fiambre, bacon, pimentos, cebola roxa e orégãos.',
    price: 13.5,
    image: '/images/braga-speciale.webp',
  },
  {
    id: 'prosciutto-rucola',
    category: 'pizzas',
    tag: 'Italiana',
    name: 'Prosciutto e Rucola',
    desc: 'Tomate San Marzano, mozzarella, presunto italiano, rúcula fresca, lascas de parmesão e aceto balsâmico.',
    price: 15.0,
    image: '/images/prosciutto-rucola.webp',
  },
  {
    id: 'margherita',
    category: 'pizzas',
    name: 'Margherita',
    desc: 'Tomate San Marzano, mozzarella Fior di Latte e manjericão fresco.',
    price: 9.5,
    image: '/images/margherita.webp',
  },
  {
    id: 'diavola',
    category: 'pizzas',
    name: 'Diavola',
    desc: 'Tomate San Marzano, mozzarella, pepperoni, orégãos e manjericão.',
    price: 12.5,
    image: '/images/diavola.webp',
  },
  {
    id: 'quatro-formaggi',
    category: 'pizzas',
    name: '4 Formaggio',
    desc: 'Tomate San Marzano, mozzarella, gorgonzola, parmesão, ricotta e orégãos.',
    price: 13.5,
    image: '/images/quatro-formaggi.webp',
  },
  {
    id: 'campestre',
    category: 'pizzas',
    name: 'Campestre',
    desc: 'Tomate San Marzano, mozzarella, chourição, cogumelo, azeitona e orégãos.',
    price: 12.5,
    image: '/images/campestre.webp',
  },

  // PASTAS FRESCAS
  {
    id: 'carbonara-pasta',
    category: 'pastas',
    featured: true,
    tag: 'Tradizionale',
    name: 'Carbonara Tradizionale',
    desc: 'Massa Spaghetti, bacon crocante, ovo, pimenta preta envolvida com queijo parmesão.',
    price: 11.95,
    image: '/images/carbonara.webp',
  },
  {
    id: 'lasagne-bolognese',
    category: 'pastas',
    tag: 'Forno',
    name: 'Lasagne Bolognese',
    desc: 'Camadas de massa fresca, carne picada envolvida no molho aurora, mozzarella e manjericão.',
    price: 12.95,
    image: '/images/lasagne.webp',
  },
  {
    id: 'tagliatelle-tartufo',
    category: 'pastas',
    featured: true,
    tag: 'Trufa',
    name: 'Tagliatelle c/ Shitake e Tartufo',
    desc: 'Massa Tagliatelle fresca, cogumelo shiitake salteado, creme de trufa e azeite trufado.',
    price: 15.0,
    image: '/images/tartufo.webp',
  },

  // SOBREMESAS
  {
    id: 'tiramisu',
    category: 'sobremesas',
    tag: 'Clássico',
    name: 'Tiramisù',
    desc: 'Sobremesa italiana tradicional da casa com mascarpone cremoso, café e cacau.',
    price: 5.0,
    image: '/images/tiramisu.webp',
  },
  {
    id: 'pizza-cioccolato',
    category: 'sobremesas',
    name: 'Pizza al Cioccolato',
    desc: 'Massa artesanal quentinha coberta com chocolate cremoso.',
    price: 6.0,
    image: '/images/pizza-cioccolato.webp',
  },
  {
    id: 'gelato',
    category: 'sobremesas',
    name: 'Gelato',
    desc: 'Gelado italiano cremoso — escolha Chocolate ou Baunilha.',
    price: 3.0,
    image: '/images/gelato.webp',
    options: [
      {
        id: 'sabor-gelato',
        label: 'Sabor',
        type: 'single',
        required: true,
        default: 0,
        choices: [{ label: 'Chocolate' }, { label: 'Baunilha' }],
      },
    ],
  },

  // BEBIDAS
  {
    id: 'vinho-casa',
    category: 'bebidas',
    name: 'Vinho Italiano / da Casa',
    desc: 'Escolha copo ou garrafa (Tinto ou Branco) para harmonizar com a sua pizza ou pasta.',
    price: 4.5,
    image: '/images/vinho.webp',
    options: [
      {
        id: 'opcao-vinho',
        label: 'Formato',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Copo (Tinto ou Branco)', price: 0 },
          { label: 'Garrafa 75cl', price: 11.5 },
        ],
      },
    ],
  },
  {
    id: 'super-bock',
    category: 'bebidas',
    name: 'Super Bock 33cl',
    desc: 'Cerveja bem gelada.',
    price: 2.5,
    image: '/images/super-bock.webp',
  },
  {
    id: 'refri-33cl',
    category: 'bebidas',
    name: 'Refrigerante 33cl',
    desc: 'Coca-Cola, Coca-Zero, Ice Tea ou Sumol bem fresco.',
    price: 2.5,
    image: '/images/refri-33cl.webp',
  },
  {
    id: 'agua-50cl',
    category: 'bebidas',
    name: 'Água 50cl',
    desc: 'Água mineral natural.',
    price: 1.5,
    image: '/images/agua.webp',
  },
]
