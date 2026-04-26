import React from 'react';

const features = [
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=80',
    title: 'Architectural Integrity',
    text: 'Each residence is selected for its design merit — homes by visionary architects whose work transcends fashion.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000&q=80',
    title: 'Privacy & Provenance',
    text: 'Off-market introductions and discreet representation for principals who value confidentiality above all.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000&q=80',
    title: 'Bespoke Stewardship',
    text: 'From acquisition to interiors, we orchestrate every dimension of life within your residence.',
  },
];

const Residences: React.FC = () => {
  return (
    <section id="residences" className="py-24 md:py-32 bg-[#2C2C2C] text-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5">
            <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— THE STANDARD —</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
              Residences worthy of a lifetime.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-white/70 leading-relaxed font-light text-lg">
              Infinity represents fewer than thirty residences worldwide each year. Every property
              is vetted for architectural significance, location, and the quiet promise of a life
              lived without compromise.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/10">
          {features.map((f, i) => (
            <div key={i} className="bg-[#2C2C2C] p-8 md:p-10 group cursor-default">
              <div className="aspect-[4/3] mb-8 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <p className="text-[#C9A961] text-xs tracking-[0.3em] mb-4">0{i + 1}</p>
              <h3 className="font-serif text-2xl md:text-3xl mb-4">{f.title}</h3>
              <p className="text-white/60 leading-relaxed font-light">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Residences;
