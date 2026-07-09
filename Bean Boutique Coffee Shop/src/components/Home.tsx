import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Mail, X, Check, Award, Coffee as CoffeeIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COFFEES, EVENTS } from '../data';
import InteractiveMap from './InteractiveMap';
import SocialFeed from './SocialFeed';

interface HomeProps {
  onNavigate: (view: string) => void;
  onAddPromo: (code: string) => void;
}

export default function Home({ onNavigate, onAddPromo }: HomeProps) {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Slideshow data
  const SLIDES = [
    {
      title: "Costa Rican Honey Geisha",
      subtitle: "Freshly Harvested Micro-Lot",
      description: "An elegant, rare variety processed using the honey method to yield exceptional sweet citrus notes.",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80",
      action: "Coffee Selection",
      view: "coffee"
    },
    {
      title: "Cup Cupping Masterclass",
      subtitle: "Upcoming Campus Workshop",
      description: "Learn Q-Grader tasting and aroma profiling methods directly from Master Roaster Lucas Vance.",
      image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=80",
      action: "View Workshops",
      view: "events"
    },
    {
      title: "The Coffee Explorer Club",
      subtitle: "Craft Subscription Delivery",
      description: "Get rare rotating micro-lots with custom booklet sheets shipped fresh within 24 hours of roasting.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
      action: "Explore Subscriptions",
      view: "subscriptions"
    }
  ];

  useEffect(() => {
    // Show modal if not visited before
    const hasVisited = localStorage.getItem('bb-visited-promo');
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Auto-cycle slide every 5 seconds
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    localStorage.setItem('bb-visited-promo', 'true');
    onAddPromo('BEANWELCOME');
    setModalSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
    }, 2500);
  };

  const dismissModal = () => {
    localStorage.setItem('bb-visited-promo', 'true');
    setShowModal(false);
  };

  return (
    <div className="space-y-12 pb-16" id="home-view">
      {/* Hero Carousel Slideshow */}
      <section className="relative h-[460px] md:h-[520px] rounded-3xl overflow-hidden bg-stone-900 text-white shadow-xl" id="home-hero-section">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/60 to-transparent z-10" />
            <img
              src={SLIDES[activeSlide].image}
              alt={SLIDES[activeSlide].title}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-16 max-w-2xl space-y-4">
              <span className="text-amber-400 font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 animate-pulse" />
                {SLIDES[activeSlide].subtitle}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight leading-tight">
                {SLIDES[activeSlide].title}
              </h1>
              <p className="text-stone-200 text-sm md:text-base leading-relaxed">
                {SLIDES[activeSlide].description}
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate(SLIDES[activeSlide].view)}
                  className="bg-amber-700 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-all hover:translate-x-1 cursor-pointer"
                >
                  <span>{SLIDES[activeSlide].action}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-8 bg-amber-500' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
              title={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Highlights Bento Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6" id="home-highlights-bento">
        <div className="bg-white border border-stone-200/80 p-6 rounded-2xl flex flex-col justify-between hover:border-amber-700/10 hover:shadow-sm transition-all duration-300">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-700 mb-4">
              <CoffeeIcon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-stone-800 mb-2">Micro-Lot Coffee</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Strictly single-origins sourced directly from organic family estate farms at elevations exceeding 1,500 meters.
            </p>
          </div>
          <button
            onClick={() => onNavigate('coffee')}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 mt-4 flex items-center gap-1 cursor-pointer"
          >
            <span>Explore Coffee Blends</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white border border-stone-200/80 p-6 rounded-2xl flex flex-col justify-between hover:border-amber-700/10 hover:shadow-sm transition-all duration-300">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-700 mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-stone-800 mb-2">Artisan Gear</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Curated brewing hardware from precision burr grinders to copper-plated Italian stoves, complete with expert guides.
            </p>
          </div>
          <button
            onClick={() => onNavigate('equipment')}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 mt-4 flex items-center gap-1 cursor-pointer"
          >
            <span>Browse Brewing Gear</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white border border-stone-200/80 p-6 rounded-2xl flex flex-col justify-between hover:border-amber-700/10 hover:shadow-sm transition-all duration-300">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-700 mb-4">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-stone-800 mb-2">Tasting Classes</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Secure a seat in our physical campus workshops on cup-cupping chemistry, latte art, and organic micro-financing.
            </p>
          </div>
          <button
            onClick={() => onNavigate('events')}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 mt-4 flex items-center gap-1 cursor-pointer"
          >
            <span>View Class Calendar</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </section>

      {/* Interactive Map & Geolocation Locator */}
      <InteractiveMap />

      {/* Social Media Integration Feed */}
      <SocialFeed />

      {/* First-Time Visitor Signup Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-stone-950/80 flex items-center justify-center p-4 z-50 overflow-y-auto" id="welcome-discount-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#fdfbf7] max-w-md w-full rounded-3xl border border-stone-200 p-6 relative overflow-hidden shadow-2xl"
            >
              {/* Decorative coffee bean graphic overlay */}
              <div className="absolute -top-12 -right-12 text-stone-200/30 font-serif text-[180px] pointer-events-none select-none">
                ☕
              </div>

              <button
                onClick={dismissModal}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                title="Dismiss Welcome"
              >
                <X className="w-4 h-4" />
              </button>

              {!modalSubmitted ? (
                <div className="space-y-4">
                  <span className="text-amber-800 text-xs font-bold uppercase tracking-widest block font-mono">
                    Welcome to Bean Boutique
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-stone-800 leading-tight">
                    Receive 10% Off Your First Coffee Purchase
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    Join our craft newsletter list today and we will instantly unlock your introductory discount code **BEANWELCOME** to use at checkout.
                  </p>

                  <form onSubmit={handleModalSubmit} className="space-y-3">
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                      <input
                        type="email"
                        placeholder="coffeelover@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-amber-800 transition-colors"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Unlock 10% Discount</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                  <p className="text-[10px] text-stone-400 text-center font-mono">
                    Strict privacy policy: Zero spam. Unsubscribe at any time.
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-6 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-stone-800">Welcome to the Club!</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Introductory code **BEANWELCOME** (10% off) has been successfully applied to your checkout cart!
                  </p>
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl font-mono text-xs text-emerald-800 font-bold tracking-wider">
                    CODE: BEANWELCOME
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
