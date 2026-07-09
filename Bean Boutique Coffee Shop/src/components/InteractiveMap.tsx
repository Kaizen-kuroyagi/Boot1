import React, { useState } from 'react';
import { MapPin, Info, Navigation, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Landmark {
  id: string;
  name: string;
  description: string;
  x: number; // percentage from left
  y: number; // percentage from top
  type: 'cafe' | 'roastery' | 'parking' | 'workshop';
  details: string;
}

const LANDMARKS: Landmark[] = [
  {
    id: 'l1',
    name: 'Bean Boutique Flagship Cafe',
    description: 'Our primary visual brewing bar and slow bar lounge.',
    x: 45,
    y: 52,
    type: 'cafe',
    details: 'Serving our full catalog of single-origin pour-overs and espresso. Open daily 7 AM - 9 PM. Heated garden seating in the back!'
  },
  {
    id: 'l2',
    name: 'The Heritage Roastery Lab',
    description: 'Where the green beans are roasted fresh daily in our vintage copper Probat.',
    x: 25,
    y: 35,
    type: 'roastery',
    details: 'Step inside to smell the warm caramelizing sugars. Public roasting demonstrations every Wednesday and Friday at 4:00 PM.'
  },
  {
    id: 'l3',
    name: 'The Workshop Tasting Room',
    description: 'The location for our cupping masterclasses and brewing clinics.',
    x: 72,
    y: 28,
    type: 'workshop',
    details: 'Equipped with individual pouring stations, refractive TDS meters, and commercial espresso machines for our students.'
  },
  {
    id: 'l4',
    name: 'Complimentary Green Parking Lot',
    description: 'Spacious solar-canopy parking with active EV charging stations.',
    x: 18,
    y: 75,
    type: 'parking',
    details: 'Free 2-hour parking validated with any purchase. Includes 4 level-2 fast EV charging terminals.'
  },
  {
    id: 'l5',
    name: 'Sustainable Green-Bean Vault',
    description: 'Climate-controlled warehouse safeguarding our incoming direct-trade crops.',
    x: 80,
    y: 70,
    type: 'roastery',
    details: 'Kept at precisely 18°C and 60% relative humidity to preserve the volatile aroma organic precursors of green coffees.'
  }
];

export default function InteractiveMap() {
  const [selected, setSelected] = useState<Landmark | null>(LANDMARKS[0]);

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-5 md:p-6 shadow-sm overflow-hidden" id="interactive-map-widget">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-amber-700 text-xs font-semibold uppercase tracking-wider px-2 py-1 bg-amber-50 rounded-md">Interactive Widget</span>
          <h3 className="text-xl font-serif text-stone-800 mt-2 font-semibold">Boutique Campus Map</h3>
          <p className="text-stone-500 text-sm">Explore our physical coffee roasting facilities, tasting patios, and classrooms.</p>
        </div>
        <div className="flex items-center gap-2 text-stone-600 bg-stone-50 border border-stone-100 rounded-lg p-2 text-xs">
          <Navigation className="w-4 h-4 text-amber-700 animate-pulse" />
          <span>Click any hotspot pin to explore facilities</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* The Map Stage */}
        <div className="lg:col-span-2 relative aspect-[16/10] bg-stone-100 border border-stone-200 rounded-xl overflow-hidden shadow-inner select-none">
          {/* Custom Stylized Street Grid Background in SVG */}
          <svg className="absolute inset-0 w-full h-full text-stone-200 opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Roads */}
            <path d="M0 40H1000M0 200H1000M0 380H1000M200 0V500M650 0V500M850 0V500" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
            <path d="M0 40H1000M0 200H1000M0 380H1000M200 0V500M650 0V500M850 0V500" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
            
            {/* Green park zones */}
            <rect x="20" y="60" width="150" height="120" rx="10" fill="#e2e8f0" opacity="0.5" />
            <rect x="680" y="300" width="140" height="70" rx="10" fill="#e2e8f0" opacity="0.5" />
            
            {/* Compass rose */}
            <circle cx="920" cy="80" r="15" stroke="currentColor" strokeWidth="1" />
            <path d="M920 68V92M908 80H932" stroke="currentColor" strokeWidth="1.5" />
            <text x="917" y="62" fontSize="8" fill="#78716c" fontWeight="bold">N</text>
          </svg>

          {/* Park Labels & Grid Decor */}
          <div className="absolute top-16 left-6 text-[10px] font-semibold text-stone-400 tracking-wider uppercase pointer-events-none">Heritage Green Park</div>
          <div className="absolute bottom-24 right-44 text-[10px] font-semibold text-stone-400 tracking-wider uppercase pointer-events-none">River Walk Reserve</div>
          <div className="absolute bottom-4 left-4 text-[10px] font-mono text-stone-400 pointer-events-none">34.0522° N, 118.2437° W</div>

          {/* Interactive Landmark Pins */}
          {LANDMARKS.map((landmark) => {
            const isSelected = selected?.id === landmark.id;
            return (
              <button
                key={landmark.id}
                onClick={() => setSelected(landmark)}
                style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full shadow-md transition-all duration-300 z-10 group ${
                  isSelected 
                    ? 'bg-amber-700 text-white ring-4 ring-amber-700/30 scale-125' 
                    : 'bg-white text-stone-700 hover:bg-stone-50 hover:scale-110 border border-stone-200'
                }`}
                title={landmark.name}
              >
                <MapPin className="w-5 h-5" />
                
                {/* Micro tooltip label on hover */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-stone-900 text-white text-[10px] font-medium rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                  {landmark.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Landmark Details Panel */}
        <div className="flex flex-col justify-between border border-stone-100 bg-stone-50/50 p-5 rounded-xl">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      selected.type === 'cafe' ? 'bg-emerald-100 text-emerald-800' :
                      selected.type === 'roastery' ? 'bg-purple-100 text-purple-800' :
                      selected.type === 'workshop' ? 'bg-blue-100 text-blue-800' : 'bg-stone-200 text-stone-800'
                    }`}>
                      {selected.type}
                    </span>
                    <span className="text-xs text-stone-400 font-mono">ID: {selected.id}</span>
                  </div>
                  <h4 className="font-serif font-semibold text-lg text-stone-800 mb-2 leading-tight">{selected.name}</h4>
                  <p className="text-stone-600 text-sm mb-3 font-medium">{selected.description}</p>
                  <p className="text-stone-500 text-xs bg-white p-3 rounded-lg border border-stone-100 leading-relaxed shadow-sm">
                    {selected.details}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-stone-400" />
                      Physical Campus
                    </span>
                    <span className="font-mono text-amber-700">Validated Zone</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <MapPin className="w-8 h-8 text-stone-300 mb-2" />
                <p className="text-stone-400 text-sm font-medium">Select a landmark pin to examine details.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
