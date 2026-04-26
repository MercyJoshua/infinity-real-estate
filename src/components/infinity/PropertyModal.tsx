import React, { useEffect } from 'react';
import { X, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { Property } from './data';

interface Props {
  property: Property | null;
  onClose: () => void;
  onInquire: () => void;
}

const PropertyModal: React.FC<Props> = ({ property, onClose, onInquire }) => {
  useEffect(() => {
    if (property) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [property]);

  if (!property) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-in fade-in">
      <div className="bg-[#F8F6F3] max-w-6xl w-full max-h-[92vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 flex items-center justify-center hover:bg-[#2C2C2C] hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="aspect-[16/9] md:aspect-[16/8] overflow-hidden">
          <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
        </div>

        <div className="p-8 md:p-12">
          <p className="text-[#C9A961] text-xs tracking-[0.3em] mb-3">
            {property.type.toUpperCase()}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2C2C2C] mb-4">{property.name}</h2>
          <div className="flex items-center gap-2 text-[#2C2C2C]/60 text-sm tracking-[0.15em] mb-8">
            <MapPin size={14} />
            {property.location.toUpperCase()}
          </div>

          <p className="text-[#2C2C2C]/70 font-light leading-relaxed text-lg mb-10 max-w-3xl">
            {property.description} An exceptional residence representing the pinnacle of considered
            architecture, thoughtful materiality, and a singular sense of place.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-b border-[#2C2C2C]/10 mb-10">
            <Spec icon={<Bed size={18} />} label="BEDROOMS" value={String(property.bedrooms)} />
            <Spec icon={<Bath size={18} />} label="BATHROOMS" value={String(property.bathrooms)} />
            <Spec icon={<Maximize size={18} />} label="LIVING AREA" value={property.area} />
            <Spec label="GUIDE PRICE" value={property.price} highlight />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onInquire}
              className="px-10 py-4 bg-[#2C2C2C] text-white text-xs tracking-[0.3em] hover:bg-[#C9A961] transition-colors"
            >
              REQUEST PRIVATE VIEWING
            </button>
            <button
              onClick={onClose}
              className="px-10 py-4 border border-[#2C2C2C] text-[#2C2C2C] text-xs tracking-[0.3em] hover:bg-[#2C2C2C] hover:text-white transition-colors"
            >
              RETURN TO PORTFOLIO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Spec: React.FC<{ icon?: React.ReactNode; label: string; value: string; highlight?: boolean }> = ({
  icon,
  label,
  value,
  highlight,
}) => (
  <div>
    <div className="flex items-center gap-2 text-[#2C2C2C]/50 mb-2">
      {icon}
      <span className="text-[10px] tracking-[0.25em]">{label}</span>
    </div>
    <p className={`font-serif text-2xl ${highlight ? 'text-[#C9A961]' : 'text-[#2C2C2C]'}`}>
      {value}
    </p>
  </div>
);

export default PropertyModal;
