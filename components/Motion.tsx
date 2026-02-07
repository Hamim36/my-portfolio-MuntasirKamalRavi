
import React from 'react';
import { MOTION_VIDEOS } from '../constants';

const MotionSection: React.FC = () => {
  return (
    <section id="motion" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-[#FF4500] mb-4">Moving Visuals</h2>
            <h3 className="text-4xl md:text-7xl font-black tracking-tighter">
              Breathtaking <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px #FF4500' }}>Motion.</span>
            </h3>
          </div>
          <div className="text-gray-400 border-l-2 border-white/10 pl-8">
             <p className="mb-8 leading-relaxed max-w-md">Crafting high-fidelity motion graphics that stop the scroll. Specialist in product reveals and narrative branding for vertical platforms.</p>
             <a 
              href="https://youtube.com/@muntasirkamalravi?si=w0KQ0ShXTD75gviA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 px-10 py-5 bg-[#FF0000] text-white font-black uppercase text-xs tracking-[0.2em] hover:scale-105 hover:bg-[#CC0000] transition-all duration-300 shadow-[0_0_30px_rgba(255,0,0,0.3)]"
             >
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
               YouTube Channel
             </a>
          </div>
        </div>

        {/* 9:16 Vertical Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {MOTION_VIDEOS.map((video) => (
            <div key={video.id} className="group relative aspect-[9/16] bg-[#0a0a0a] overflow-hidden border border-white/5 hover:border-[#FF4500]/50 transition-all duration-500">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000"
              />
              
              {/* Glass Header */}
              <div className="absolute top-0 left-0 w-full p-4 bg-white/5 backdrop-blur-md border-b border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[8px] uppercase font-bold tracking-[0.3em] text-white">REEL 0{video.id}</p>
              </div>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-12 h-12 bg-[#FF4500] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                 </div>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                <h4 className="text-white font-black text-xs uppercase tracking-widest group-hover:text-[#FF4500] transition-colors">{video.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MotionSection;
