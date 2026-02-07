
import React, { useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

interface PortfolioProps {
  onSelectProject: (project: Project) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      imageRefs.current.forEach((img) => {
        if (!img) return;
        const parent = img.parentElement;
        if (!parent) return;

        const rect = parent.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        if (rect.top < viewportHeight && rect.bottom > 0) {
          const centerOffset = rect.top + rect.height / 2 - viewportHeight / 2;
          const speed = 0.08;
          const translateY = centerOffset * speed;
          img.style.transform = `scale(1.15) translateY(${translateY}px)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-black border-y border-white/10 relative">
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-[#FF4500]/5 rounded-full blur-[100px] animate-pulse"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#FF4500] mb-4">Selected Case Studies</h2>
            <h3 className="text-4xl md:text-7xl font-black tracking-tighter">Strategic Work</h3>
          </div>
          <div className="text-right">
            <p className="text-gray-400 max-w-xs text-sm border-r-2 border-[#FF4500] pr-4 mb-2">
              Deep-dive explorations of branding logic and design systems.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          {PROJECTS.map((project, index) => {
            const isLarge = index === 0 || index === 2;
            const colSpan = isLarge ? 'md:col-span-7' : 'md:col-span-5';
            
            return (
              <div 
                key={project.id} 
                className={`${colSpan} group cursor-pointer overflow-hidden relative border border-white/5 bg-[#0a0a0a] transition-all duration-500 hover:border-[#FF4500]/30`}
                onClick={() => onSelectProject(project)}
              >
                {/* Case Study Indicator */}
                <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                  <div className="bg-[#FF4500] text-black px-3 py-1 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-2xl">
                    <span>Explore Case Study</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>

                <div className="overflow-hidden aspect-[1.618/1] relative bg-[#050505]">
                  <img 
                    ref={(el) => (imageRefs.current[index] = el)}
                    src={project.thumbnail} 
                    alt={project.title}
                    className="absolute top-[-10%] left-0 w-full h-[120%] object-cover grayscale group-hover:grayscale-0 transition-[filter,transform] duration-700 ease-out will-change-transform"
                    style={{ transform: 'scale(1.15) translateY(0px)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                  
                  <div className="absolute bottom-0 left-0 p-10 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500 z-10">
                    <div className="flex gap-2 mb-4">
                      {project.tags.slice(0, 1).map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-[0.2em] text-[#FF4500] font-black border-l-2 border-[#FF4500] pl-2">{tag}</span>
                      ))}
                    </div>
                    <h4 className="text-4xl font-black text-white mb-3 tracking-tighter">{project.title}</h4>
                    <div className="w-12 h-[2px] bg-[#FF4500] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
