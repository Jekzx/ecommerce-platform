import { create } from 'zustand';
import { Order, OrderStatus } from '../types';

interface OrderState {
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'trackingCode'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
}

const INITIAL_MOCK_ORDERS: Order[] = [
  {
    id: 'NX-89241',
    createdAt: '2026-08-23T16:20:00Z',
    customer: {
      fullName: 'Mariana Costa Ribeiro',
      email: 'mariana.costa@email.com',
      phone: '(11) 98765-4321',
      cpf: '321.654.987-00',
      zipCode: '01310-100',
      street: 'Av. Paulista',
      number: '1578',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP'
    },
    items: [
      {
        product: {
          id: 'prod-1',
          name: 'Headphone Pro Wireless ANC Neo',
          description: '',
          price: 1299.90,
          category: 'Áudio & Música',
          stock: 18,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
          rating: 4.9,
          reviewCount: 142,
          createdAt: ''
        },
        quantity: 1
      },
      {
        product: {
          id: 'prod-3',
          name: 'Teclado Mecânico Lumina RGB Gasket',
          description: '',
          price: 649.90,
          category: 'Periféricos',
          stock: 24,
          image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
          rating: 4.9,
          reviewCount: 215,
          createdAt: ''
        },
        quantity: 1
      }
    ],
    subtotal: 1949.80,
    discount: 194.98,
    shipping: 0,
    total: 1754.82,
    appliedCoupon: 'BEMVINDO10',
    paymentMethod: 'PIX',
    status: 'PAID',
    trackingCode: 'BR-9847291NX'
  },
  {
    id: 'NX-89240',
    createdAt: '2026-08-23T11:45:00Z',
    customer: {
      fullName: 'Rodrigo Alcantara',
      email: 'rodrigo.alc@gmail.com',
      phone: '(21) 99123-8877',
      cpf: '456.789.123-11',
      zipCode: '22041-001',
      street: 'Rua Barata Ribeiro',
      number: '420',
      complement: 'Apto 602',
      neighborhood: 'Copacabana',
      city: 'Rio de Janeiro',
      state: 'RJ'
    },
    items: [
      {
        product: {
          id: 'prod-2',
          name: 'Smartwatch Apex Ultra Titanium',
          description: '',
          price: 1899.00,
          category: 'Wearables',
          stock: 9,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
          rating: 4.8,
          reviewCount: 98,
          createdAt: ''
        },
        quantity: 1
      }
    ],
    subtotal: 1899.00,
    discount: 0,
    shipping: 0,
    total: 1899.00,
    paymentMethod: 'CREDIT_CARD',
    status: 'SHIPPED',
    trackingCode: 'BR-6638291NX'
  },
  {
    id: 'NX-89239',
    createdAt: '2026-08-22T20:15:00Z',
    customer: {
      fullName: 'Beatriz Vasconcelos',
      email: 'bia.vasco@empresa.com.br',
      phone: '(31) 98844-3322',
      cpf: '789.123.456-22',
      zipCode: '30140-061',
      street: 'Rua dos Inconfidentes',
      number: '800',
      neighborhood: 'Savassi',
      city: 'Belo Horizonte',
      state: 'MG'
    },
    items: [
      {
        product: {
          id: 'prod-8',
          name: 'Lâmpada Inteligente RGB Smart Glow Studio',
          description: '',
          price: 249.90,
          category: 'Casa Inteligente',
          stock: 35,
          image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
          rating: 4.6,
          reviewCount: 94,
          createdAt: ''
        },
        quantity: 2
      }
    ],
    subtotal: 499.80,
    discount: 25.00,
    shipping: 0,
    total: 474.80,
    appliedCoupon: 'FRETEGRATIS',
    paymentMethod: 'PIX',
    status: 'DELIVERED',
    trackingCode: 'BR-1192837NX'
  },
  {
    id: 'NX-89238',
    createdAt: '2026-08-22T14:10:00Z',
    customer: {
      fullName: 'Lucas Fernandes Silva',
      email: 'lucas.fernandes@outlook.com',
      phone: '(41) 97755-1100',
      cpf: '159.357.486-33',
      zipCode: '80020-310',
      street: 'Rua XV de Novembro',
      number: '1200',
      neighborhood: 'Centro',
      city: 'Curitiba',
      state: 'PR'
    },
    items: [
      {
        product: {
          id: 'prod-6',
          name: 'Monitor Gamer Horizon OLED 27" 240Hz',
          description: '',
          price: 3499.00,
          category: 'Periféricos',
          stock: 7,
          image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
          rating: 4.9,
          reviewCount: 52,
          createdAt: ''
        },
        quantity: 1
      }
    ],
    subtotal: 3499.00,
    discount: 0,
    shipping: 0,
    total: 3499.00,
    paymentMethod: 'PIX',
    status: 'PENDING'
  }
];

export const useOrderStore = create<OrderState>((set, get) => {
  const getInitialOrders = (): Order[] => {
    try {
      const saved = localStorage.getItem('nexus_orders');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse orders:', e);
    }
    return INITIAL_MOCK_ORDERS;
  };

  const saveOrders = (orders: Order[]) => {
    try {
      localStorage.setItem('nexus_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders:', e);
    }
  };

  return {
    orders: getInitialOrders(),

    createOrder: (orderData) => {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const newOrder: Order = {
        ...orderData,
        id: `NX-${randomNum}`,
        createdAt: new Date().toISOString(),
        trackingCode: `BR-${Math.floor(1000000 + Math.random() * 9000000)}NX`
      };

      const updatedOrders = [newOrder, ...get().orders];
      saveOrders(updatedOrders);
      set({ orders: updatedOrders });
      return newOrder;
    },

    updateOrderStatus: (orderId, status) => {
      const updatedOrders = get().orders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      );
      saveOrders(updatedOrders);
      set({ orders: updatedOrders });
    },

    deleteOrder: (orderId) => {
      const updatedOrders = get().orders.filter((order) => order.id !== orderId);
      saveOrders(updatedOrders);
      set({ orders: updatedOrders });
    },

    getOrderById: (orderId) => {
      return get().orders.find((order) => order.id === orderId);
    }
  };
});
