import React from 'react';
import { ShoppingCart, Menu, Search } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent text-white">
      <div className="flex items-center gap-4">
        <Menu className="cursor-pointer hover:text-gray-300 transition-colors" />
        <span className="text-xl font-bold tracking-tighter uppercase hidden md:block">OverYou Studios</span>
      </div>
      
      <div className="flex items-center gap-6">
        <a href="#" className="uppercase text-sm tracking-widest font-semibold hover:text-gray-300 transition-colors hidden sm:block">Colección</a>
        <a href="#" className="uppercase text-sm tracking-widest font-semibold hover:text-gray-300 transition-colors hidden sm:block">Editorial</a>
        <a href="#" className="uppercase text-sm tracking-widest font-semibold hover:text-gray-300 transition-colors hidden sm:block">Sobre Nosotros</a>
      </div>

      <div className="flex items-center gap-4">
        <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" />
        <div className="relative cursor-pointer">
          <ShoppingCart className="w-5 h-5 hover:text-gray-300" />
          <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">2</span>
        </div>
      </div>
    </nav>
  );
};
