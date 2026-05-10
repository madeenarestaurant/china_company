import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import Footer from '../components/Footer';
import useProductStore from '../store/useProductStore';

const Home = () => {
  const { products, categories } = useProductStore();

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      
      <main className="container mx-auto py-12">
        {categories.map((category) => {
          const categoryProducts = products.filter(p => p.category === category);
          return (
            <CategorySection 
              key={category} 
              title={category} 
              products={categoryProducts} 
            />
          );
        })}
      </main>

      <Footer />
    </div>
  );
};

export default Home;
