import React, { useState } from 'react';

const Gallery: React.FC<{ images: string[]; alt: string }> = ({ images, alt }) => {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="aspect-[16/10] overflow-hidden bg-[#2C2C2C]/5 mb-4">
        <img
          key={active}
          src={images[active]}
          alt={`${alt} — view ${active + 1}`}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 md:gap-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`aspect-square overflow-hidden transition-all duration-300 ${
              active === i ? 'ring-2 ring-[#C9A961] opacity-100' : 'opacity-70 hover:opacity-100'
            }`}
            aria-label={`View image ${i + 1}`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
