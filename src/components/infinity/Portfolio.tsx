import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { properties } from './data';
import { MapPin, ArrowUpRight } from 'lucide-react';

const filters = ['ALL', 'OCEANFRONT', 'MOUNTAIN', 'URBAN', 'TROPICAL'];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('ALL');

  const filtered = properties.filter((p) => {
    if (filter === 'ALL') return true;
    if (filter === 'OCEANFRONT') return /Ocean|Beach|Mediterranean|Cycladic/i.test(p.type);
    if (filter === 'MOUNTAIN') return /Mountain/i.test(p.type);
    if (filter === 'URBAN') return /Penthouse/i.test(p.type);
    if (filter === 'TROPICAL') return /Jungle|Desert|Heritage/i.test(p.type);
    return true;
  });

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-[#F8F6F3]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-20">
          <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— PORTFOLIO —</p>
          <h2 className="font-serif text-[#2C2C2C] text-4xl md:text-6xl lg:text-7xl mb-6">
            Distinguished Residences
          </h2>
          <p className="text-[#2C2C2C]/60 max-w-2xl mx-auto leading-relaxed font-light">
            A handpicked collection of architectural masterpieces in the world's most
            coveted destinations.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 text-xs tracking-[0.25em] transition-all duration-300 ${
                filter === f
                  ? 'bg-[#2C2C2C] text-white'
                  : 'text-[#2C2C2C] hover:text-[#C9A961]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((property, idx) => (
            <Link
              key={property.id}
              to={`/residence/${property.id}`}
              className={`group relative overflow-hidden text-left ${
                idx % 5 === 0 ? 'lg:row-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  idx % 5 === 0 ? 'aspect-[3/4] lg:aspect-[3/5]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                <div className="absolute top-6 right-6 w-10 h-10 bg-white/0 group-hover:bg-[#C9A961] flex items-center justify-center transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <ArrowUpRight size={16} className="text-white" />
                </div>

                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-3">
                    {property.type.toUpperCase()}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl mb-3">{property.name}</h3>
                  <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-white/80 mb-4">
                    <MapPin size={12} />
                    {property.location.toUpperCase()}
                  </div>

                  <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-500">
                    <div className="pt-4 border-t border-white/30 space-y-2">
                      <p className="text-sm font-light leading-relaxed text-white/90">
                        {property.description}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs tracking-[0.2em]">
                          {property.bedrooms} BD · {property.bathrooms} BA
                        </span>
                        <span className="text-[#C9A961] text-sm">{property.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
