export interface Property {
  id: number;
  name: string;
  location: string;
  type: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  description: string;
  gallery: string[];
  floorPlan: string;
  amenities: string[];
  neighborhood: string;
  yearBuilt: number;
  architect: string;
  lotSize: string;
  coordinates: { lat: number; lng: number };
}

const galleryPool = [
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=85',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85',
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=85',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=85',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1600&q=85',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=85',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=85',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=85',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=85',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=85',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1600&q=85',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=85',
];

const baseAmenities = [
  'Infinity Edge Pool',
  'Private Spa & Sauna',
  'Wine Cellar (1,200+ bottles)',
  'Home Cinema',
  'Chef\'s Kitchen',
  'Dedicated Staff Quarters',
  'Smart Home Automation',
  'Climate-Controlled Garage',
  'Private Gym',
  'Library & Study',
  'Outdoor Kitchen',
  'Guest House',
];

function buildGallery(primary: string, seed: number): string[] {
  const out = [primary];
  for (let i = 1; i < 6; i++) {
    out.push(galleryPool[(seed + i * 3) % galleryPool.length]);
  }
  return out;
}

const raw: Omit<Property, 'gallery' | 'floorPlan' | 'amenities' | 'neighborhood' | 'yearBuilt' | 'architect' | 'lotSize' | 'coordinates'>[] = [
  { id: 1, name: 'Villa Aurora', location: 'Malibu, California', type: 'Oceanfront Estate', price: '$24,500,000', bedrooms: 6, bathrooms: 8, area: '12,400 sq ft', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=85', description: 'Cliffside modernist masterpiece with infinity pool overlooking the Pacific.' },
  { id: 2, name: 'Casa Sereno', location: 'Tulum, Mexico', type: 'Jungle Retreat', price: '$8,900,000', bedrooms: 5, bathrooms: 6, area: '8,200 sq ft', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85', description: 'Architectural sanctuary where polished concrete meets tropical canopy.' },
  { id: 3, name: 'The Glasshouse', location: 'Aspen, Colorado', type: 'Mountain Residence', price: '$32,000,000', bedrooms: 7, bathrooms: 9, area: '15,800 sq ft', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85', description: 'Floor-to-ceiling glass framing alpine views in every direction.' },
  { id: 4, name: 'Maison Lumière', location: 'Saint-Tropez, France', type: 'Mediterranean Villa', price: '€18,500,000', bedrooms: 6, bathrooms: 7, area: '10,600 sq ft', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=85', description: 'Timeless Provençal estate with private vineyard and sea terraces.' },
  { id: 5, name: 'Sky Penthouse', location: 'Manhattan, New York', type: 'Penthouse', price: '$42,000,000', bedrooms: 5, bathrooms: 6, area: '9,400 sq ft', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=85', description: 'Tri-level penthouse crowning Billionaires\' Row with 360° city views.' },
  { id: 6, name: 'Villa Onda', location: 'Mykonos, Greece', type: 'Cycladic Estate', price: '€12,200,000', bedrooms: 8, bathrooms: 10, area: '11,000 sq ft', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1600&q=85', description: 'Whitewashed sanctuary cascading toward the Aegean horizon.' },
  { id: 7, name: 'The Ridge', location: 'Hamptons, New York', type: 'Beachfront Estate', price: '$28,750,000', bedrooms: 7, bathrooms: 8, area: '13,200 sq ft', image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=85', description: 'Cedar-clad sanctuary on a private dune above the Atlantic.' },
  { id: 8, name: 'Sakura House', location: 'Kyoto, Japan', type: 'Heritage Residence', price: '$11,400,000', bedrooms: 4, bathrooms: 5, area: '7,800 sq ft', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=85', description: 'Minimalist retreat blending traditional craft with modern serenity.' },
  { id: 9, name: 'Dune Atelier', location: 'Dubai, UAE', type: 'Desert Villa', price: '$36,500,000', bedrooms: 9, bathrooms: 11, area: '18,000 sq ft', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85', description: 'Sculptural desert villa carved into the dunes outside the city.' },
];

const meta: Record<number, { architect: string; year: number; lot: string; neighborhood: string; coords: { lat: number; lng: number } }> = {
  1: { architect: 'Studio MK27', year: 2021, lot: '2.4 acres', neighborhood: 'Set along the celebrated Carbon Beach, Villa Aurora occupies one of the last undeveloped bluffs in Malibu — a region prized by collectors for its blend of Pacific seclusion, A-list neighbors, and ten-minute access to the Getty Villa.', coords: { lat: 34.0259, lng: -118.7798 } },
  2: { architect: 'Tatiana Bilbao', year: 2020, lot: '1.1 acres', neighborhood: 'Hidden within the Sian Ka\'an biosphere, the residence sits between cenote-fed jungle and the Caribbean. Tulum\'s design district, beach clubs, and Mayan ruins are minutes away by private path.', coords: { lat: 20.2114, lng: -87.4654 } },
  3: { architect: 'Olson Kundig', year: 2022, lot: '6.8 acres', neighborhood: 'Perched on Red Mountain with unobstructed views of the Maroon Bells, the residence is moments from downtown Aspen, the Aspen Art Museum, and the private gondola of the Aspen Mountain Club.', coords: { lat: 39.1911, lng: -106.8175 } },
  4: { architect: 'Jean-Michel Wilmotte', year: 2019, lot: '3.2 hectares', neighborhood: 'On the coveted Route des Salins, the estate enjoys quiet privacy moments from Pampelonne Beach, Place des Lices, and the private heliport of La Réserve.', coords: { lat: 43.2727, lng: 6.6407 } },
  5: { architect: 'Robert A.M. Stern', year: 2023, lot: 'N/A — Tri-level penthouse', neighborhood: 'Crowning a landmark tower on Billionaires\' Row, the residence overlooks Central Park with Carnegie Hall, Bergdorf Goodman, and the Plaza all within four blocks.', coords: { lat: 40.7648, lng: -73.9808 } },
  6: { architect: 'K-Studio Athens', year: 2021, lot: '1.8 hectares', neighborhood: 'Above the protected cove of Agios Lazaros, the villa sits ten minutes from Mykonos Town and Nammos at Psarou — yet feels worlds away on its private cliff.', coords: { lat: 37.4054, lng: 25.3289 } },
  7: { architect: 'Norman Jaffe', year: 2018, lot: '4.6 acres', neighborhood: 'On Further Lane in East Hampton, the estate offers oceanfront privacy minutes from Main Beach, Maidstone Club, and the boutiques of Newtown Lane.', coords: { lat: 40.9634, lng: -72.1848 } },
  8: { architect: 'Kengo Kuma', year: 2020, lot: '0.6 acres', neighborhood: 'In the historic Higashiyama district, the residence is steps from Kiyomizu-dera, the Philosopher\'s Path, and Kyoto\'s most refined kaiseki houses.', coords: { lat: 35.0036, lng: 135.7782 } },
  9: { architect: 'Foster + Partners', year: 2023, lot: '12 acres', neighborhood: 'Within the gated Al Barari conservancy, the residence offers pure desert privacy fifteen minutes from Downtown Dubai, Burj Khalifa, and DIFC.', coords: { lat: 25.0590, lng: 55.2667 } },
};

const amenityVariants: string[][] = [
  baseAmenities,
  ['Cenote Plunge Pool', 'Yoga Pavilion', 'Open-Air Cinema', 'Outdoor Kitchen', 'Meditation Garden', 'Staff Quarters', 'Smart Home Automation', 'Wine Cellar', 'Private Beach Path', 'Tropical Hardwood Decks'],
  ['Heated Indoor Pool', 'Ski-in/Ski-out Access', 'Private Wellness Spa', 'Wine Cellar (1,500+ bottles)', 'Home Cinema', 'Boot Room with Heated Floors', 'Garage for 6 Vehicles', 'Mountain Helipad', 'Smart Home System', 'Library'],
  ['Private Vineyard', 'Saltwater Pool', 'Olive Grove', 'Pool House & Pavilion', 'Wine Cave', 'Petanque Court', 'Outdoor Kitchen', 'Guest Cottage', 'Garden Folly', 'Staff Apartment'],
  ['Private Elevator', '360° Wraparound Terrace', 'Rooftop Pool & Spa', 'Private Cinema', 'Wine Vault', 'Catering Kitchen', 'Service Entrance', 'Smart Home Integration', 'Concierge Floor Access', 'Two Primary Suites'],
  ['Cliffside Infinity Pool', 'Hammam', 'Private Beach Access', 'Outdoor Cinema', 'Pool House', 'Staff Quarters', 'Yacht Mooring', 'Wine Cellar', 'Garden Pavilion', 'Helipad'],
  ['Oceanfront Pool', 'Tennis Court', 'Pool House', 'Wine Cellar', 'Home Cinema', 'Private Gym & Spa', 'Garage for 8 Vehicles', 'Pickleball Court', 'Guest Cottages (2)', 'Beach Pavilion'],
  ['Traditional Onsen', 'Tea Pavilion', 'Zen Rock Garden', 'Tatami Library', 'Sake Cellar', 'Tsubo-Niwa Courtyard', 'Smart Climate Control', 'Heated Stone Floors', 'Bamboo Grove', 'Guest Suite'],
  ['Private Oasis Pool', 'Date Palm Grove', 'Falconry Mews', 'Majlis Pavilion', 'Cinema & Hookah Lounge', 'Spa & Hammam', 'Climate-Controlled Garage (12)', 'Helipad', 'Staff Wing', 'Private Stables'],
];

const floorPlans = [
  'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1600&q=85',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=85',
];

export const properties: Property[] = raw.map((p, i) => ({
  ...p,
  gallery: buildGallery(p.image, i),
  floorPlan: floorPlans[i % floorPlans.length],
  amenities: amenityVariants[i] || baseAmenities,
  neighborhood: meta[p.id].neighborhood,
  yearBuilt: meta[p.id].year,
  architect: meta[p.id].architect,
  lotSize: meta[p.id].lot,
  coordinates: meta[p.id].coords,
}));

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Eleanor Whitfield',
    role: 'Private Collector',
    quote:
      'Infinity transformed our search into an experience. They understood not just what we wanted, but how we wanted to live.',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Founder, Veridian Capital',
    quote:
      'Every detail was anticipated. From first viewing to final keys, the process was as refined as the residences themselves.',
  },
  {
    id: 3,
    name: 'Sophia Laurent',
    role: 'Architect & Author',
    quote:
      'A rare agency that treats homes as art. Their portfolio is curated with genuine reverence for design.',
  },
];
