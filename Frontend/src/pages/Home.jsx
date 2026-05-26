import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import Footer from '../components/Footer';
import useProductStore from '../store/useProductStore';

const Home = () => {
  const { products, categories, fetchProducts, isLoading } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      
      <main className="container mx-auto py-12">
        {isLoading && products.length === 0 ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-gold"></div>
          </div>
        ) : (
          categories.map((category) => {
            const categoryProducts = products.filter(p => p.category === category);
            return (
              <CategorySection 
                key={category} 
                title={category} 
                products={categoryProducts} 
              />
            );
          })
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Home;
