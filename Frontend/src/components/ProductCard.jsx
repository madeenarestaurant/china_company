import React from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="flex-shrink-0 w-48 md:w-56 glass-card overflow-hidden group"
    >
      <div className="relative h-48 md:h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 bg-gold text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
            -{product.discount}%
          </div>
        )}
        {product.isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold tracking-widest border border-white px-2 py-0.5">OUT OF STOCK</span>
          </div>
        )}
      </div>
      
      <div className="p-3">
        <div className="text-[8px] text-gold-light/60 uppercase tracking-wider mb-0.5">{product.category}</div>
        <h3 className="text-sm font-semibold text-white mb-1 line-clamp-1">{product.name}</h3>
        
        <div className="flex items-center justify-between">
          <div className="text-base font-bold text-gold">
            ${product.price.toFixed(2)}
          </div>
          {product.seasonOffer && (
            <div className="text-[8px] text-green-400 font-medium">
              {product.seasonOffer}
            </div>
          )}
        </div>
        
        <button className="w-full mt-3 py-1.5 rounded-md border border-gold/20 text-gold text-xs font-medium hover:bg-gold hover:text-black transition-all duration-300">
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
