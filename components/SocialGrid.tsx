
import React from 'react';
import { SOCIAL_POSTS } from '../constants';

const SocialGrid: React.FC = () => {
  return (
    <section id="social" className="py-24 bg-black border-t border-white/10 overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex justify-between items-end">
          <div>
            <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-[#FF4500] mb-4">Static Influence</h2>
            <h3 className="text-4xl md:text-7xl font-black tracking-tighter italic">Social Presence</h3>
          </div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] hidden md:block pb-2">
            18 Curated Designs
          </p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-1">
          {SOCIAL_POSTS.map((post) => (
            <div key={post.id} className="aspect-square bg-[#050505] overflow-hidden group relative">
              <img 
                src={post.image} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                alt={`Social post ${post.id}`}
              />
              <div className="absolute inset-0 border-[0.5px] border-white/0 group-hover:border-white/20 transition-all pointer-events-none"></div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 flex justify-center">
           <div className="p-10 bg-white/5 backdrop-blur-xl border border-white/10 max-w-3xl text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF4500] to-transparent"></div>
              <p className="text-gray-300 text-lg leading-relaxed font-serif italic">
                "Scaling brand aesthetics across digital channels requires a rigorous eye for consistency. These campaigns achieved over <span className="text-[#FF4500] font-bold not-italic font-sans">150,000 combined impressions</span>."
              </p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default SocialGrid;
