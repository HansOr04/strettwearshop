import React from 'react';
import { Plus, X } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface HotspotProps {
  product: Product;
  isOpen: boolean;
  onToggle: (id: string | null) => void;
}

export const Hotspot: React.FC<HotspotProps> = ({ product, isOpen, onToggle }) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle(isOpen ? null : product.id);
  };

  const handleMouseEnter = () => {
    // En desktop, activamos al hover
    if (window.matchMedia('(hover: hover)').matches) {
      onToggle(product.id);
    }
  };

  const handleMouseLeave = () => {
    // Cerramos al salir del área del hotspot (punto + tarjeta)
    if (window.matchMedia('(hover: hover)').matches) {
      onToggle(null);
    }
  };

  return (
    <div
      className="absolute"
      style={{ top: `${product.position.top}%`, left: `${product.position.left}%` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative group">
        {/* Pulsing Effect Ring */}
        <div className={`absolute -inset-2 rounded-full bg-white opacity-40 animate-ping ${isOpen ? 'hidden' : 'block'}`}></div>
        
        {/* The Dot Button */}
        <button
          onClick={handleClick}
          className={`relative w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 ease-in-out ${
            isOpen ? 'bg-black text-white scale-110' : 'bg-white text-black hover:scale-110'
          }`}
          aria-label={`Ver detalles de ${product.name}`}
        >
          {isOpen ? <X size={14} /> : <Plus size={14} />}
        </button>

        {/* Connector Line (Optional decoration when active) */}
        {isOpen && (
          <div className="absolute top-full left-1/2 w-px h-4 bg-white/50 -translate-x-1/2"></div>
        )}

        {/* The Card */}
        <ProductCard product={product} isVisible={isOpen} />
      </div>
    </div>
  );
};
