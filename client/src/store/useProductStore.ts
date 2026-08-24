import { create } from 'zustand';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  selectedCategory: string;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
  
  // Actions
  setSelectedCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setPriceRange: (min: number, max: number) => void;
  setMinRating: (rating: number) => void;
  setInStockOnly: (inStock: boolean) => void;
  setSortBy: (sort: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'newest') => void;
  resetFilters: () => void;
  
  // CRUD
  addProduct: (productData: Omit<Product, 'id' | 'createdAt'>) => Product;
  updateProduct: (id: string, productData: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetToDefaultCatalog: () => void;
  getFilteredProducts: () => Product[];
}

export const useProductStore = create<ProductState>((set, get) => {
  const getInitialProducts = (): Product[] => {
    try {
      const saved = localStorage.getItem('nexus_products');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved products:', e);
    }
    return INITIAL_PRODUCTS;
  };

  const saveProducts = (products: Product[]) => {
    try {
      localStorage.setItem('nexus_products', JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  };

  return {
    products: getInitialProducts(),
    isLoading: false,
    selectedCategory: 'Todos',
    searchQuery: '',
    minPrice: 0,
    maxPrice: 10000,
    minRating: 0,
    inStockOnly: false,
    sortBy: 'featured',

    setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setPriceRange: (minPrice, maxPrice) => set({ minPrice, maxPrice }),
    setMinRating: (minRating) => set({ minRating }),
    setInStockOnly: (inStockOnly) => set({ inStockOnly }),
    setSortBy: (sortBy) => set({ sortBy }),

    resetFilters: () => set({
      selectedCategory: 'Todos',
      searchQuery: '',
      minPrice: 0,
      maxPrice: 10000,
      minRating: 0,
      inStockOnly: false,
      sortBy: 'featured'
    }),

    addProduct: (productData) => {
      const newProduct: Product = {
        ...productData,
        id: `prod-${Date.now()}`,
        createdAt: new Date().toISOString(),
        rating: productData.rating || 5.0,
        reviewCount: productData.reviewCount || 0
      };

      const updatedProducts = [newProduct, ...get().products];
      saveProducts(updatedProducts);
      set({ products: updatedProducts });
      return newProduct;
    },

    updateProduct: (id, productData) => {
      const updatedProducts = get().products.map((p) =>
        p.id === id ? { ...p, ...productData } : p
      );
      saveProducts(updatedProducts);
      set({ products: updatedProducts });
    },

    deleteProduct: (id) => {
      const updatedProducts = get().products.filter((p) => p.id !== id);
      saveProducts(updatedProducts);
      set({ products: updatedProducts });
    },

    resetToDefaultCatalog: () => {
      saveProducts(INITIAL_PRODUCTS);
      set({ products: INITIAL_PRODUCTS });
    },

    getFilteredProducts: () => {
      const {
        products,
        selectedCategory,
        searchQuery,
        minPrice,
        maxPrice,
        minRating,
        inStockOnly,
        sortBy
      } = get();

      let filtered = [...products];

      // Category filter
      if (selectedCategory && selectedCategory !== 'Todos') {
        filtered = filtered.filter(
          (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );
      }

      // Search Query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            (p.tags && p.tags.some((tag) => tag.toLowerCase().includes(query)))
        );
      }

      // Price filter
      filtered = filtered.filter((p) => p.price >= minPrice && p.price <= maxPrice);

      // Rating filter
      if (minRating > 0) {
        filtered = filtered.filter((p) => p.rating >= minRating);
      }

      // Stock filter
      if (inStockOnly) {
        filtered = filtered.filter((p) => p.stock > 0);
      }

      // Sorting
      filtered.sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        // Default: 'featured'
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });

      return filtered;
    }
  };
});
