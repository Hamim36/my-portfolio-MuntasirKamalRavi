
import React from 'react';
import { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-y-auto pt-24 pb-12">
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 z-[110] text-white hover:text-[#FF4500] transition-colors bg-black/50 backdrop-blur-md p-4 rounded-full border border-white/10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="container mx-auto px-6 max-w-5xl">
        <header className="mb-16">
          <p className="text-[#FF4500] font-bold tracking-[0.3em] uppercase mb-4 text-sm">{project.category}</p>
          <h2 className="text-6xl md:text-8xl font-black text-white leading-tight mb-8 tracking-tighter">{project.title}</h2>
          <div className="flex flex-wrap gap-4">
             {project.tags.map(tag => (
               <span key={tag} className="px-4 py-1 border border-white/20 text-xs font-bold uppercase tracking-widest">{tag}</span>
             ))}
          </div>
        </header>

        <div className="aspect-[21/9] w-full bg-[#111] overflow-hidden mb-16 border border-white/10">
          <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
        </div>

        <div className="grid md:grid-cols-3 gap-16 mb-24">
          <div className="md:col-span-2 space-y-12">
            <div>
              <h3 className="text-2xl font-black mb-6 border-l-4 border-[#FF4500] pl-6">The Challenge</h3>
              <p className="text-xl text-gray-400 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-2xl font-black mb-6 border-l-4 border-[#FF4500] pl-6">The Process</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.fullDescription || "In-depth research followed by iterative prototyping and feedback loops to ensure the design system scales perfectly across all touchpoints."}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {project.processImages?.map((img, i) => (
                  <img key={i} src={img} className="w-full h-64 object-cover border border-white/10 grayscale hover:grayscale-0 transition-all duration-500" />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black mb-6 border-l-4 border-[#FF4500] pl-6">The Solution</h3>
              <p className="text-xl text-gray-400 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="space-y-12">
            <div className="bg-[#0a0a0a] p-8 border border-white/10 glass-effect">
              <h4 className="text-[#FF4500] font-black uppercase text-xs tracking-widest mb-8">Key Metrics</h4>
              <ul className="space-y-6">
                {project.metrics.map((m, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="text-[#FF4500] font-bold">0{i+1}.</span>
                    <span className="text-white font-serif italic text-lg">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 border border-white/10">
              <h4 className="text-gray-500 font-black uppercase text-xs tracking-widest mb-4">Impact</h4>
              <p className="text-white font-bold text-lg">{project.impact}</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .glass-effect {
          background: rgba(255, 69, 0, 0.05);
          backdrop-filter: blur(10px);
        }
      `}</style>
    </div>
  );
};

export default ProjectDetail;
