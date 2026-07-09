import React, { useState } from 'react';
import { Search, Eye, ShoppingCart, Star, CheckCircle, Flame, Filter, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COFFEES } from '../data';
import { Coffee } from '../types';
import TastingProfileRadar from './TastingProfileRadar';
import RatingSystem from './RatingSystem';

interface CoffeeSelectionProps {
  onAddToCart: (item: any) => void;
}

export default function CoffeeSelection({ onAddToCart }: CoffeeSelectionProps) {
  const [coffees, setCoffees] = useState<Coffee[]>(COFFEES);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRoastFilter, setActiveRoastFilter] = useState<'All' | 'Light' | 'Medium' | 'Dark'>('All');
  const [selectedGrinds, setSelectedGrinds] = useState<Record<string, string>>({});
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Filter and search logic
  const filteredCoffees = coffees.filter((coffee) => {
    const matchesRoast = activeRoastFilter === 'All' || coffee.roastLevel === activeRoastFilter;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      coffee.name.toLowerCase().includes(searchLower) ||
      coffee.origin.toLowerCase().includes(searchLower) ||
      coffee.description.toLowerCase().includes(searchLower) ||
      coffee.notes.some((note) => note.toLowerCase().includes(searchLower));

    return matchesRoast && matchesSearch;
  });

  const handleGrindChange = (id: string, grind: string) => {
    setSelectedGrinds({ ...selectedGrinds, [id]: grind });
  };

  const triggerAddToCart = (coffee: Coffee) => {
    const selectedGrind = selectedGrinds[coffee.id] || 'Whole Bean';
    onAddToCart({
      id: `${coffee.id}-${selectedGrind.toLowerCase().replace(/\s+/g, '_')}`,
      itemType: 'coffee',
      name: coffee.name,
      price: coffee.price,
      quantity: 1,
      image: coffee.image,
      detail: selectedGrind
    });

    setShowNotification(coffee.name);
    setTimeout(() => {
      setShowNotification(null);
    }, 2500);
  };

  const handleRatingUpdateInCollection = (id: string, newAvgRating: number, updatedReviews: any[]) => {
    setCoffees(
      coffees.map((c) => {
        if (c.id === id) {
          return {
            ...c,
            rating: newAvgRating,
            reviews: updatedReviews
          };
        }
        return c;
      })
    );
  };

  // Helper to dynamically highlight matching text search queries
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <span key={i} className="search-highlight">
              {part}
            </span>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div className="space-y-8 pb-16" id="coffee-selection-view">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest font-mono">
          The Craft Catalog
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
          Signature Blends & Single-Origins
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Each batch is meticulously micro-roasted on our copper Probat to bring out the volatile fruit acids, floral aromatics, and deep chocolaty body unique to its origin.
        </p>
      </div>

      {/* Control Console (Search & Filter) */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 md:p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Animated Text Search (Plugin 1) */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-stone-400" />
          <input
            type="text"
            placeholder="Search beans, origins, tasting notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-amber-800 focus:bg-white transition-all font-medium"
          />
          {searchQuery && (
            <span className="absolute right-3.5 top-3 text-[10px] font-mono text-stone-400 bg-stone-200/50 px-2 py-1 rounded-md">
              Matches highlighted
            </span>
          )}
        </div>

        {/* Roast level filter */}
        <div className="md:col-span-2 flex flex-wrap gap-2 justify-end">
          {(['All', 'Light', 'Medium', 'Dark'] as const).map((roast) => (
            <button
              key={roast}
              onClick={() => setActiveRoastFilter(roast)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all uppercase tracking-wider border cursor-pointer ${
                activeRoastFilter === roast
                  ? 'bg-amber-800 border-amber-800 text-white shadow-sm'
                  : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
              }`}
            >
              {roast === 'All' ? 'All Roasts' : `${roast} Roast`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Catalog */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredCoffees.map((coffee) => (
            <motion.div
              key={coffee.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Core Info Row */}
              <div className="p-5 md:p-6 flex flex-col md:flex-row gap-6">
                {/* Visual Thumbnail */}
                <div className="w-full md:w-1/3 aspect-square rounded-xl overflow-hidden border border-stone-100 shrink-0 relative">
                  <img
                    src={coffee.image}
                    alt={coffee.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2 left-2 bg-stone-950/85 text-amber-400 text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-md uppercase">
                    ${coffee.price.toFixed(2)} / bag
                  </span>
                </div>

                {/* Listing Copy */}
                <div className="flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 font-mono tracking-wider block uppercase mb-1">
                      {highlightText(coffee.origin, searchQuery)}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-stone-800 leading-snug">
                      {highlightText(coffee.name, searchQuery)}
                    </h3>
                    <p className="text-stone-500 text-xs leading-relaxed mt-2">
                      {highlightText(coffee.description, searchQuery)}
                    </p>
                  </div>

                  {/* Tasting Note Bubble Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {coffee.notes.map((note) => (
                      <span
                        key={note}
                        className="bg-stone-50 border border-stone-200/50 text-stone-600 text-[10px] px-2 py-0.5 rounded-md font-medium"
                      >
                        {highlightText(note, searchQuery)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Multi-plugin interactive panels (Sensory Spectrum & Ratings System) */}
              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-stone-100 p-5 md:p-6 gap-6 bg-stone-50/20">
                {/* Sensory Spectrum Bar Chart (Plugin 2) */}
                <TastingProfileRadar profile={coffee.tastingProfile} roastLabel={coffee.roastLevel} />

                {/* Ratings System and Comment Log */}
                <RatingSystem
                  itemId={coffee.id}
                  initialReviews={coffee.reviews}
                  initialRating={coffee.rating}
                  onRatingUpdate={(newAvg, updatedRev) => handleRatingUpdateInCollection(coffee.id, newAvg, updatedRev)}
                />
              </div>

              {/* Actions Footer */}
              <div className="border-t border-stone-100 p-4 md:px-6 bg-stone-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Grind custom selector */}
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <label htmlFor={`grind-select-${coffee.id}`} className="text-xs font-semibold text-stone-600 font-mono shrink-0">Grind Profile:</label>
                  <select
                    id={`grind-select-${coffee.id}`}
                    value={selectedGrinds[coffee.id] || 'Whole Bean'}
                    onChange={(e) => handleGrindChange(coffee.id, e.target.value)}
                    className="bg-white border border-stone-200 text-xs rounded-lg p-1.5 focus:outline-none focus:border-amber-800 text-stone-700 font-medium"
                  >
                    <option value="Whole Bean">Whole Bean</option>
                    <option value="Coarse (French Press)">Coarse (French Press)</option>
                    <option value="Medium (Drip)">Medium (Drip)</option>
                    <option value="Fine (Espresso)">Fine (Espresso)</option>
                  </select>
                </div>

                {/* Add To Cart Trigger */}
                <button
                  onClick={() => triggerAddToCart(coffee)}
                  className="w-full sm:w-auto bg-amber-800 hover:bg-amber-950 text-white font-semibold py-2 px-5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add Fresh Bag</span>
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredCoffees.length === 0 && (
          <div className="col-span-full py-16 text-center text-stone-400 bg-white border border-stone-100 rounded-2xl">
            <SlidersHorizontal className="w-8 h-8 text-stone-300 mx-auto mb-2" />
            <p className="text-sm font-medium">No coffee matches your filter options or search parameters.</p>
          </div>
        )}
      </div>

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
                <span className="text-stone-400">Added to your shopping cart!</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
