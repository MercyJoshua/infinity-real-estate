import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Bed, Bath, Maximize, Calendar, User, Compass, Check } from 'lucide-react';
import { properties } from '@/components/infinity/data';
import Navigation from '@/components/infinity/Navigation';
import Footer from '@/components/infinity/Footer';
import Gallery from '@/components/infinity/Gallery';
import InquirySidebar from '@/components/infinity/InquirySidebar';

const ResidenceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = properties.find((p) => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleInquire = () => {
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F6F3] px-6">
        <p className="font-serif text-4xl text-[#2C2C2C] mb-4">Residence not found</p>
        <p className="text-[#2C2C2C]/60 mb-8">The residence you are seeking is no longer available.</p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-[#2C2C2C] text-white text-xs tracking-[0.3em] hover:bg-[#C9A961]"
        >
          RETURN HOME
        </button>
      </div>
    );
  }

  const others = properties.filter((p) => p.id !== property.id).slice(0, 3);
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates.lng - 0.05},${property.coordinates.lat - 0.03},${property.coordinates.lng + 0.05},${property.coordinates.lat + 0.03}&layer=mapnik&marker=${property.coordinates.lat},${property.coordinates.lng}`;

  return (
    <div
      className="min-h-screen bg-[#F8F6F3]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif !important; font-weight: 400; }
      `}</style>

      <Navigation onInquire={handleInquire} />

      {/* Hero */}
      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

        <div className="absolute top-28 left-6 md:left-12 z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/90 hover:text-[#C9A961] text-xs tracking-[0.3em] transition-colors"
          >
            <ArrowLeft size={14} />
            BACK TO PORTFOLIO
          </Link>
        </div>

        <div className="absolute bottom-12 left-6 md:left-12 right-6 md:right-12 z-10 max-w-[1600px] mx-auto text-white">
          <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-4">
            {property.type.toUpperCase()}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-4 leading-[1.05]">
            {property.name}
          </h1>
          <div className="flex items-center gap-2 text-sm tracking-[0.2em]">
            <MapPin size={14} />
            {property.location.toUpperCase()}
          </div>
        </div>
      </section>

      {/* Two-column layout */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main column */}
          <div className="lg:col-span-8 space-y-20">
            {/* Overview */}
            <section>
              <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— OVERVIEW —</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2C2C2C] leading-tight mb-8">
                {property.description}
              </h2>
              <p className="text-[#2C2C2C]/70 leading-relaxed font-light text-lg max-w-2xl">
                A singular composition of architecture and place, {property.name} is an
                expression of considered restraint. Conceived by {property.architect} in {property.yearBuilt},
                the residence offers {property.area} of refined living set across {property.lotSize}.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#2C2C2C]/10 mt-12">
                <Spec icon={<Bed size={16} />} label="BEDROOMS" value={String(property.bedrooms)} />
                <Spec icon={<Bath size={16} />} label="BATHROOMS" value={String(property.bathrooms)} />
                <Spec icon={<Maximize size={16} />} label="LIVING AREA" value={property.area} />
                <Spec icon={<Compass size={16} />} label="LOT SIZE" value={property.lotSize} />
                <Spec icon={<Calendar size={16} />} label="YEAR BUILT" value={String(property.yearBuilt)} />
                <Spec icon={<User size={16} />} label="ARCHITECT" value={property.architect} />
                <Spec label="REFERENCE" value={`INF-${String(property.id).padStart(4, '0')}`} />
                <Spec label="STATUS" value="Available" highlight />
              </div>
            </section>

            {/* Gallery */}
            <section>
              <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— GALLERY —</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2C2C2C] mb-10">
                A visual essay.
              </h2>
              <Gallery images={property.gallery} alt={property.name} />
            </section>

            {/* Floor plan */}
            <section>
              <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— FLOOR PLAN —</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2C2C2C] mb-10">
                Architecture, drawn.
              </h2>
              <div className="bg-white border border-[#2C2C2C]/10 p-6 md:p-12">
                <img
                  src={property.floorPlan}
                  alt="Floor plan"
                  className="w-full aspect-[16/10] object-cover mb-8"
                />
                <div className="grid sm:grid-cols-3 gap-8 text-center">
                  <div>
                    <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/50 mb-2">GROUND FLOOR</p>
                    <p className="font-serif text-2xl text-[#2C2C2C]">
                      {Math.round(parseInt(property.area.replace(/\D/g, '')) * 0.45).toLocaleString()} sq ft
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/50 mb-2">UPPER LEVELS</p>
                    <p className="font-serif text-2xl text-[#2C2C2C]">
                      {Math.round(parseInt(property.area.replace(/\D/g, '')) * 0.4).toLocaleString()} sq ft
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/50 mb-2">TERRACES</p>
                    <p className="font-serif text-2xl text-[#2C2C2C]">
                      {Math.round(parseInt(property.area.replace(/\D/g, '')) * 0.15).toLocaleString()} sq ft
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Amenities */}
            <section>
              <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— AMENITIES —</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2C2C2C] mb-10">
                The full inventory.
              </h2>
              <div className="grid sm:grid-cols-2 gap-x-8">
                {property.amenities.map((amenity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 py-4 border-b border-[#2C2C2C]/10"
                  >
                    <div className="w-8 h-8 border border-[#C9A961] flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-[#C9A961]" strokeWidth={1.5} />
                    </div>
                    <span className="text-[#2C2C2C] font-light">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Location & map */}
            <section>
              <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— LOCATION —</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2C2C2C] mb-6">
                {property.location}.
              </h2>
              <p className="text-[#2C2C2C]/70 leading-relaxed font-light text-lg mb-10 max-w-3xl">
                {property.neighborhood}
              </p>
              <div className="aspect-[16/9] bg-[#2C2C2C]/5 border border-[#2C2C2C]/10 overflow-hidden relative">
                <iframe
                  title={`${property.name} location map`}
                  src={mapUrl}
                  className="w-full h-full grayscale-[40%]"
                  loading="lazy"
                />
                <div className="absolute bottom-4 right-4 bg-white/95 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-1">COORDINATES</p>
                  <p className="font-mono text-xs text-[#2C2C2C]">
                    {property.coordinates.lat.toFixed(4)}°, {property.coordinates.lng.toFixed(4)}°
                  </p>
                </div>
              </div>
            </section>

            {/* Inquiry anchor */}
            <section id="inquiry" className="lg:hidden">
              <InquirySidebar property={property} />
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 hidden lg:block" id="inquiry">
            <InquirySidebar property={property} />
          </div>
        </div>

        {/* Other residences */}
        <section className="mt-32 pt-20 border-t border-[#2C2C2C]/10">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-4">— FURTHER VIEWING —</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2C2C2C]">
                Other residences.
              </h2>
            </div>
            <Link
              to="/"
              className="text-xs tracking-[0.25em] text-[#2C2C2C] border-b border-[#2C2C2C] hover:text-[#C9A961] hover:border-[#C9A961] pb-1"
            >
              VIEW ENTIRE PORTFOLIO
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {others.map((p) => (
              <Link
                key={p.id}
                to={`/residence/${p.id}`}
                className="group block"
              >
                <div className="aspect-[4/5] overflow-hidden mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-2">
                  {p.type.toUpperCase()}
                </p>
                <h3 className="font-serif text-2xl text-[#2C2C2C] mb-1">{p.name}</h3>
                <p className="text-xs tracking-[0.2em] text-[#2C2C2C]/60">
                  {p.location.toUpperCase()}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

const Spec: React.FC<{
  icon?: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}> = ({ icon, label, value, highlight }) => (
  <div className="bg-[#F8F6F3] p-6">
    <div className="flex items-center gap-2 text-[#2C2C2C]/50 mb-3">
      {icon}
      <span className="text-[10px] tracking-[0.25em]">{label}</span>
    </div>
    <p className={`font-serif text-xl md:text-2xl ${highlight ? 'text-[#C9A961]' : 'text-[#2C2C2C]'}`}>
      {value}
    </p>
  </div>
);

export default ResidenceDetail;
