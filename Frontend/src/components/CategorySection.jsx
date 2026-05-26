import React from 'react';
import ProductCard from './ProductCard';

const CategorySection = ({ title, products }) => {
  if (products.length === 0) return null;

  return (
    <div className="py-8 md:py-10">
      <div className="px-4 md:px-8 mb-4 flex items-end justify-between border-l-2 border-gold ml-4">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white uppercase tracking-wider">{title}</h2>
          <div className="text-gold-light/40 text-[10px] mt-0.5 tracking-widest uppercase">Premium Collection</div>
        </div>
        <div className="hidden md:block h-[1px] flex-grow mx-8 bg-gradient-to-r from-gold/30 to-transparent" />
      </div>

      <div className="relative">
        <div className="flex gap-6 overflow-x-auto px-4 md:px-8 pb-8 no-scrollbar scroll-smooth">
          {products.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
