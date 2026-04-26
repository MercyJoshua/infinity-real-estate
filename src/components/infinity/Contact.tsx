import React, { useState } from 'react';
import { Mail, Phone, MapPin, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Acquisition',
    interest: 'No preference',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email) {
      setError('Please provide your name and email.');
      return;
    }
    try {
      await fetch('/api/crm/69ee3e8dc5cd2b6a267eb20d/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          phone: form.phone,
          metadata: {
            inquiryType: form.inquiryType,
            interest: form.interest,
            message: form.message,
          },
        }),
      });
    } catch {
      // Silently ignore network errors but still confirm
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#F8F6F3]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-[#C9A961] text-xs tracking-[0.5em] mb-6">— INQUIRE —</p>
            <h2 className="font-serif text-[#2C2C2C] text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
              Begin a private conversation.
            </h2>
            <p className="text-[#2C2C2C]/70 font-light leading-relaxed mb-12">
              Whether you are seeking a residence or considering placing one with us, our
              principals respond personally to every inquiry.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:concierge@infinity.living"
                className="flex items-center gap-4 text-[#2C2C2C] hover:text-[#C9A961] transition-colors group"
              >
                <div className="w-12 h-12 border border-[#2C2C2C]/20 flex items-center justify-center group-hover:border-[#C9A961]">
                  <Mail size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/50 mb-1">EMAIL</p>
                  <p className="font-light">concierge@infinity.living</p>
                </div>
              </a>
              <a
                href="tel:+13105550100"
                className="flex items-center gap-4 text-[#2C2C2C] hover:text-[#C9A961] transition-colors group"
              >
                <div className="w-12 h-12 border border-[#2C2C2C]/20 flex items-center justify-center group-hover:border-[#C9A961]">
                  <Phone size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/50 mb-1">TELEPHONE</p>
                  <p className="font-light">+1 (310) 555-0100</p>
                </div>
              </a>
              <div className="flex items-center gap-4 text-[#2C2C2C]">
                <div className="w-12 h-12 border border-[#2C2C2C]/20 flex items-center justify-center">
                  <MapPin size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/50 mb-1">ATELIER</p>
                  <p className="font-light">14 Rue Cambon · Paris · Los Angeles</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 border border-[#2C2C2C]/10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 rounded-full bg-[#C9A961]/10 flex items-center justify-center mb-6">
                  <Check size={28} className="text-[#C9A961]" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-3xl text-[#2C2C2C] mb-4">Thank you.</h3>
                <p className="text-[#2C2C2C]/60 font-light max-w-sm">
                  Your inquiry has been received. A principal will reach out within one business
                  day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Field
                    label="NAME"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                  />
                  <Field
                    label="EMAIL"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                </div>
                <Field
                  label="PHONE"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />

                <div>
                  <label className="block text-[10px] tracking-[0.3em] text-[#2C2C2C]/60 mb-3">
                    INQUIRY TYPE
                  </label>
                  <select
                    value={form.inquiryType}
                    onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-[#2C2C2C] focus:outline-none focus:border-[#C9A961] font-light"
                  >
                    <option>Acquisition</option>
                    <option>Sell a Residence</option>
                    <option>Architectural Consultation</option>
                    <option>General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.3em] text-[#2C2C2C]/60 mb-3">
                    PROPERTY INTEREST
                  </label>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-[#2C2C2C] focus:outline-none focus:border-[#C9A961] font-light"
                  >
                    <option>No preference</option>
                    <option>Oceanfront</option>
                    <option>Mountain</option>
                    <option>Urban Penthouse</option>
                    <option>Tropical Retreat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.3em] text-[#2C2C2C]/60 mb-3">
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-[#2C2C2C] focus:outline-none focus:border-[#C9A961] font-light resize-none"
                    placeholder="Tell us about your vision..."
                  />
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button
                  type="submit"
                  className="w-full mt-4 px-8 py-4 bg-[#2C2C2C] text-white text-xs tracking-[0.3em] hover:bg-[#C9A961] transition-colors duration-300"
                >
                  SUBMIT INQUIRY
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Field: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}> = ({ label, value, onChange, type = 'text' }) => (
  <div>
    <label className="block text-[10px] tracking-[0.3em] text-[#2C2C2C]/60 mb-3">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-[#2C2C2C] focus:outline-none focus:border-[#C9A961] font-light"
    />
  </div>
);

export default Contact;
