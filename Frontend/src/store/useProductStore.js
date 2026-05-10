import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useProductStore = create(
  persist(
    (set) => ({
      products: [
        {
          id: 1,
          name: 'Remote Control Car',
          category: 'Toys & Kids Products',
          price: 29.99,
          image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=400&auto=format&fit=crop',
          quantity: 10,
          discount: 10,
          seasonOffer: 'Summer Special',
          isOutOfStock: false,
        },
        {
          id: 2,
          name: 'Mechanical Keyboard',
          category: 'Electronics & Gadgets',
          price: 89.99,
          image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=400&auto=format&fit=crop',
          quantity: 5,
          discount: 15,
          seasonOffer: null,
          isOutOfStock: false,
        },
        // More categories will be populated by the user
      ],
      categories: [
        'Toys & Kids Products',
        'Electronics & Gadgets',
        'Hardware',
        'Sanitizer & Personal Care',
        'Home & Kitchen Items',
        'Garments & Textiles',
        'Bags & Accessories',
        'Automobile Accessories',
        'Office & Stationery',
        'Gift & Decorative Items',
        'Miscellaneous'
      ],
      addProduct: (product) => set((state) => ({ 
        products: [...state.products, { ...product, id: Date.now() }] 
      })),
      deleteProduct: (id) => set((state) => ({ 
        products: state.products.filter(p => p.id !== id) 
      })),
    }),
    {
      name: 'product-storage',
    }
  )
);

export default useProductStore;
