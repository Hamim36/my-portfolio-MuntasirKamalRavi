
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import PackagingGallery from './components/PackagingGallery';
import SocialGrid from './components/SocialGrid';
import MotionSection from './components/Motion';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import ProjectDetail from './components/ProjectDetail';
// Correcting the import source for the Project type
import { Project } from './types';
import { SOCIAL_LINKS } from './constants';

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [view, setView] = useState<'home' | 'resume'>('home');

  // Simple Page Scroll Fix
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedProject]);

  const handleHireClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-black min-h-screen text-white selection:bg-[#FF4500] selection:text-white relative overflow-x-hidden">
      
      {/* 3D Floating Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        <div className="absolute top-20 right-[10%] w-64 h-64 border border-white/10 rounded-full animate-float blur-sm"></div>
        <div className="absolute bottom-40 left-[-5%] w-96 h-96 border border-[#FF4500]/20 rounded-full animate-float-slow blur-md"></div>
        <div className="absolute top-[40%] left-[20%] w-2 h-2 bg-[#FF4500] rounded-full animate-pulse"></div>
        <div className="absolute top-[60%] right-[30%] w-1 h-1 bg-white rounded-full animate-pulse delay-700"></div>
      </div>

      <Navbar onHireClick={handleHireClick} />

      {view === 'home' ? (
        <>
          <Hero />
          <Marquee />
          <About />
          <Portfolio onSelectProject={setSelectedProject} />
          
          <PackagingGallery />

          <div className="relative h-64 flex items-center justify-center overflow-hidden">
            <div className="absolute w-[200%] h-[2px] bg-gradient-to-r from-transparent via-[#FF4500] to-transparent rotate-[-5deg]"></div>
            <div className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-[5deg]"></div>
          </div>

          <SocialGrid />
          <MotionSection />
          <Experience />
        </>
      ) : (
        <div className="pt-32 container mx-auto px-6 min-h-screen">
          <button onClick={() => setView('home')} className="mb-12 text-[#FF4500] uppercase tracking-widest font-black flex items-center gap-2">
            ← Return Home
          </button>
          <Experience />
        </div>
      )}

      <Footer />

      {selectedProject && (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      {/* Global CSS animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(40px) scale(1.1); }
        }
        .animate-float { animation: float 10s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 15s ease-in-out infinite; }
        html { scroll-behavior: smooth; }
      `}</style>
    </main>
  );
}

export default App;
