import { create } from 'zustand';
import api from '../api';

const useProductStore = create((set, get) => ({
  products: [],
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
  isLoading: false,
  error: null,
  editingProduct: null,

  // Set product for editing
  setEditingProduct: (product) => set({ editingProduct: product }),

  // Clear product from editing
  clearEditingProduct: () => set({ editingProduct: null }),

  // Fetch all products from API
  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/products');
      if (response.data && response.data.success) {
        set({ products: response.data.products, isLoading: false });
      } else {
        set({ error: 'Failed to fetch products', isLoading: false });
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      set({ 
        error: err.response?.data?.message || 'Error connecting to server', 
        isLoading: false 
      });
    }
  },

  // Add new product via API (multipart/form-data)
  addProduct: async (formData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.data && response.data.success) {
        // Refetch products to get latest DB changes & generated fields
        await get().fetchProducts();
        return { success: true, message: response.data.message };
      }
      return { success: false, message: 'Creation failed' };
    } catch (err) {
      console.error('Error creating product:', err);
      const errMsg = err.response?.data?.message || 'Error creating product';
      set({ error: errMsg, isLoading: false });
      return { success: false, message: errMsg };
    }
  },

  // Update existing product via API (multipart/form-data)
  updateProduct: async (id, formData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.put(`/products/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.data && response.data.success) {
        set({ editingProduct: null });
        await get().fetchProducts();
        return { success: true, message: response.data.message };
      }
      return { success: false, message: 'Update failed' };
    } catch (err) {
      console.error('Error updating product:', err);
      const errMsg = err.response?.data?.message || 'Error updating product';
      set({ error: errMsg, isLoading: false });
      return { success: false, message: errMsg };
    }
  },

  // Delete product via API
  deleteProduct: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.delete(`/products/${id}`);
      if (response.data && response.data.success) {
        // Optimistically remove from store list
        set((state) => ({
          products: state.products.filter((p) => p._id !== id),
          isLoading: false
        }));
        
        // If we are currently editing the deleted product, clear the editing mode
        const currentEdit = get().editingProduct;
        if (currentEdit && currentEdit._id === id) {
          set({ editingProduct: null });
        }
        return { success: true };
      }
      set({ isLoading: false });
      return { success: false };
    } catch (err) {
      console.error('Error deleting product:', err);
      const errMsg = err.response?.data?.message || 'Error deleting product';
      set({ error: errMsg, isLoading: false });
      return { success: false, message: errMsg };
    }
  },
}));

export default useProductStore;
