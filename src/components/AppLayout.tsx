import React from 'react';
import Navigation from './infinity/Navigation';
import Hero from './infinity/Hero';
import Portfolio from './infinity/Portfolio';
import Residences from './infinity/Residences';
import About from './infinity/About';
import Testimonials from './infinity/Testimonials';
import Contact from './infinity/Contact';
import Footer from './infinity/Footer';

const AppLayout: React.FC = () => {
  const goToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F3] font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif !important; font-weight: 400; }
      `}</style>

      <Navigation onInquire={goToContact} />
      <Hero />
      <Portfolio />
      <Residences />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default AppLayout;
