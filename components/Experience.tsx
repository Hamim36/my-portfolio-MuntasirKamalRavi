
import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-black overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none select-none overflow-hidden">
         <div className="text-[20rem] font-black text-white absolute -top-20 -left-20 leading-none">MKR</div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#FF4500] mb-4 text-center">Journey</h2>
        <h3 className="text-4xl md:text-8xl font-black mb-24 tracking-tighter text-center italic">Career Evolution</h3>

        <div className="max-w-6xl mx-auto space-y-12">
          {EXPERIENCE.map((exp, idx) => (
            <div key={idx} className="group relative">
               <div className="flex flex-col md:flex-row gap-8 items-center p-8 md:p-12 bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#FF4500]/40 transition-all duration-500 rounded-lg overflow-hidden group">
                  {/* Glass highlight */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FF4500]/20 to-transparent -translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
                  
                  <div className="md:w-1/4">
                    <p className="text-[#FF4500] font-black text-4xl mb-2 tracking-tighter">{exp.period.split(' – ')[0]}</p>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{exp.period}</p>
                  </div>
                  
                  <div className="md:w-2/4">
                    <h4 className="text-3xl font-black text-white mb-2 group-hover:text-[#FF4500] transition-colors">{exp.role}</h4>
                    <p className="text-xl font-serif italic text-white/50 mb-6">{exp.company}</p>
                    <ul className="space-y-3 text-sm text-gray-400">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-4">
                           <span className="text-[#FF4500]">•</span>
                           {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:w-1/4 flex flex-col gap-3">
                    {exp.metrics?.map(m => (
                      <div key={m} className="px-4 py-2 bg-black border border-white/10 text-[#FF4500] font-bold text-[10px] uppercase tracking-widest text-center">
                        {m}
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          ))}
        </div>

        <div className="mt-24 pt-12 border-t border-white/10">
            <h4 className="text-center text-xs font-bold uppercase tracking-[0.4em] text-gray-500 mb-12">Academic & Honors</h4>
            <div className="flex flex-wrap justify-center gap-12">
                <div className="text-center group">
                  <p className="text-white font-black text-lg group-hover:text-[#FF4500] transition-colors">BBA In Marketing</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Leading University, Sylhet</p>
                </div>
                <div className="text-center group">
                  <p className="text-white font-black text-lg group-hover:text-[#FF4500] transition-colors">2nd Place</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">UCTC National Business Idea</p>
                </div>
                <div className="text-center group">
                  <p className="text-white font-black text-lg group-hover:text-[#FF4500] transition-colors">Top 16</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">DigiTech Marketing Competition</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
