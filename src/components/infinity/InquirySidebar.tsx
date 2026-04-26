import React, { useState } from 'react';
import { Calendar, Mail, Phone, Check } from 'lucide-react';
import { Property } from './data';

const InquirySidebar: React.FC<{ property: Property }> = ({ property }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', message: '' });
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email) {
      setError('Name and email are required.');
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
            source: 'residence-detail',
            property: property.name,
            propertyId: property.id,
            preferredViewing: form.date,
            message: form.message,
          },
        }),
      });
    } catch {}
    setDone(true);
  };

  return (
    <aside className="lg:sticky lg:top-28 bg-white border border-[#2C2C2C]/10 p-8">
      <p className="text-[10px] tracking-[0.3em] text-[#C9A961] mb-2">GUIDE PRICE</p>
      <p className="font-serif text-3xl text-[#2C2C2C] mb-6">{property.price}</p>

      <div className="grid grid-cols-3 gap-3 pb-6 border-b border-[#2C2C2C]/10 mb-6 text-center">
        <div>
          <p className="font-serif text-xl text-[#2C2C2C]">{property.bedrooms}</p>
          <p className="text-[9px] tracking-[0.2em] text-[#2C2C2C]/50">BEDS</p>
        </div>
        <div>
          <p className="font-serif text-xl text-[#2C2C2C]">{property.bathrooms}</p>
          <p className="text-[9px] tracking-[0.2em] text-[#2C2C2C]/50">BATHS</p>
        </div>
        <div>
          <p className="font-serif text-xl text-[#2C2C2C]">{property.area.split(' ')[0]}</p>
          <p className="text-[9px] tracking-[0.2em] text-[#2C2C2C]/50">SQ FT</p>
        </div>
      </div>

      {done ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 rounded-full bg-[#C9A961]/10 flex items-center justify-center mx-auto mb-4">
            <Check size={20} className="text-[#C9A961]" strokeWidth={1.5} />
          </div>
          <p className="font-serif text-xl text-[#2C2C2C] mb-2">Inquiry received</p>
          <p className="text-sm text-[#2C2C2C]/60 font-light">
            A principal will contact you within one business day.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <p className="text-[10px] tracking-[0.3em] text-[#2C2C2C]/60 mb-2">
            REQUEST PRIVATE VIEWING
          </p>
          <input
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-sm focus:outline-none focus:border-[#C9A961] font-light"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-sm focus:outline-none focus:border-[#C9A961] font-light"
          />
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-sm focus:outline-none focus:border-[#C9A961] font-light"
          />
          <div className="relative">
            <Calendar
              size={14}
              className="absolute right-0 top-3 text-[#2C2C2C]/40 pointer-events-none"
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-sm focus:outline-none focus:border-[#C9A961] font-light text-[#2C2C2C]/70"
            />
          </div>
          <textarea
            rows={3}
            placeholder="Message (optional)"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-2 text-sm focus:outline-none focus:border-[#C9A961] font-light resize-none"
          />
          {error && <p className="text-red-600 text-xs">{error}</p>}
          <button
            type="submit"
            className="w-full mt-4 px-6 py-4 bg-[#2C2C2C] text-white text-xs tracking-[0.3em] hover:bg-[#C9A961] transition-colors"
          >
            REQUEST VIEWING
          </button>
        </form>
      )}

      <div className="mt-6 pt-6 border-t border-[#2C2C2C]/10 space-y-3">
        <a
          href="mailto:concierge@infinity.living"
          className="flex items-center gap-3 text-xs text-[#2C2C2C]/70 hover:text-[#C9A961]"
        >
          <Mail size={14} strokeWidth={1.5} />
          concierge@infinity.living
        </a>
        <a
          href="tel:+13105550100"
          className="flex items-center gap-3 text-xs text-[#2C2C2C]/70 hover:text-[#C9A961]"
        >
          <Phone size={14} strokeWidth={1.5} />
          +1 (310) 555-0100
        </a>
      </div>
    </aside>
  );
};

export default InquirySidebar;
