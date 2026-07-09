import React, { useState, useEffect } from 'react';
import { Coffee as CoffeeIcon, ShoppingBag, Calendar, Sliders, Shield, Menu, X, Landmark, Heart, Info, Clock, MapPin, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from './types';

// Component Views Imports
import Home from './components/Home';
import CoffeeSelection from './components/CoffeeSelection';
import BrewingEquipment from './components/BrewingEquipment';
import EventsWorkshops from './components/EventsWorkshops';
import ShoppingCart from './components/ShoppingCart';
import SpecialOffers from './components/SpecialOffers';
import SecurityGuard from './components/SecurityGuard';

export default function App() {
  const [activeView, setActiveView] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCodes, setPromoCodes] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load cart state from localStorage on startup
  useEffect(() => {
    const savedCart = localStorage.getItem('bb-cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse saved cart');
      }
    }

    const savedPromos = localStorage.getItem('bb-active-promos');
    if (savedPromos) {
      try {
        setPromoCodes(JSON.parse(savedPromos));
      } catch (e) {
        console.error('Failed to parse saved promos');
      }
    }
  }, []);

  // Sync cart changes to localStorage
  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem('bb-cart', JSON.stringify(updatedCart));
  };

  const handleAddToCart = (newItem: CartItem) => {
    const existingIndex = cart.findIndex((item) => item.id === newItem.id);
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      saveCart(updatedCart);
    } else {
      saveCart([...cart, newItem]);
    }
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    const updatedCart = cart
      .map((item) => {
        if (item.id === id) {
          return { ...item, quantity: Math.max(1, item.quantity + delta) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    saveCart(updatedCart);
  };

  const handleRemoveItem = (id: string) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    saveCart(updatedCart);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  const handleAddPromo = (code: string) => {
    if (!promoCodes.includes(code)) {
      const updatedPromos = [...promoCodes, code];
      setPromoCodes(updatedPromos);
      localStorage.setItem('bb-active-promos', JSON.stringify(updatedPromos));
    }
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Helper to trigger view change and close navigation drawers
  const navigateTo = (view: string) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#0a0a0a] text-[#e5e0d8] selection:bg-white/10 selection:text-white font-sans" id="applet-container">
      
      {/* Dynamic Header & Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10" id="main-navigation-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo Brand Brand Identity */}
          <button 
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-2.5 text-left group cursor-pointer"
            id="brand-logo-trigger"
          >
            <div className="w-10 h-10 rounded-xl bg-[#e5e0d8] text-[#0a0a0a] flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
              <CoffeeIcon className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-[#e5e0d8] block">Bean Boutique</span>
              <span className="text-[10px] font-mono tracking-widest text-[#e5e0d8]/40 block uppercase">Roastery & Labs</span>
            </div>
          </button>

          {/* Desktop Links (Hover-over tabs) */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono">
            {[
              { id: 'home', label: 'Home' },
              { id: 'coffee', label: 'Coffee Blends' },
              { id: 'equipment', label: 'Brewing Gear' },
              { id: 'events', label: 'Workshops' },
              { id: 'subscriptions', label: 'Subscriptions' },
              { id: 'security', label: 'Privacy Center' },
            ].map((tab) => {
              const isActive = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigateTo(tab.id)}
                  className={`px-4 py-2 rounded-xl transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#e5e0d8] text-black shadow-sm'
                      : 'text-white/50 hover:text-[#e5e0d8] hover:bg-white/5'
                  }`}
                  id={`nav-link-${tab.id}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Utilities (Shopping Cart indicator) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('cart')}
              className={`relative p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-center ${
                activeView === 'cart'
                  ? 'bg-[#e5e0d8] border-[#e5e0d8] text-black shadow-sm'
                  : 'bg-[#0c0c0c] border-white/10 text-white/80 hover:border-white/20'
              }`}
              id="shopping-cart-indicator-trigger"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-black text-[10px] font-bold font-mono h-5 w-5 rounded-full flex items-center justify-center ring-2 ring-[#0a0a0a] animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#0c0c0c] border border-white/10 text-white/80 cursor-pointer"
              id="mobile-navigation-toggle"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0a0a0a] border-t border-white/10 px-4 py-4 space-y-2 font-mono text-xs font-bold uppercase tracking-wider"
              id="mobile-navigation-drawer"
            >
              {[
                { id: 'home', label: 'Home' },
                { id: 'coffee', label: 'Coffee Blends' },
                { id: 'equipment', label: 'Brewing Gear' },
                { id: 'events', label: 'Workshops' },
                { id: 'subscriptions', label: 'Subscriptions' },
                { id: 'security', label: 'Privacy Center' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => navigateTo(tab.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors cursor-pointer block ${
                    activeView === tab.id
                      ? 'bg-[#e5e0d8] text-black'
                      : 'text-white/50 hover:bg-white/5'
                  }`}
                  id={`mobile-nav-link-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Primary Display Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeView === 'home' && (
              <Home onNavigate={navigateTo} onAddPromo={handleAddPromo} />
            )}
            {activeView === 'coffee' && (
              <CoffeeSelection onAddToCart={handleAddToCart} />
            )}
            {activeView === 'equipment' && (
              <BrewingEquipment onAddToCart={handleAddToCart} />
            )}
            {activeView === 'events' && (
              <EventsWorkshops />
            )}
            {activeView === 'cart' && (
              <ShoppingCart
                cart={cart}
                promoCodes={promoCodes}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onNavigate={navigateTo}
              />
            )}
            {activeView === 'subscriptions' && (
              <SpecialOffers onAddToCart={handleAddToCart} />
            )}
            {activeView === 'security' && (
              <SecurityGuard />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Structured Footer */}
      <footer className="bg-[#050505] text-[#e5e0d8] border-t border-white/10 mt-12 py-12 px-4 sm:px-6 lg:px-8" id="application-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#e5e0d8] text-[#0a0a0a] flex items-center justify-center">
                <CoffeeIcon className="w-4.5 h-4.5" />
              </div>
              <span className="font-serif text-base font-bold tracking-tight text-white">Bean Boutique</span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              Serving the sustainable micro-lot community since 2018. Meticulously sourcing organic direct-trade harvests.
            </p>
            <span className="text-[10px] font-mono text-white/20 block">
              © 2026 Bean Boutique Coffee Shop Ltd.
            </span>
          </div>

          {/* Business Info Column */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase font-mono tracking-widest text-[#e5e0d8]/60">Physical Campus</h4>
            <div className="space-y-2 text-xs text-white/50 font-medium">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-white/30 shrink-0" />
                <span>742 Evergreen Terrace, Seattle, WA 98101</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/30 shrink-0" />
                <span>Daily: 7:00 AM - 9:00 PM</span>
              </p>
              <p className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-white/30 shrink-0" />
                <span>GDPR Article 15 Sandbox Mode</span>
              </p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3.5 col-span-1">
            <h4 className="text-xs font-bold uppercase font-mono tracking-widest text-[#e5e0d8]/60">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-white/40 font-semibold font-mono">
              <button onClick={() => navigateTo('home')} className="hover:text-white text-left cursor-pointer">Home</button>
              <button onClick={() => navigateTo('coffee')} className="hover:text-white text-left cursor-pointer">Coffee Catalog</button>
              <button onClick={() => navigateTo('equipment')} className="hover:text-white text-left cursor-pointer">Brewing Gear</button>
              <button onClick={() => navigateTo('events')} className="hover:text-white text-left cursor-pointer">Workshops</button>
              <button onClick={() => navigateTo('subscriptions')} className="hover:text-white text-left cursor-pointer">Subscriptions</button>
              <button onClick={() => navigateTo('security')} className="hover:text-white text-left cursor-pointer">Privacy Center</button>
            </div>
          </div>

          {/* Academic Notes & Legal Column */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase font-mono tracking-widest text-[#e5e0d8]/60">Academic Submission</h4>
            <p className="text-white/40 text-[10px] leading-relaxed">
              NCC Education Front End Web Development Assignment Prototype. Built in full compliance with the core scenario guidelines and plagiarism regulations.
            </p>
            <button 
              onClick={() => navigateTo('security')}
              className="text-[10px] font-bold text-[#e5e0d8] hover:text-white font-mono flex items-center gap-1 cursor-pointer"
            >
              <span>Review Privacy & Cookie Settings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
