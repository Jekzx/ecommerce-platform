import { Request, Response } from 'express';
import { z } from 'zod';

const orderSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(8),
  customerCpf: z.string().min(11),
  zipCode: z.string().min(8),
  street: z.string().min(2),
  number: z.string().min(1),
  complement: z.string().optional(),
  neighborhood: z.string().min(2),
  city: z.string().min(2),
  state: z.string().min(2),
  subtotal: z.number().positive(),
  discount: z.number().nonnegative().default(0),
  shipping: z.number().nonnegative().default(0),
  total: z.number().positive(),
  paymentMethod: z.enum(['PIX', 'CREDIT_CARD', 'BOLETO']),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive(),
      unitPrice: z.number().positive()
    })
  ).min(1, 'O pedido deve conter ao menos 1 item')
});

export const getOrders = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    return res.status(200).json({
      success: true,
      message: 'Lista de pedidos retornada com sucesso',
      filter: { status }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    return res.status(200).json({
      success: true,
      data: { id, status: 'PAID' }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const validatedData = orderSchema.parse(req.body);
    const orderNumber = `NX-${Math.floor(10000 + Math.random() * 90000)}`;

    return res.status(201).json({
      success: true,
      message: 'Pedido gerado com sucesso',
      data: {
        id: `ord-${Date.now()}`,
        orderNumber,
        ...validatedData,
        status: validatedData.paymentMethod === 'PIX' ? 'PENDING' : 'PAID',
        createdAt: new Date()
      }
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Status de pedido inválido' });
    }

    return res.status(200).json({
      success: true,
      message: `Status do pedido #${id} alterado para ${status}`,
      data: { id, status, updatedAt: new Date() }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
