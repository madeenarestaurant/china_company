import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LayoutDashboard } from 'lucide-react';
import AdminForm from '../components/Admin/AdminForm';
import ProductList from '../components/Admin/ProductList';

const AdminPanel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black pt-10 pb-20 px-4 md:px-8">
      <div className="container mx-auto">
        <header className="flex items-center justify-between mb-12">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold uppercase tracking-widest text-sm">Back to Store</span>
          </button>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gold/10 rounded-xl border border-gold/20">
              <LayoutDashboard className="w-6 h-6 text-gold" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter">Admin Dashboard</h1>
          </div>
          
          <div className="hidden md:block w-32" /> {/* Spacer */}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 xl:col-span-4 h-[600px] lg:sticky lg:top-10">
            <ProductList />
          </div>
          
          <div className="lg:col-span-7 xl:col-span-8">
            <AdminForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
