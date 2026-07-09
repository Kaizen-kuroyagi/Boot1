import React, { useState } from 'react';
import { ShoppingCart, HelpCircle, BookOpen, Clock, Activity, CheckCircle, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EQUIPMENT } from '../data';
import { Equipment } from '../types';

interface BrewingEquipmentProps {
  onAddToCart: (item: any) => void;
}

export default function BrewingEquipment({ onAddToCart }: BrewingEquipmentProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedGuide, setSelectedGuide] = useState<Equipment | null>(null);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(EQUIPMENT.map((e) => e.category)))];

  const filteredEquipment = EQUIPMENT.filter(
    (e) => activeCategory === 'All' || e.category === activeCategory
  );

  const triggerAddToCart = (item: Equipment) => {
    onAddToCart({
      id: `${item.id}-default`,
      itemType: 'equipment',
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
    });

    setShowNotification(item.name);
    setTimeout(() => {
      setShowNotification(null);
    }, 2500);
  };

  return (
    <div className="space-y-8 pb-16" id="brewing-equipment-view">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest font-mono">
          Handcrafted Gear
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
          Professional Brewing Equipment
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Select premium, barista-grade hardware tested and recommended by our roastery lab. Elevate your domestic brewing physics with detailed usage guides.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 justify-center bg-white border border-stone-200/80 p-3 rounded-2xl max-w-fit mx-auto shadow-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-amber-800 text-white shadow-sm'
                : 'bg-transparent text-stone-600 hover:text-stone-900 hover:bg-stone-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipment.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden flex flex-col justify-between hover:border-amber-700/10 hover:shadow-md transition-all duration-300"
          >
            {/* Image Stage */}
            <div className="relative aspect-4/3 overflow-hidden border-b border-stone-100 bg-stone-50 group">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-stone-950/85 text-amber-400 text-xs font-mono font-bold tracking-widest px-3 py-1.5 rounded-lg">
                ${item.price.toFixed(2)}
              </span>

              {/* Difficulty Overlay Tag */}
              <span className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                item.difficulty === 'Beginner' ? 'bg-emerald-100/90 text-emerald-800' :
                item.difficulty === 'Intermediate' ? 'bg-amber-100/90 text-amber-800' :
                'bg-red-100/90 text-red-800'
              }`}>
                {item.difficulty}
              </span>
            </div>

            {/* Description Copy */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-bold text-stone-400 font-mono tracking-wider block uppercase mb-1">
                  {item.category}
                </span>
                <h3 className="text-lg font-serif font-semibold text-stone-800 leading-snug">
                  {item.name}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>

              {/* Info chips */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-stone-500 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  <span>Brew: {item.brewingTime}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-stone-400" />
                  <span>{item.difficulty} Guide</span>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="p-4 border-t border-stone-100 bg-stone-50/50 flex gap-3">
              <button
                onClick={() => setSelectedGuide(item)}
                className="flex-1 border border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50 text-stone-700 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-stone-500" />
                <span>Brewing Guide</span>
              </button>

              <button
                onClick={() => triggerAddToCart(item)}
                className="bg-amber-800 hover:bg-amber-950 text-white py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Guide Slide-out Modal Drawer */}
      <AnimatePresence>
        {selectedGuide && (
          <div className="fixed inset-0 bg-stone-950/80 flex items-center justify-center p-4 z-50 overflow-y-auto" id="brewing-guide-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#fdfbf7] max-w-lg w-full rounded-3xl border border-stone-200 p-6 relative overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedGuide(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                title="Close Guide"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4">
                <span className="text-[10px] font-bold text-amber-800 font-mono tracking-widest uppercase block">
                  {selectedGuide.category} / DIFFICULTY: {selectedGuide.difficulty}
                </span>
                <h3 className="text-2xl font-serif font-bold text-stone-800 leading-snug">
                  {selectedGuide.name} Brewing Guide
                </h3>
                
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-stone-100">
                  <img
                    src={selectedGuide.image}
                    alt={selectedGuide.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-stone-700 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-amber-700" />
                    Step-by-Step Lab Guidelines
                  </h4>
                  <ol className="space-y-2 text-stone-600 text-xs leading-relaxed pl-4 list-decimal">
                    {selectedGuide.usageTips.map((tip, idx) => (
                      <li key={idx} className="pl-1">
                        {tip}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-stone-50 border border-stone-100 p-3.5 rounded-xl text-[11px] text-stone-500 leading-relaxed font-mono">
                  💡 **Lab Pro-Tip:** Clean, pure water has a massive impact. Always brew using filtered water with a TDS (Total Dissolved Solids) count between 75 and 150 ppm for optimal sweetness extraction.
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <div className="fixed bottom-6 right-6 z-50">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-stone-900 text-white p-4 rounded-xl shadow-lg border border-stone-800 flex items-center gap-3 text-xs"
            >
              <CheckCircle className="w-5 h-5 text-emerald-500 stroke-[2.5]" />
              <div>
                <span className="font-semibold block">{showNotification}</span>
                <span className="text-stone-400">Successfully added to your gear cart!</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
