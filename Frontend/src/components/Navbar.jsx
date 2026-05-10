import React from 'react';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl h-16 px-4 md:px-8 flex items-center justify-between transition-all duration-300">
      <div className="flex items-center gap-3">
        <Link to="/">
          <img src="/logo.jpg" alt="GUANGZHOU QIANGSHI" className="h-10 w-10 object-contain rounded-full border border-gold shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
        </Link>
      </div>
      
      <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <h1 className="text-gold font-serif text-lg md:text-xl font-bold tracking-widest leading-none">
          GUANGZHOU QIANGSHI
        </h1>
        <p className="text-[8px] md:text-[10px] text-gold-light/60 tracking-[0.2em] uppercase mt-0.5">
          Wholesale Export Company
        </p>
      </div>

      <Link 
        to="/admin" 
        className="p-2 rounded-full border border-gold/30 hover:bg-gold/10 transition-all duration-300 group"
      >
        <User className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
      </Link>
    </nav>
  );
};

export default Navbar;
