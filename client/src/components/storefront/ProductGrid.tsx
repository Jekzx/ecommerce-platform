import React from 'react';
import { Product } from '../../types';
import { useProductStore } from '../../store/useProductStore';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from '../ui/Skeleton';
import { CATEGORIES } from '../../data/initialProducts';
import { formatCurrency } from '../../utils/formatters';
import { SlidersHorizontal, ArrowUpDown, Check, RefreshCw, Layers } from 'lucide-react';

interface ProductGridProps {
  onQuickView: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ onQuickView }) => {
  const {
    selectedCategory,
    setSelectedCategory,
    minPrice,
    maxPrice,
    setPriceRange,
    inStockOnly,
    setInStockOnly,
    sortBy,
    setSortBy,
    resetFilters,
    getFilteredProducts,
    isLoading
  } = useProductStore();

  const filteredProducts = getFilteredProducts();

  return (
    <section id="catalog-section" className="py-4">
      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 shrink-0 ${
                isSelected
                  ? 'bg-brand-600 text-white shadow-glow-brand'
                  : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Filter and Sorting Toolbar */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-5 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Left: Quick Filters */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-400 font-medium">
            <SlidersHorizontal className="w-4 h-4 text-brand-400" />
            <span>Filtros:</span>
          </div>

          {/* In Stock Toggle */}
          <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white select-none">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-brand-600 focus:ring-brand-500 w-4 h-4 cursor-pointer"
            />
            <span>Apenas em estoque</span>
          </label>

          {/* Price Range Slider */}
          <div className="flex items-center gap-2 text-slate-300">
            <span>Até {formatCurrency(maxPrice)}</span>
            <input
              type="range"
              min="200"
              max="6000"
              step="100"
              value={maxPrice}
              onChange={(e) => setPriceRange(minPrice, Number(e.target.value))}
              className="w-24 sm:w-32 accent-brand-500 cursor-pointer"
            />
          </div>

          {/* Reset Filters */}
          {(selectedCategory !== 'Todos' || inStockOnly || maxPrice < 6000) && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-slate-400 hover:text-brand-400 transition-colors ml-auto md:ml-0"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Limpar</span>
            </button>
          )}
        </div>

        {/* Right: Sort and Count */}
        <div className="flex items-center justify-between md:justify-end gap-3 text-xs">
          <span className="text-slate-400">
            <strong className="text-white font-bold">{filteredProducts.length}</strong> produtos encontrados
          </span>

          <div className="flex items-center gap-1.5 bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer text-xs"
            >
              <option value="featured" className="bg-slate-900">Mais Relevantes</option>
              <option value="price_asc" className="bg-slate-900">Menor Preço</option>
              <option value="price_desc" className="bg-slate-900">Maior Preço</option>
              <option value="rating" className="bg-slate-900">Melhores Avaliados</option>
              <option value="newest" className="bg-slate-900">Lançamentos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 px-4 bg-slate-900/40 border border-slate-800 rounded-3xl">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-500">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Nenhum produto encontrado</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
            Não encontramos itens correspondentes aos seus critérios de busca e filtros atuais.
          </p>
          <button
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-glow-brand transition-all"
          >
            Limpar todos os filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
};
