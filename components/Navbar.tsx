
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onHireClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onHireClick }) => {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['hero', 'about', 'portfolio', 'experience', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActive(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Work', id: 'portfolio' },
    { name: 'About', id: 'about' },
    { name: 'Packaging', id: 'packaging' },
    { name: 'Social', id: 'social' },
    { name: 'Motion', id: 'motion' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="text-3xl font-black text-white tracking-tighter group">
          MK<span className="text-[#FF4500] group-hover:text-white transition-colors duration-300">R.</span>
        </a>
        
        <div className="hidden lg:flex items-center space-x-10">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-[10px] font-black tracking-[0.3em] uppercase transition-all duration-300 ${
                active === link.id ? 'text-[#FF4500]' : 'text-gray-400 hover:text-white hover:tracking-[0.4em]'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onHireClick}
            className="px-8 py-3 bg-white text-black hover:bg-[#FF4500] hover:text-white transition-all duration-500 font-black uppercase text-[10px] tracking-[0.4em] shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,69,0,0.3)]"
          >
            Hire Me
          </button>
        </div>
        
        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <button className="text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
