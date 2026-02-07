
import React from 'react';

const Marquee: React.FC = () => {
  return (
    <div className="relative py-6 bg-[#FF4500] overflow-hidden border-y-[3px] border-black rotate-[-2deg] scale-[1.1] z-30 shadow-[0_15px_50px_rgba(255,69,0,0.4)]">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="text-black font-black uppercase text-5xl mx-12 flex items-center gap-6">
            <span className="inline-block w-10 h-10 bg-black rotate-45"></span>
            SCALABLE DESIGN SYSTEMS • MOTION THAT CONVERTS • 3D VISUALIZATION • STRATEGIC BRANDING • 7+ YEARS EXPERIENCE • 80+ SKU SYSTEMS • MKR
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
