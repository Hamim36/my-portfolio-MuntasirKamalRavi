
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  const socials = [
    { name: 'LinkedIn', url: SOCIAL_LINKS.linkedIn, color: 'hover:text-blue-500' },
    { name: 'YouTube', url: SOCIAL_LINKS.youtube, color: 'hover:text-red-600' },
    { name: 'TikTok', url: SOCIAL_LINKS.tiktok, color: 'hover:text-pink-500' },
    { name: 'X / Twitter', url: SOCIAL_LINKS.x, color: 'hover:text-gray-400' },
    { name: 'Email', url: SOCIAL_LINKS.gmail, color: 'hover:text-[#FF4500]' },
  ];

  return (
    <footer id="contact" className="bg-black pt-32 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-24 mb-32">
          <div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-12">
              Start a <br /><span className="text-[#FF4500]">Dialogue.</span>
            </h2>
            <p className="text-gray-400 text-2xl max-w-sm mb-16 font-serif italic leading-relaxed">
              Available for full-scale brand strategy, motion systems, and creative leadership.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-20">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">Direct Channel</p>
                <a href={SOCIAL_LINKS.gmail} className="text-xl text-white hover:text-[#FF4500] transition-colors block mb-2 underline decoration-[#FF4500]/30">ravi.muntasir@gmail.com</a>
                <p className="text-white/40 font-mono">+880 1674 122 774</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">Base Operations</p>
                <p className="text-xl text-white">Chattogram,</p>
                <p className="text-white/40">Bangladesh (GMT+6)</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-x-12 gap-y-6">
               {socials.map((s) => (
                 <a 
                   key={s.name}
                   href={s.url} 
                   target="_blank" 
                   rel="noreferrer" 
                   className={`text-xs font-black uppercase tracking-[0.4em] text-gray-500 transition-all duration-300 ${s.color} hover:tracking-[0.6em]`}
                 >
                   {s.name}
                 </a>
               ))}
            </div>
          </div>

          <div className="relative">
            <div className="p-12 bg-[#0a0a0a] border border-white/5 relative z-10 hover:border-[#FF4500]/20 transition-colors">
              <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#FF4500] outline-none text-white transition-all font-serif peer" placeholder=" " id="name" />
                    <label htmlFor="name" className="absolute left-0 top-0 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#FF4500]">Name</label>
                  </div>
                  <div className="relative group">
                    <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#FF4500] outline-none text-white transition-all font-serif peer" placeholder=" " id="email" />
                    <label htmlFor="email" className="absolute left-0 top-0 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#FF4500]">Email</label>
                  </div>
                </div>
                <div className="relative group">
                  <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#FF4500] outline-none text-white transition-all resize-none font-serif peer" placeholder=" " id="message"></textarea>
                  <label htmlFor="message" className="absolute left-0 top-0 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#FF4500]">Mission Details</label>
                </div>
                <button type="submit" className="w-full py-6 bg-[#FF4500] text-white font-black uppercase text-xs tracking-[0.5em] hover:bg-[#CC3700] hover:tracking-[0.7em] transition-all shadow-[0_10px_40px_rgba(255,69,0,0.3)]">
                  Initiate Project
                </button>
              </form>
            </div>
            <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-[#FF4500]/5 rounded-full blur-[120px] pointer-events-none"></div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/10 text-[10px] text-gray-600 font-black uppercase tracking-[0.5em]">
          <p>© 2024 Muntasir Kamal Ravi • Senior Design Intelligence</p>
          <div className="flex gap-12 mt-10 md:mt-0">
             <a href="#" className="hover:text-white transition-all">Case Study Index</a>
             <a href="#" className="hover:text-white transition-all">Documentation</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
