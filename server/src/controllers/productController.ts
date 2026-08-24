import { Request, Response } from 'express';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(2, 'Nome do produto é obrigatório'),
  description: z.string().min(5, 'Descrição deve conter no mínimo 5 caracteres'),
  price: z.number().positive('Preço deve ser positivo'),
  originalPrice: z.number().positive().optional(),
  category: z.string().min(1, 'Categoria é obrigatória'),
  stock: z.number().int().nonnegative('Estoque não pode ser negativo'),
  image: z.string().url('URL da imagem inválida'),
  gallery: z.array(z.string().url()).optional(),
  featured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  specs: z.record(z.string()).optional()
});

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { category, search, minPrice, maxPrice, sortBy } = req.query;
    // In production: const products = await prisma.product.findMany(...)
    return res.status(200).json({
      success: true,
      message: 'Lista de produtos retornada com sucesso',
      query: { category, search, minPrice, maxPrice, sortBy }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    return res.status(200).json({
      success: true,
      data: { id, name: 'Produto Exemplo' }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const validatedData = productSchema.parse(req.body);
    return res.status(201).json({
      success: true,
      message: 'Produto cadastrado com sucesso',
      data: { id: `prod-${Date.now()}`, ...validatedData, createdAt: new Date() }
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validatedData = productSchema.partial().parse(req.body);
    return res.status(200).json({
      success: true,
      message: 'Produto atualizado com sucesso',
      data: { id, ...validatedData, updatedAt: new Date() }
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    return res.status(200).json({
      success: true,
      message: `Produto #${id} removido com sucesso`
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
