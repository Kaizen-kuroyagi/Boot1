import React, { useState } from 'react';
import { Award, Check, Sparkles, Sliders, ShoppingCart, HelpCircle, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SUBSCRIPTIONS } from '../data';
import { SubscriptionLevel } from '../types';

interface SpecialOffersProps {
  onAddToCart: (item: any) => void;
}

export default function SpecialOffers({ onAddToCart }: SpecialOffersProps) {
  const [selectedTier, setSelectedTier] = useState<string>('sub2');
  
  // Interactive Configurator State
  const [grind, setGrind] = useState('Whole Bean');
  const [bagSize, setBagSize] = useState('250g');
  const [frequency, setFrequency] = useState('Bi-Weekly');
  const [roast, setRoast] = useState('Roaster\'s Choice');
  const [successMsg, setSuccessMsg] = useState(false);

  // Dynamic price calculation
  const calculatePrice = () => {
    let basePrice = 16.00; // Base 250g monthly price
    
    // Bag Size multiplier
    if (bagSize === '500g') basePrice += 12.00;
    if (bagSize === '1kg') basePrice += 26.00;

    // Roast premium
    if (roast === 'Rare Estate Micro-Lots') basePrice += 6.00;

    // Frequency factor
    let frequencyMultiplier = 1;
    if (frequency === 'Weekly') frequencyMultiplier = 4;
    if (frequency === 'Bi-Weekly') frequencyMultiplier = 2;
    if (frequency === 'Monthly') frequencyMultiplier = 1;
    if (frequency === 'Quarterly') frequencyMultiplier = 0.33;

    return Number((basePrice * frequencyMultiplier).toFixed(2));
  };

  const currentConfigPrice = calculatePrice();

  const handleAddPresetSubscriptionToCart = (tier: SubscriptionLevel) => {
    onAddToCart({
      id: `${tier.id}-${tier.name.toLowerCase().replace(/\s+/g, '_')}`,
      itemType: 'coffee',
      name: `${tier.name} Subscription`,
      price: tier.price,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=400&q=80',
      detail: `${tier.frequency} Delivery`
    });

    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2500);
  };

  const handleAddCustomSubscriptionToCart = () => {
    onAddToCart({
      id: `custom-sub-${Date.now()}`,
      itemType: 'coffee',
      name: 'Custom Craft Subscription',
      price: currentConfigPrice,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80',
      detail: `${bagSize} bag, ${grind}, ${frequency} delivery (${roast})`
    });

    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2500);
  };

  return (
    <div className="space-y-12 pb-16" id="special-offers-view">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest font-mono">
          Delivery Club & Promos
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
          Subscriptions & Special Offers
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Unlock fresh micro-lots roasted on demand. Choose a curated preset subscription tier or customize your bag size, grind styles, and delivery schedules below.
        </p>
      </div>

      {/* Promos Highlight Banner */}
      <section className="bg-amber-950 text-[#fdfbf7] p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-md grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Decorative background coffee ring */}
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full border-4 border-amber-900/40" />

        <div className="md:col-span-2 space-y-2 relative z-10">
          <span className="bg-amber-500 text-stone-950 font-bold font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md">Active Boutique Promo</span>
          <h3 className="text-2xl font-serif font-bold">The Roastery Lab Bundle Deal</h3>
          <p className="text-stone-200 text-xs leading-relaxed max-w-lg">
            Add any **ceramic pour-over dripper** and any **single-origin coffee** bag to your cart. Apply your first-time user coupon **BEANWELCOME** at checkout to redeem an extra 10% discount!
          </p>
        </div>

        <div className="bg-amber-900/50 border border-amber-800/80 p-4 rounded-2xl text-center flex flex-col items-center justify-center space-y-1 relative z-10">
          <span className="text-[9px] text-amber-300 font-bold uppercase tracking-widest block font-mono">First-Time Checkout Code</span>
          <span className="font-mono text-lg font-bold tracking-wider text-amber-400">BEANWELCOME</span>
          <span className="text-[10px] text-stone-300 font-medium">Saves 10% off your grand total</span>
        </div>
      </section>

      {/* Preset Subscriptions Segment */}
      <section className="space-y-6">
        <h3 className="font-serif font-semibold text-stone-800 text-xl text-center">Curated Club Subscription Tiers</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBSCRIPTIONS.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedTier(tier.id)}
                className={`bg-white border rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 relative ${
                  isSelected
                    ? 'border-amber-800 ring-4 ring-amber-700/10 scale-[1.02] shadow-md'
                    : 'border-stone-200/80 hover:border-stone-300 shadow-2xs'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-800 text-[#fdfbf7] text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1 rounded-full shadow-xs flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Barista Choice
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold font-mono text-stone-400 uppercase">{tier.frequency} Delivery</span>
                    <h4 className="text-lg font-serif font-bold text-stone-800 mt-1">{tier.name}</h4>
                    <p className="text-stone-500 text-xs mt-1.5 leading-relaxed">{tier.description}</p>
                  </div>

                  <div className="border-t border-stone-100 pt-4 flex items-baseline gap-1">
                    <span className="text-2xl font-serif font-bold text-amber-800">${tier.price.toFixed(2)}</span>
                    <span className="text-stone-400 text-xs font-mono">/ dispatch</span>
                  </div>

                  {/* benefits */}
                  <ul className="space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-600 leading-relaxed">
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-stone-50 mt-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddPresetSubscriptionToCart(tier);
                    }}
                    className={`w-full font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                      isSelected
                        ? 'bg-amber-800 text-white hover:bg-amber-950 shadow-sm'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Select {tier.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Subscription Builder Widget */}
      <section className="bg-white border border-stone-200/80 p-5 md:p-6 rounded-2xl shadow-sm max-w-3xl mx-auto" id="subscription-builder-widget">
        <div className="flex items-center gap-2 mb-4">
          <Sliders className="w-5 h-5 text-amber-700" />
          <h3 className="font-serif font-semibold text-stone-800 text-lg">Custom Subscription Configurator</h3>
        </div>
        <p className="text-stone-500 text-xs mb-6 leading-relaxed">
          Fine-tune every metric of your regular fresh delivery. Price adjusts in real-time based on bag size weight, shipping frequency, and special estate roasts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Config Controls */}
          <div className="space-y-4">
            <div>
              <span className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider font-mono mb-2">1. Select Bean Grind</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Whole Bean', 'Chemex Coarse', 'Drip Medium', 'Espresso Fine'].map((g) => (
                  <button
                    key={g}
                    onClick={() => setGrind(g)}
                    className={`py-2 px-3 rounded-lg border text-left transition-colors font-semibold cursor-pointer ${
                      grind === g
                        ? 'border-amber-800 bg-amber-50 text-amber-800'
                        : 'border-stone-200 hover:border-stone-300 bg-white text-stone-700'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider font-mono mb-2">2. Bag Net Weight</span>
              <div className="flex gap-2 text-xs">
                {['250g', '500g', '1kg'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setBagSize(size)}
                    className={`flex-1 py-2 rounded-lg border text-center transition-colors font-bold cursor-pointer ${
                      bagSize === size
                        ? 'border-amber-800 bg-amber-50 text-amber-800'
                        : 'border-stone-200 hover:border-stone-300 bg-white text-stone-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider font-mono mb-2">3. Roast Category Selection</span>
              <select
                value={roast}
                onChange={(e) => setRoast(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-amber-800 text-stone-700 font-medium"
              >
                <option value="Roaster's Choice">Roaster\'s Choice (Dynamic Rotating)</option>
                <option value="Classic Medium Balanced">Classic Medium Balanced (Colombian, Andean)</option>
                <option value="Bright Light Fruity">Bright Light Fruity (Ethiopian, Kenya)</option>
                <option value="Rare Estate Micro-Lots">Rare Estate Micro-Lots (Costa Rican Geisha, Honey) (+$6.00)</option>
              </select>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider font-mono mb-2">4. Delivery Shipping Frequency</span>
              <div className="flex gap-2 text-xs">
                {['Weekly', 'Bi-Weekly', 'Monthly'].map((freq) => (
                  <button
                    key={freq}
                    onClick={() => setFrequency(freq)}
                    className={`flex-1 py-2 rounded-lg border text-center transition-colors font-semibold cursor-pointer ${
                      frequency === freq
                        ? 'border-amber-800 bg-amber-50 text-amber-800'
                        : 'border-stone-200 hover:border-stone-300 bg-white text-stone-700'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Estimation Sheet */}
          <div className="bg-stone-50 border border-stone-200 p-6 rounded-2xl flex flex-col justify-between h-full relative overflow-hidden">
            <div className="space-y-4">
              <span className="text-[10px] font-bold font-mono text-stone-400 uppercase tracking-wider block">Estimated Quote Sheet</span>
              
              <div className="space-y-2 text-xs text-stone-600 font-medium border-b border-stone-200/60 pb-4">
                <div className="flex justify-between">
                  <span>Bag Size:</span>
                  <span className="text-stone-800">{bagSize} Net</span>
                </div>
                <div className="flex justify-between">
                  <span>Grind Type:</span>
                  <span className="text-stone-800">{grind}</span>
                </div>
                <div className="flex justify-between">
                  <span>Roast Profile:</span>
                  <span className="text-stone-800 truncate max-w-[140px]">{roast}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Frequency:</span>
                  <span className="text-stone-800">{frequency}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-stone-400 font-mono block">ESTIMATED CYCLE COST</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-serif font-bold text-amber-800">${currentConfigPrice.toFixed(2)}</span>
                  <span className="text-stone-500 text-xs font-mono">/ dispatch cycle</span>
                </div>
                <span className="text-[10px] text-stone-400 font-mono mt-1 block">Includes Free Carbon-Neutral Express Shipping</span>
              </div>
            </div>

            <button
              onClick={handleAddCustomSubscriptionToCart}
              className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md mt-6"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Subscribe Sandbox Plan</span>
            </button>
          </div>
        </div>
      </section>

      {/* Success Notification */}
      <AnimatePresence>
        {successMsg && (
          <div className="fixed bottom-6 right-6 z-50">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-stone-900 text-white p-4 rounded-xl shadow-lg border border-stone-800 flex items-center gap-3 text-xs"
            >
              <CheckCircle className="w-5 h-5 text-emerald-500 stroke-[2.5]" />
              <div>
                <span className="font-semibold block">Club Subscription Confirmed</span>
                <span className="text-stone-400">Added subscription parcel directly to your cart checkout!</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
