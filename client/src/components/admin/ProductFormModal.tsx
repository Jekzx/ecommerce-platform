import React, { useState, useEffect } from 'react';
import { Product } from '../../types';
import { useProductStore } from '../../store/useProductStore';
import { useToastStore } from '../../store/useToastStore';
import { Modal } from '../ui/Modal';
import { CATEGORIES, DEMO_PRESET_IMAGES } from '../../data/initialProducts';
import { Image as ImageIcon, Sparkles, Check, AlertCircle } from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit?: Product | null;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  productToEdit
}) => {
  const { addProduct, updateProduct } = useProductStore();
  const { addToast } = useToastStore();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Áudio & Música');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setPrice(productToEdit.price.toString());
      setOriginalPrice(productToEdit.originalPrice ? productToEdit.originalPrice.toString() : '');
      setStock(productToEdit.stock.toString());
      setImage(productToEdit.image);
      setDescription(productToEdit.description);
      setFeatured(!!productToEdit.featured);
    } else {
      setName('');
      setCategory('Áudio & Música');
      setPrice('');
      setOriginalPrice('');
      setStock('10');
      setImage(DEMO_PRESET_IMAGES[0].url);
      setDescription('');
      setFeatured(false);
    }
    setErrors({});
  }, [productToEdit, isOpen]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Nome do produto é obrigatório.';
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      errs.price = 'Informe um preço válido maior que zero.';
    }
    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) {
      errs.stock = 'Informe a quantidade em estoque (mínimo 0).';
    }
    if (!image.trim()) {
      errs.image = 'A URL da imagem é obrigatória.';
    }
    if (!description.trim()) {
      errs.description = 'A descrição do produto é obrigatória.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const numPrice = parseFloat(price);
    const numOriginalPrice = originalPrice ? parseFloat(originalPrice) : undefined;
    const numStock = parseInt(stock, 10);

    if (productToEdit) {
      updateProduct(productToEdit.id, {
        name,
        category,
        price: numPrice,
        originalPrice: numOriginalPrice,
        stock: numStock,
        image,
        description,
        featured
      });

      addToast({
        type: 'success',
        title: 'Produto Atualizado!',
        message: `${name} foi alterado com sucesso.`
      });
    } else {
      addProduct({
        name,
        category,
        price: numPrice,
        originalPrice: numOriginalPrice,
        stock: numStock,
        image,
        description,
        featured,
        rating: 5.0,
        reviewCount: 1,
        gallery: [image]
      });

      addToast({
        type: 'success',
        title: 'Produto Cadastrado!',
        message: `${name} foi adicionado ao catálogo com sucesso.`
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="2xl"
      title={productToEdit ? 'Editar Produto' : 'Cadastrar Novo Produto'}
      subtitle={
        productToEdit
          ? `Atualizando dados de ID: #${productToEdit.id}`
          : 'Preencha as informações para disponibilizar o item na vitrine'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Nome do Produto *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Teclado Mecânico RGB Wireless"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
          {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
        </div>

        {/* Category & Featured */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Categoria *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              {CATEGORIES.filter((c) => c !== 'Todos').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center pt-6">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded bg-slate-950 border-slate-700 text-brand-600 focus:ring-brand-500 w-4 h-4 cursor-pointer"
              />
              <span className="text-xs font-semibold text-slate-200">
                Destacar produto na página principal
              </span>
            </label>
          </div>
        </div>

        {/* Prices & Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Preço de Venda (R$) *
            </label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0,00"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
            {errors.price && <p className="text-[11px] text-rose-400 mt-1">{errors.price}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Preço Original / De (R$)
            </label>
            <input
              type="number"
              step="0.01"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="Opcional"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Estoque (unidades) *
            </label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="10"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
            {errors.stock && <p className="text-[11px] text-rose-400 mt-1">{errors.stock}</p>}
          </div>
        </div>

        {/* Image URL & Presets */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            URL da Foto Principal *
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>
          {errors.image && <p className="text-[11px] text-rose-400 mt-1">{errors.image}</p>}

          {/* Demo Presets quick picker */}
          <div className="mt-2">
            <p className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-brand-400" />
              <span>Ou selecione uma foto pronta de demonstração:</span>
            </p>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {DEMO_PRESET_IMAGES.map((preset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setImage(preset.url)}
                  className={`text-[10px] whitespace-nowrap px-2.5 py-1 rounded-lg border transition-colors shrink-0 ${
                    image === preset.url
                      ? 'bg-brand-500/20 text-brand-300 border-brand-500/50 font-bold'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Live Preview */}
          {image && (
            <div className="mt-3 flex items-center gap-3 p-2 bg-slate-950 rounded-xl border border-slate-800">
              <img
                src={image}
                alt="Preview"
                className="w-12 h-12 rounded-lg object-cover bg-slate-900 border border-slate-800"
                onError={(e) => {
                  (e.target as any).src = 'https://via.placeholder.com/150';
                }}
              />
              <div className="text-[11px] text-slate-400">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Preview da imagem carregada com sucesso
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Descrição do Produto *
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detalhes, especificações e diferenciais do produto..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
          {errors.description && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.description}</p>
          )}
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-brand transition-all"
          >
            {productToEdit ? 'Salvar Alterações' : 'Cadastrar Produto'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
