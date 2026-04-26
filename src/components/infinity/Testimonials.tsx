import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from './data';

const Testimonials: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);

  return (
    <section className="py-24 md:py-32 bg-[#D4C5B9]/30">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <Quote className="mx-auto text-[#C9A961] mb-8" size={40} strokeWidth={1} />
        <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-10">— CLIENT VOICES —</p>

        <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#2C2C2C] leading-relaxed mb-12 italic">
          "{t.quote}"
        </blockquote>

        <p className="text-[#2C2C2C] tracking-[0.2em] text-sm mb-1">{t.name.toUpperCase()}</p>
        <p className="text-[#2C2C2C]/60 text-xs tracking-[0.2em]">{t.role}</p>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prev}
            className="w-12 h-12 border border-[#2C2C2C]/30 flex items-center justify-center hover:bg-[#2C2C2C] hover:text-white hover:border-[#2C2C2C] transition-all"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-px transition-all ${
                  i === idx ? 'w-12 bg-[#C9A961]' : 'w-6 bg-[#2C2C2C]/30'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-12 h-12 border border-[#2C2C2C]/30 flex items-center justify-center hover:bg-[#2C2C2C] hover:text-white hover:border-[#2C2C2C] transition-all"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
