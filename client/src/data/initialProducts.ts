import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Headphone Pro Wireless ANC Neo',
    description: 'Fone de ouvido premium com cancelamento de ruído ativo inteligente, drivers de titânio de 40mm, áudio espacial e bateria de até 45 horas com carregamento ultra-rápido.',
    price: 1299.90,
    originalPrice: 1599.00,
    category: 'Áudio & Música',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 142,
    featured: true,
    tags: ['Lançamento', 'Mais Vendido', 'ANC'],
    specs: {
      'Autonomia': 'Até 45h',
      'Conectividade': 'Bluetooth 5.3 + Cabo 3.5mm',
      'Cancelamento de Ruído': 'Híbrido Ativo (40dB)',
      'Peso': '250g'
    },
    createdAt: '2026-08-01T10:00:00Z'
  },
  {
    id: 'prod-2',
    name: 'Smartwatch Apex Ultra Titanium',
    description: 'Relógio inteligente de alta precisão com caixa em titânio aeroespacial, tela AMOLED Always-On de 1.96", GPS de dupla frequência e monitoramento de saúde 24/7.',
    price: 1899.00,
    originalPrice: 2299.00,
    category: 'Wearables',
    stock: 9,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 98,
    featured: true,
    tags: ['Titânio', 'Resistente à água 100m'],
    specs: {
      'Material': 'Titânio Aeroespacial',
      'Tela': 'AMOLED 1.96" 1000 nits',
      'Bateria': '14 dias de uso contínuo',
      'Sensores': 'ECG, SpO2, Frequência Cardíaca, Sono'
    },
    createdAt: '2026-08-05T12:00:00Z'
  },
  {
    id: 'prod-3',
    name: 'Teclado Mecânico Lumina RGB Gasket',
    description: 'Teclado mecânico 75% hot-swappable com montagem Gasket Mount, switches lineares pré-lubrificados de fábrica, keycaps PBT double-shot e iluminação RGB por tecla.',
    price: 649.90,
    originalPrice: 799.00,
    category: 'Periféricos',
    stock: 24,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 215,
    featured: true,
    tags: ['Custom', 'Gasket Mount', 'Hot-Swap'],
    specs: {
      'Layout': '75% Compacto',
      'Switches': 'Gateron Yellow Pro (Lineares)',
      'Conexão': 'Tri-mode: 2.4GHz, Bluetooth 5.0, USB-C',
      'Bateria': '4000mAh'
    },
    createdAt: '2026-08-10T14:30:00Z'
  },
  {
    id: 'prod-4',
    name: 'Câmera Mirrorless CyberShot Alpha 4K',
    description: 'Câmera digital compacta mirrorless com sensor full-frame de 33MP, gravação de vídeo 4K 60p em 10-bit 4:2:2, autofoco baseado em IA e estabilização de imagem de 5 eixos.',
    price: 4999.00,
    originalPrice: 5699.00,
    category: 'Fotografia',
    stock: 4,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 5.0,
    reviewCount: 64,
    featured: true,
    tags: ['4K 60p', 'Full-Frame', 'Profissional'],
    specs: {
      'Sensor': '33 MP Full-Frame Exmor R',
      'Gravação': '4K 60p All-Intra 10-bit',
      'ISO': '100 - 51.200 (Exp. 204.800)',
      'Estabilização': '5 eixos no corpo'
    },
    createdAt: '2026-08-12T09:15:00Z'
  },
  {
    id: 'prod-5',
    name: 'Tênis Running Boost Phantom Stealth',
    description: 'Tênis de alta performance para corrida com entressola de espuma responsiva nitro, cabedal em tecido respirável seamless e solado de borracha continental ultra aderente.',
    price: 589.90,
    originalPrice: 699.90,
    category: 'Moda & Calçados',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 183,
    featured: false,
    tags: ['Conforto', 'Corrida', 'Edição Limitada'],
    specs: {
      'Drop': '8mm',
      'Peso Médio': '235g',
      'Tipo de Pisada': 'Neutra / Supinada',
      'Amortecimento': 'Ultra Boost Nitro'
    },
    createdAt: '2026-08-14T11:20:00Z'
  },
  {
    id: 'prod-6',
    name: 'Monitor Gamer Horizon OLED 27" 240Hz',
    description: 'Monitor curvo OLED 27 polegadas com resolução QHD (2560x1440), taxa de atualização de 240Hz, tempo de resposta ultra-baixo de 0.03ms e suporte a HDR True Black 400.',
    price: 3499.00,
    originalPrice: 3999.00,
    category: 'Periféricos',
    stock: 7,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 52,
    featured: true,
    tags: ['OLED', '240Hz', '0.03ms'],
    specs: {
      'Painel': 'OLED 27" QHD (2560 x 1440)',
      'Taxa de Atualização': '240Hz G-Sync & FreeSync',
      'Tempo de Resposta': '0.03ms (GtG)',
      'HDR': 'DisplayHDR True Black 400'
    },
    createdAt: '2026-08-15T16:45:00Z'
  },
  {
    id: 'prod-7',
    name: 'Drone Explorer Pro 4K Gimbal 3 Eixos',
    description: 'Drone dobrável ultraleve de 249g com câmera 4K HDR, gimbal motorizado de 3 eixos, alcance de transmissão de até 10km e retorno automático inteligente com GPS.',
    price: 2799.00,
    originalPrice: 3199.00,
    category: 'Eletrônicos',
    stock: 11,
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 77,
    featured: false,
    tags: ['4K HDR', 'GPS', 'Ultraleve'],
    specs: {
      'Peso': '249g (Isento de registro)',
      'Tempo de Voo': 'Até 34 minutos por bateria',
      'Alcance de Vídeo': '10 km em 1080p',
      'Resolução de Foto': '48 MP RAW'
    },
    createdAt: '2026-08-16T18:10:00Z'
  },
  {
    id: 'prod-8',
    name: 'Lâmpada Inteligente RGB Smart Glow Studio',
    description: 'Luminária de mesa com iluminação ambiental dinâmica, 16 milhões de cores, sincronização musical, controle por aplicativo e compatibilidade com Alexa e Google Home.',
    price: 249.90,
    originalPrice: 319.00,
    category: 'Casa Inteligente',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 94,
    featured: false,
    tags: ['Wi-Fi', 'RGB Flow', 'Smart Home'],
    specs: {
      'Potência': '12W LED',
      'Fluxo Luminoso': '800 lúmens',
      'Conexão': 'Wi-Fi 2.4GHz + Bluetooth',
      'Compatibilidade': 'Alexa, Siri, Google Assistant'
    },
    createdAt: '2026-08-18T13:00:00Z'
  }
];

export const CATEGORIES = [
  'Todos',
  'Áudio & Música',
  'Wearables',
  'Periféricos',
  'Fotografia',
  'Eletrônicos',
  'Casa Inteligente',
  'Moda & Calçados'
];

export const SAMPLE_COUPONS = [
  { code: 'BEMVINDO10', discountPercentage: 10, description: '10% de desconto na primeira compra' },
  { code: 'TECH20', discountPercentage: 20, minSpend: 1000, description: '20% OFF para compras acima de R$ 1.000' },
  { code: 'FRETEGRATIS', discountPercentage: 5, description: '5% OFF extra + Frete Grátis' }
];

export const DEMO_PRESET_IMAGES = [
  { name: 'Smartphone Flagship', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80' },
  { name: 'Headphone Studio', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Smartwatch Esportivo', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
  { name: 'Teclado Gamer', url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80' },
  { name: 'Câmera Profissional', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80' },
  { name: 'Mouse Sem Fio Ergonômico', url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80' },
  { name: 'Caixa de Som Portátil', url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tênis Moderno', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' }
];
