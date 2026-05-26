import React, { useState, useRef, useEffect } from 'react';
import useProductStore from '../../store/useProductStore';
import { PackagePlus, Upload, Edit, X, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminForm = () => {
  const { categories, addProduct, updateProduct, editingProduct, clearEditingProduct, isLoading } = useProductStore();
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    category: categories[0] || 'Toys & Kids Products',
    price: '',
    image: '', // Holds base64 preview or S3 URL
    imageFile: null, // Holds raw File object for uploads
    seasonOffer: '',
    discount: '',
    isOutOfStock: false,
    quantity: '',
  });

  // Sync state with editingProduct
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || '',
        category: editingProduct.category || categories[0],
        price: editingProduct.price !== undefined ? editingProduct.price.toString() : '',
        image: editingProduct.image || '',
        imageFile: null,
        seasonOffer: editingProduct.seasonOffer || '',
        discount: editingProduct.discount !== undefined ? editingProduct.discount.toString() : '',
        isOutOfStock: editingProduct.isOutOfStock || false,
        quantity: editingProduct.quantity !== undefined ? editingProduct.quantity.toString() : '',
      });
    } else {
      setFormData({
        name: '',
        category: categories[0] || 'Toys & Kids Products',
        price: '',
        image: '',
        imageFile: null,
        seasonOffer: '',
        discount: '',
        isOutOfStock: false,
        quantity: '',
      });
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }, [editingProduct, categories]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ 
          ...formData, 
          image: reader.result, 
          imageFile: file 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editingProduct && !formData.imageFile) {
      alert('Please upload an image file');
      return;
    }

    // Use FormData for multipart/form-data upload to backend API
    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('category', formData.category);
    submitData.append('price', formData.price);
    submitData.append('discount', formData.discount || 0);
    submitData.append('quantity', formData.quantity || 0);
    submitData.append('seasonOffer', formData.seasonOffer || '');
    submitData.append('isOutOfStock', formData.isOutOfStock);

    if (formData.imageFile) {
      submitData.append('image', formData.imageFile);
    }

    let response;
    if (editingProduct) {
      response = await updateProduct(editingProduct._id, submitData);
    } else {
      response = await addProduct(submitData);
    }

    if (response && response.success) {
      alert(response.message);
      if (!editingProduct) {
        // Reset form for next entry
        setFormData({
          name: '',
          category: categories[0] || 'Toys & Kids Products',
          price: '',
          image: '',
          imageFile: null,
          seasonOffer: '',
          discount: '',
          isOutOfStock: false,
          quantity: '',
        });
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } else {
      alert(response?.message || 'Action failed. Please try again.');
    }
  };

  const isEditing = !!editingProduct;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-slate-900 to-gray-800 p-4 md:p-5 rounded-xl border border-gold/20 shadow-2xl hover:border-gold/40 transition-all duration-500 max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-gold/10 rounded-lg">
            {isEditing ? (
              <Edit className="w-4 h-4 text-gold animate-pulse" />
            ) : (
              <PackagePlus className="w-4 h-4 text-gold" />
            )}
          </div>
          <h2 className="text-base font-bold text-white tracking-wide uppercase">
            {isEditing ? `Update Product: ${editingProduct.name}` : 'Add New Product'}
          </h2>
        </div>
        {isEditing && (
          <button 
            type="button" 
            onClick={clearEditingProduct}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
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
          <label className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold">
            Product Image {isEditing && <span className="text-[8px] text-gray-500 font-normal">(Optional - upload to change)</span>}
          </label>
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

        <div className="flex gap-2 mt-2">
          {isEditing && (
            <button
              type="button"
              onClick={clearEditingProduct}
              disabled={isLoading}
              className="flex-1 bg-white/10 text-white text-xs font-bold py-2.5 rounded-lg hover:bg-white/20 transition-all duration-300 active:scale-95 disabled:opacity-50"
            >
              CANCEL EDIT
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="flex-[2] bg-gold text-black text-xs font-bold py-2.5 rounded-lg hover:bg-gold-light hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300 transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
            {isEditing ? 'UPDATE PRODUCT' : 'CREATE PRODUCT'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AdminForm;
