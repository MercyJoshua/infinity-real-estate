import React, { useState } from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('/api/crm/69ee3e8dc5cd2b6a267eb20d/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, metadata: { source: 'footer-newsletter' } }),
      });
    } catch {}
    setDone(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-20">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <p className="font-serif text-2xl tracking-[0.3em] mb-6">INFINITY</p>
            <p className="text-white/50 font-light leading-relaxed text-sm max-w-xs">
              Curated luxury residences for those who measure life in moments rather than
              square feet.
            </p>
            <div className="flex gap-4 mt-8">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-[#C9A961] hover:text-[#C9A961] transition-colors"
                  aria-label="Social"
                >
                  <Icon size={14} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-6">EXPLORE</p>
            <ul className="space-y-3 text-sm text-white/60 font-light">
              <li><a href="#portfolio" className="hover:text-white">Portfolio</a></li>
              <li><a href="#residences" className="hover:text-white">Residences</a></li>
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-6">LEGAL</p>
            <ul className="space-y-3 text-sm text-white/60 font-light">
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Disclosures</a></li>
              <li><a href="#" className="hover:text-white">Cookies</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-6">JOIN THE COLLECTION</p>
            <p className="text-white/50 font-light text-sm mb-6">
              Receive private listings before they appear publicly.
            </p>
            {done ? (
              <p className="text-[#C9A961] text-sm">Thank you. You are on the list.</p>
            ) : (
              <form onSubmit={subscribe} className="flex border-b border-white/30">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:outline-none font-light"
                />
                <button
                  type="submit"
                  className="text-xs tracking-[0.25em] text-[#C9A961] hover:text-white px-2"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 tracking-[0.2em]">
          <p>© 2026 INFINITY LIVING SPACE</p>
          <p>All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
