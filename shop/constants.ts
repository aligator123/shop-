
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Smartwatch Horizon V2',
    description: 'Monitoramento de saúde premium com tela AMOLED e bateria de 10 dias.',
    price: 899.90,
    category: 'Eletrônicos',
    image: 'https://picsum.photos/seed/watch1/600/600',
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Fones NoiseCancelling Pro',
    description: 'Som imersivo com cancelamento de ruído ativo e 40h de autonomia.',
    price: 1249.00,
    category: 'Áudio',
    image: 'https://picsum.photos/seed/audio1/600/600',
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Teclado Mecânico Aurora',
    description: 'Switches táteis silenciosos e iluminação RGB customizável.',
    price: 550.00,
    category: 'Informática',
    image: 'https://picsum.photos/seed/kb1/600/600',
    rating: 4.7,
    reviews: 56
  },
  {
    id: '4',
    name: 'Câmera Mirrorless Lumina',
    description: 'Qualidade profissional 4K em um corpo compacto e elegante.',
    price: 4200.00,
    category: 'Fotografia',
    image: 'https://picsum.photos/seed/cam1/600/600',
    rating: 5.0,
    reviews: 32
  },
  {
    id: '5',
    name: 'Mochila Tech Explorer',
    description: 'Compartimento para notebook 16", impermeável e design ergonômico.',
    price: 299.90,
    category: 'Acessórios',
    image: 'https://picsum.photos/seed/bag1/600/600',
    rating: 4.5,
    reviews: 210
  },
  {
    id: '6',
    name: 'Carregador Solar Portátil',
    description: 'Energia limpa para seus dispositivos onde quer que você esteja.',
    price: 189.00,
    category: 'Energia',
    image: 'https://picsum.photos/seed/solar1/600/600',
    rating: 4.6,
    reviews: 45
  },
  {
    id: '7',
    name: 'Mouse Wireless UltraLight',
    description: 'Apenas 54g com sensor de alta precisão de 25k DPI.',
    price: 420.00,
    category: 'Informática',
    image: 'https://picsum.photos/seed/mouse1/600/600',
    rating: 4.8,
    reviews: 78
  },
  {
    id: '8',
    name: 'Monitor Curvo 34" UltraWide',
    description: '144Hz, HDR10 e cores vibrantes para trabalho e jogos.',
    price: 3100.00,
    category: 'Eletrônicos',
    image: 'https://picsum.photos/seed/monitor1/600/600',
    rating: 4.9,
    reviews: 15
  }
];

export const CATEGORIES = ['Todos', 'Eletrônicos', 'Áudio', 'Informática', 'Fotografia', 'Acessórios', 'Energia'];
