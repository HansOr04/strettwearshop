import React from 'react';
import { Product } from '../types';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isVisible: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div 
      className="absolute z-20 w-64 bg-white rounded-lg shadow-xl p-4 transform transition-all duration-300 origin-top-left animate-slide-up"
      style={{
        top: '100%', 
        left: '50%', 
        marginLeft: '-8rem', // Center horizontally relative to the dot
        marginTop: '1rem' // Spacing
      }}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-gray-900 leading-tight">{product.name}</h3>
        <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
          {product.price}€
        </span>
      </div>
      
      <p className="text-gray-500 text-xs mb-4 leading-relaxed">
        {product.description}
      </p>

      <button className="w-full group bg-black text-white py-2 px-4 rounded text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
        <ShoppingBag size={16} />
        <span>Comprar Ahora</span>
        <ArrowRight size={16} className="opacity-0 -ml-2 group-hover:ml-0 group-hover:opacity-100 transition-all" />
      </button>
      
      {/* Triangulito del tooltip */}
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>
    </div>
  );
};
