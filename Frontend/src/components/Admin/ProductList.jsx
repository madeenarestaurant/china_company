import React from 'react';
import useProductStore from '../../store/useProductStore';
import { Trash2, Box } from 'lucide-react';

const ProductList = () => {
  const { products, deleteProduct } = useProductStore();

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
        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-600">
            <Box className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-sm">No products added yet</p>
          </div>
        ) : (
          products.map((product) => (
            <div 
              key={product.id} 
              className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-14 h-14 object-cover rounded-lg border border-white/10" 
              />
              <div className="flex-grow min-w-0">
                <h4 className="text-white text-xs font-bold truncate">{product.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-gold font-bold">${product.price.toFixed(2)}</span>
                  <span className="text-[9px] text-gray-500">•</span>
                  <span className="text-[9px] text-gray-500 truncate">{product.category}</span>
                </div>
              </div>
              <button 
                onClick={() => deleteProduct(product.id)}
                className="p-2 text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;
