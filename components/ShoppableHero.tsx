import React, { useState } from 'react';
import { HERO_IMAGE_URL, PRODUCTS } from '../constants';
import { Hotspot } from './Hotspot';
import { Navbar } from './Navbar';

export const ShoppableHero: React.FC = () => {
  const [activeProductId, setActiveProductId] = useState<string | null>(null);

  const handleBackgroundClick = () => {
    setActiveProductId(null);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-gray-900">
      <Navbar />

      {/* Main Background Image */}
      <div className="absolute inset-0 select-none" onClick={handleBackgroundClick}>
        <img
          src={HERO_IMAGE_URL}
          alt="Streetwear Collection Group Shot"
          className="w-full h-full object-cover object-center opacity-90 transition-transform duration-[10s] hover:scale-105"
        />
        {/* Dark Overlay for text readability if needed, but keeping it light for visibility of shirts */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Hero Text Content (Non-interactive background layer) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center text-white z-10">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-4 drop-shadow-2xl">
          Summer Drop
        </h1>
        <p className="text-lg md:text-xl font-light tracking-widest uppercase bg-black/50 px-4 py-1 backdrop-blur-sm rounded">
          Toca los puntos para comprar el look
        </p>
      </div>

      {/* Hotspots Container - Z-Index Higher than text to allow interaction */}
      <div className="absolute inset-0 z-20">
        {PRODUCTS.map((product) => (
          <Hotspot
            key={product.id}
            product={product}
            isOpen={activeProductId === product.id}
            onToggle={setActiveProductId}
          />
        ))}
      </div>

      {/* Mobile Indicator / Hint */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 md:hidden">
        <div className="animate-bounce bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-white uppercase tracking-wide border border-white/30">
          Pulsa los círculos
        </div>
      </div>
    </section>
  );
};
