import React from 'react';
import { ShoppableHero } from './components/ShoppableHero';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <ShoppableHero />
      
      {/* Example content below fold to show it's part of a page */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 tracking-tight">La Colección Urbana</h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Nuestra última colección está inspirada en la cultura skate de los años 90 fusionada con el minimalismo contemporáneo. 
              Cada pieza está diseñada para ofrecer libertad de movimiento y un estilo inconfundible. 
              Algodón de alto gramaje, cortes oversize y detalles gráficos que cuentan una historia.
            </p>
            <button className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors uppercase tracking-wider text-sm">
              Ver Catálogo Completo
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
                <img src="Gemini_Generated_Image_w8dbs8w8dbs8w8db.png" alt="Detail 1" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
             </div>
             <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden translate-y-8">
                <img src="Gemini_Generated_Image_w8dbs8w8dbs8w8db.png" alt="Detail 2" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
