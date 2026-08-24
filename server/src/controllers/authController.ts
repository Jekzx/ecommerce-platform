import { Request, Response } from 'express';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'A senha deve conter no mínimo 6 caracteres')
});

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const isAdmin = email.includes('admin');
    const user = {
      id: isAdmin ? 'usr-admin-1' : 'usr-cust-1',
      name: isAdmin ? 'Alexandre Silva' : 'Camila Duarte',
      email,
      role: isAdmin ? 'ADMIN' : 'CUSTOMER',
      avatar: isAdmin
        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
        : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
    };

    return res.status(200).json({
      success: true,
      message: 'Login realizado com sucesso',
      token: 'jwt_mock_token_ecommerce_platform',
      user
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    user: {
      id: 'usr-admin-1',
      name: 'Alexandre Silva',
      email: 'admin@nexus.com',
      role: 'ADMIN'
    }
  });
};
