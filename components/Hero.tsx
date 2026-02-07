
import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.pageYOffset);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-black pt-20">
      {/* Parallax Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] pointer-events-none opacity-20 transition-transform duration-300"
        style={{ 
          transform: `translate(-50%, calc(-50% + ${offset * 0.2}px))`,
          background: 'radial-gradient(circle, #FF4500 0%, transparent 70%)' 
        }}
      />
      
      <div className="container mx-auto px-6 grid md:grid-cols-12 gap-12 items-center relative z-10">
        <div className="md:col-span-7">
          <p className="text-[#FF4500] font-bold tracking-[0.3em] uppercase mb-4 text-sm md:text-base animate-pulse">
            Senior Designer & Brand Strategist
          </p>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
            Muntasir <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>Kamal</span> Ravi
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-xl leading-relaxed mb-10">
            7+ years delivering scalable branding systems that drive <span className="text-white font-serif italic">30% engagement lifts</span> and align high-fidelity motion design with business goals.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#portfolio" 
              className="px-10 py-5 bg-[#FF4500] text-white font-black uppercase text-sm tracking-widest orange-glow transition-all duration-300"
            >
              View Case Studies
            </a>
            <a 
              href="#about" 
              className="px-10 py-5 border border-white/20 text-white font-black uppercase text-sm tracking-widest hover:bg-white/10 transition-all duration-300"
            >
              The Story
            </a>
          </div>
        </div>

        <div className="md:col-span-5 hidden md:block">
          <div className="relative aspect-[3/4] w-full max-w-md ml-auto">
             <div className="absolute inset-0 border border-[#FF4500]/30 -translate-x-4 translate-y-4"></div>
             <div className="relative h-full w-full bg-[#111] overflow-hidden">
                <img 
                  src="https://picsum.photos/800/1000?random=10" 
                  alt="Muntasir Kamal Ravi" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
             </div>
             {/* Micro-Motion Tease */}
             <div className="absolute bottom-10 -left-10 bg-black p-6 border-l-4 border-[#FF4500] shadow-2xl animate-bounce">
                <p className="text-xs uppercase tracking-widest text-[#FF4500] font-bold">Latest Reel</p>
                <p className="text-lg font-serif italic text-white">40% Engagement Increase</p>
             </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#FF4500] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
