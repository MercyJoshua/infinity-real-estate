import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2000&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />

      {/* Massive faded INFINITY watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-serif text-white/10 tracking-[0.4em] text-[18vw] leading-none whitespace-nowrap select-none">
          INFINITY
        </span>
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-white/90 text-xs md:text-sm tracking-[0.5em] mb-8 font-light">
          CURATED LUXURY RESIDENCES
        </p>
        <h1 className="font-serif text-white text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.05] max-w-6xl">
          Live Beyond
          <br />
          Boundaries
        </h1>

        <button
          onClick={scrollToPortfolio}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 text-white text-xs tracking-[0.3em] hover:text-[#C9A961] transition-colors group"
        >
          EXPLORE PORTFOLIO
          <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
