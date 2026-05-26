import React, { useEffect } from 'react';
import useProductStore from '../../store/useProductStore';
import { Trash2, Box, Edit2 } from 'lucide-react';

const ProductList = () => {
  const { products, deleteProduct, fetchProducts, setEditingProduct, editingProduct, isLoading } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
    }
  };

  return (
    <div className="bg-black/40 backdrop-blur-md rounded-xl border border-white/5 p-4 h-full overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Box className="w-4 h-4 text-gold" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase">All Products</h2>
        </div>
        <span className="bg-gold/10 text-gold text-[10px] font-bold px-2 py-0.5 rounded-full border border-gold/10">
          {products.length} Items
        </span>
      </div>

      <div className="flex-grow overflow-y-auto pr-2 no-scrollbar space-y-3">
        {isLoading && products.length === 0 ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gold"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-gray-600">
            <Box className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-sm">No products added yet</p>
          </div>
        ) : (
          products.map((product) => {
            const isEditing = editingProduct && editingProduct._id === product._id;
            return (
              <div 
                key={product._id} 
                onClick={() => setEditingProduct(product)}
                className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer hover:bg-white/10 hover:border-gold/30 transition-all duration-300 group ${
                  isEditing 
                    ? 'bg-gold/5 border-gold/60 shadow-[0_0_15px_rgba(212,175,55,0.15)]' 
                    : 'bg-white/5 border-white/5'
                }`}
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-14 h-14 object-cover rounded-lg border border-white/10" 
                />
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-white text-xs font-bold truncate">{product.name}</h4>
                    {isEditing && (
                      <span className="bg-gold/20 text-gold text-[8px] px-1 rounded font-bold uppercase tracking-wider">Editing</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] text-gold font-bold">
                      ${(product.discount > 0 
                        ? (product.discountedPrice || (product.price * (1 - product.discount / 100))) 
                        : product.price
                      ).toFixed(2)}
                    </span>
                    <span className="text-[9px] text-gray-500">•</span>
                    <span className="text-[9px] text-gray-500 truncate">{product.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={(e) => handleDelete(e, product._id)}
                    className="p-2 text-gray-600 hover:text-red-500 transition-colors md:opacity-0 group-hover:opacity-100"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProductList;
