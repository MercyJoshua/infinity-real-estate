import React from 'react';

const stats = [
  { number: '17', label: 'Years of Practice' },
  { number: '240+', label: 'Residences Placed' },
  { number: '38', label: 'Countries Represented' },
  { number: '100%', label: 'Client Discretion' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#F8F6F3]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=85"
              alt="Architectural interior"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-8 -right-8 hidden md:block w-48 h-48 bg-[#C9A961] -z-0" />
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80"
              alt="Detail"
              className="absolute -bottom-12 -right-12 w-56 h-56 object-cover hidden md:block border-8 border-[#F8F6F3]"
            />
          </div>

          <div>
            <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— ABOUT —</p>
            <h2 className="font-serif text-[#2C2C2C] text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
              A philosophy of restraint.
            </h2>
            <div className="space-y-6 text-[#2C2C2C]/70 font-light leading-relaxed">
              <p>
                Infinity was founded on a simple conviction: that a home should be the most
                considered object in one's life. We work quietly, with a small roster of
                architects, designers, and principals who share that belief.
              </p>
              <p>
                Our residences span continents but share a common language — proportion, light,
                material honesty, and the ability to disappear into a landscape. We represent
                fewer homes so we may know each of them deeply.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-[#2C2C2C]/10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-4xl md:text-5xl text-[#2C2C2C] mb-2">{s.number}</p>
                  <p className="text-xs tracking-[0.25em] text-[#2C2C2C]/60">
                    {s.label.toUpperCase()}
                  </p>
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
