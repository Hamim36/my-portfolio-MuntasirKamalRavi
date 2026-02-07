
import React from 'react';
import { SKILLS, TESTIMONIALS } from '../constants';

const About: React.FC = () => {
  const capabilityIcons = [
    { 
      title: "Creative Leadership", 
      desc: "Directing multi-disciplinary teams to hit business KPIs.",
      icon: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm14 14v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /> 
    },
    { 
      title: "Brand Systems", 
      desc: "Creating scalable identities for 80+ SKU systems.",
      icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /> 
    },
    { 
      title: "Design Strategy", 
      desc: "Aligning creative direction with consumer behavior.",
      icon: <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /> 
    },
    { 
      title: "Motion Graphics", 
      desc: "High-fidelity reveals that capture social attention.",
      icon: <path d="m22 8-6 4 6 4V8Z M2 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-1.5 2H2a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /> 
    },
    { 
      title: "3D Packaging", 
      desc: "Realistic product visualization in Blender.",
      icon: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M12 22V12 M21 8l-9 5-9-5" /> 
    },
    { 
      title: "UI & Layout", 
      desc: "Streamlined SKU hierarchy for high conversion.",
      icon: <path d="M3 3h18v18H3z M3 9h18 M9 9v12" /> 
    },
    { 
      title: "Process Optimization", 
      desc: "Reducing turnaround time through system design.",
      icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /> 
    },
    { 
      title: "Art Direction", 
      desc: "Curating visual narratives across all touchpoints.",
      icon: <path d="M12 19l7-7 3 3-7 7-3-3z M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /> 
    }
  ];

  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter">
              The <span className="text-[#FF4500] italic font-serif">Impact</span> <br />
              of Design.
            </h2>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed mb-12">
              <p>
                As a senior designer with a background in Marketing (BBA), I bridge the gap between creative visual language and concrete business results.
              </p>
              <p>
                My focus is on <span className="text-white font-bold">scalable design systems</span> that empower brands to move faster and grow larger. I don't just design; I engineer workflows.
              </p>
            </div>

            <div className="space-y-6">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="p-8 border border-white/10 bg-white/5 backdrop-blur-md relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#FF4500]/10 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
                  <p className="text-white italic mb-6 font-serif text-xl">"{t.text}"</p>
                  <div>
                    <p className="text-white font-bold uppercase text-xs tracking-widest">{t.author}</p>
                    <p className="text-[#FF4500] text-[10px] uppercase tracking-[0.2em]">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7">
            <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-[#FF4500] mb-12 flex items-center gap-4">
              <span className="h-[1px] w-12 bg-[#FF4500]"></span> Core Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilityIcons.map((cap, i) => (
                <div 
                  key={i} 
                  className="p-8 border border-white/5 bg-[#0a0a0a] group hover:border-[#FF4500]/40 transition-all duration-500 relative overflow-hidden"
                >
                  <div className="absolute -right-4 -bottom-4 text-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      {cap.icon}
                    </svg>
                  </div>
                  <div className="w-10 h-10 mb-6 text-[#FF4500] group-hover:scale-110 transition-transform duration-500">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {cap.icon}
                    </svg>
                  </div>
                  <h4 className="text-white font-black uppercase text-sm tracking-widest mb-3">{cap.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
