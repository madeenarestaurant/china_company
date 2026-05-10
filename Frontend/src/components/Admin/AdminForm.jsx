import React, { useState, useRef } from 'react';
import useProductStore from '../../store/useProductStore';
import { PackagePlus, Upload, X } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminForm = () => {
  const { categories, addProduct } = useProductStore();
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    category: categories[0],
    price: '',
    image: '',
    seasonOffer: '',
    discount: '',
    isOutOfStock: false,
    quantity: '',
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.image) {
      alert('Please upload an image');
      return;
    }
    addProduct({
      ...formData,
      price: parseFloat(formData.price),
      discount: parseInt(formData.discount) || 0,
      quantity: parseInt(formData.quantity) || 0,
    });
    setFormData({
      name: '',
      category: categories[0],
      price: '',
      image: '',
      seasonOffer: '',
      discount: '',
      isOutOfStock: false,
      quantity: '',
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-slate-900 to-gray-800 p-4 md:p-5 rounded-xl border border-gold/20 shadow-2xl hover:border-gold/40 transition-all duration-500 max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-gold/10 rounded-lg">
          <PackagePlus className="w-4 h-4 text-gold" />
        </div>
        <h2 className="text-base font-bold text-white tracking-wide uppercase">Add New Product</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Product Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-black/40 border border-gold/10 rounded-md px-3 py-1.5 text-xs text-white focus:border-gold/50 focus:outline-none transition-colors"
            placeholder="Enter name..."
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-black/40 border border-gold/10 rounded-md px-2 py-1.5 text-xs text-white focus:border-gold/50 focus:outline-none appearance-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900">{cat}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Price ($)</label>
            <input
              type="number"
              step="0.01"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full bg-black/40 border border-gold/10 rounded-md px-3 py-1.5 text-xs text-white focus:border-gold/50 focus:outline-none transition-colors"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Product Image</label>
          <div className="relative group">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              className="hidden"
              id="image-upload"
            />
            <label 
              htmlFor="image-upload"
              className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gold/10 rounded-md bg-black/20 hover:bg-black/40 hover:border-gold/30 transition-all cursor-pointer group"
            >
              {formData.image ? (
                <div className="relative w-full h-full p-1">
                  <img src={formData.image} alt="Preview" className="w-full h-full object-contain rounded" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded">
                    <Upload className="w-5 h-5 text-gold" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <Upload className="w-5 h-5 text-gold/50 group-hover:text-gold transition-colors" />
                  <span className="text-[10px] text-gray-500">Upload Image</span>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Discount (%)</label>
            <input
              type="number"
              value={formData.discount}
              onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
              className="w-full bg-black/40 border border-gold/10 rounded-md px-3 py-1.5 text-xs text-white focus:border-gold/50 focus:outline-none transition-colors"
              placeholder="0"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Quantity</label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="w-full bg-black/40 border border-gold/10 rounded-md px-3 py-1.5 text-xs text-white focus:border-gold/50 focus:outline-none transition-colors"
              placeholder="0"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">Season Offer</label>
          <input
            type="text"
            value={formData.seasonOffer}
            onChange={(e) => setFormData({ ...formData, seasonOffer: e.target.value })}
            className="w-full bg-black/40 border border-gold/10 rounded-md px-3 py-1.5 text-xs text-white focus:border-gold/50 focus:outline-none transition-colors"
            placeholder="e.g. Summer Sale"
          />
        </div>

        <div className="flex items-center gap-2 py-1">
          <input
            type="checkbox"
            id="outOfStock"
            checked={formData.isOutOfStock}
            onChange={(e) => setFormData({ ...formData, isOutOfStock: e.target.checked })}
            className="w-3.5 h-3.5 rounded border-gold/20 bg-black/50 text-gold focus:ring-gold"
          />
          <label htmlFor="outOfStock" className="text-[10px] text-gray-500 font-medium cursor-pointer">Mark as Out of Stock</label>
        </div>

        <button
          type="submit"
          className="w-full bg-gold text-black text-xs font-bold py-2.5 rounded-lg hover:bg-gold-light hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300 transform active:scale-95 mt-2"
        >
          CREATE PRODUCT
        </button>
      </form>
    </motion.div>
  );
};

export default AdminForm;
