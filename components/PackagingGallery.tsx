
import React from 'react';
import { PACKAGING_GALLERY } from '../constants';

const PackagingGallery: React.FC = () => {
  return (
    <section id="packaging" className="py-32 bg-black overflow-hidden relative">
      <div className="absolute top-0 right-0 p-24 text-[12rem] font-black text-white/5 pointer-events-none select-none">
        BOX
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-24">
          <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-[#FF4500] mb-4">The Art of the Shelf</h2>
          <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 italic leading-tight">
            Tactile <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Narratives.</span>
          </h3>
          <p className="text-xl text-gray-400 font-serif leading-relaxed max-w-2xl">
            Packaging is where the brand touches the consumer. I specialize in high-fidelity 3D visualization and physical production systems.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGING_GALLERY.map((item, idx) => (
            <div 
              key={item.id} 
              className={`group relative transition-all duration-1000 ease-out transform ${
                idx % 4 === 0 ? 'lg:translate-y-24' : 
                idx % 4 === 1 ? 'lg:translate-y-0' : 
                idx % 4 === 2 ? 'lg:translate-y-48' : 
                'lg:translate-y-12'
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#0a0a0a] border border-white/10 group-hover:border-[#FF4500]/50 transition-all relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                
                {/* Floating Glass Element */}
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/40 backdrop-blur-xl border border-white/10 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[#FF4500] mb-2 block">Premium Unit 0{item.id}</span>
                  <p className="text-xs font-black uppercase tracking-[0.1em] text-white">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Dynamic Background Elements */}
      <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-[#FF4500]/5 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default PackagingGallery;
