import React, { useState, useEffect } from 'react';
import { Calendar, Users, MapPin, Mail, ArrowRight, CheckCircle, Ticket, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EVENTS } from '../data';
import { CoffeeEvent } from '../types';

interface BookedSlot {
  id: string;
  eventName: string;
  date: string;
  time: string;
  fullName: string;
  email: string;
  ticketCode: string;
}

export default function EventsWorkshops() {
  const [eventList, setEventList] = useState<CoffeeEvent[]>(EVENTS);
  const [selectedEventId, setSelectedEventId] = useState<string>(EVENTS[0].id);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [bookedSlots, setBookedSlots] = useState<BookedSlot[]>([]);
  const [showBookingReceipt, setShowBookingReceipt] = useState<BookedSlot | null>(null);

  // Load booked slots from localStorage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem('bb-event-bookings');
    if (savedBookings) {
      setBookedSlots(JSON.parse(savedBookings));
    }

    // Load custom event counter adjustments
    const savedCounter = localStorage.getItem('bb-event-list-spaces');
    if (savedCounter) {
      setEventList(JSON.parse(savedCounter));
    }
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;

    const matchedEvent = eventList.find((ev) => ev.id === selectedEventId);
    if (!matchedEvent) return;

    if (matchedEvent.spacesLeft <= 0) {
      alert('We apologize, but this event is fully booked.');
      return;
    }

    // Decrement spaces left
    const updatedEvents = eventList.map((ev) => {
      if (ev.id === selectedEventId) {
        return { ...ev, spacesLeft: ev.spacesLeft - 1 };
      }
      return ev;
    });

    setEventList(updatedEvents);
    localStorage.setItem('bb-event-list-spaces', JSON.stringify(updatedEvents));

    // Generate simulated ticket
    const ticketCode = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking: BookedSlot = {
      id: `booking-${Date.now()}`,
      eventName: matchedEvent.name,
      date: matchedEvent.date,
      time: matchedEvent.time,
      fullName: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      ticketCode
    };

    const updatedBookings = [newBooking, ...bookedSlots];
    setBookedSlots(updatedBookings);
    localStorage.setItem('bb-event-bookings', JSON.stringify(updatedBookings));

    // Reset inputs
    setFirstName('');
    setLastName('');
    setEmail('');

    // Trigger success receipts modal
    setShowBookingReceipt(newBooking);
  };

  const handleCancelBooking = (bookingId: string, eventName: string) => {
    const filterBookings = bookedSlots.filter((b) => b.id !== bookingId);
    setBookedSlots(filterBookings);
    localStorage.setItem('bb-event-bookings', JSON.stringify(filterBookings));

    // Restore spaces count in event
    const restoredEvents = eventList.map((ev) => {
      if (ev.name === eventName) {
        return { ...ev, spacesLeft: Math.min(ev.spacesTotal, ev.spacesLeft + 1) };
      }
      return ev;
    });
    setEventList(restoredEvents);
    localStorage.setItem('bb-event-list-spaces', JSON.stringify(restoredEvents));
  };

  return (
    <div className="space-y-12 pb-16" id="events-view">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest font-mono">
          Education & Campus
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
          Events & Craft Workshops
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Book your seat in our high-density laboratory sessions. Touch raw micro-lot beans, practice micro-foam texturing, and study sensory chromatography.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Events Grid Catalog */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-serif font-semibold text-lg text-stone-800 border-b border-stone-100 pb-3">Upcoming Calendar</h3>
          
          <div className="space-y-4">
            {eventList.map((ev) => {
              const isSelected = selectedEventId === ev.id;
              const isFull = ev.spacesLeft <= 0;
              return (
                <div
                  key={ev.id}
                  onClick={() => !isFull && setSelectedEventId(ev.id)}
                  className={`bg-white border rounded-2xl overflow-hidden shadow-xs flex flex-col md:flex-row cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? 'border-amber-700 ring-4 ring-amber-700/10' 
                      : 'border-stone-200/80 hover:border-stone-300'
                  } ${isFull ? 'opacity-65 cursor-not-allowed' : ''}`}
                >
                  {/* Photo Section */}
                  <div className="w-full md:w-1/3 aspect-video md:aspect-auto min-h-[140px] relative">
                    <img
                      src={ev.image}
                      alt={ev.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-stone-950/85 text-amber-400 font-mono text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-md uppercase">
                      ${ev.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Copy details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 font-medium mb-1.5">
                        <span className="text-amber-800 font-mono font-bold uppercase">{ev.instructor}</span>
                      </div>
                      <h4 className="font-serif font-semibold text-stone-800 text-base leading-snug mb-2">{ev.name}</h4>
                      <p className="text-stone-500 text-xs leading-relaxed line-clamp-2">{ev.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-stone-50 text-[10px] text-stone-500 font-mono">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        <span>{ev.date} @ {ev.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-stone-400" />
                        <span className={ev.spacesLeft <= 2 ? 'text-rose-600 font-bold' : ''}>
                          {isFull ? 'FULLY BOOKED' : `${ev.spacesLeft} / ${ev.spacesTotal} Seats Left`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Registration Form (Plugin) */}
        <div className="space-y-6">
          <div className="bg-white border border-stone-200/80 p-5 md:p-6 rounded-2xl shadow-sm h-fit">
            <h3 className="font-serif font-semibold text-stone-800 text-lg mb-2">Reserve Your Seat</h3>
            <p className="text-stone-500 text-xs mb-4">Complete your secure booking form below. We will instantly email your entry pass ticket.</p>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label htmlFor="event-select" className="block text-xs font-semibold text-stone-600 mb-1.5 font-mono">Selected Class</label>
                <select
                  id="event-select"
                  value={selectedEventId}
                  onChange={(e) => setSelectedEventId(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-amber-800 text-stone-700 font-medium"
                >
                  {eventList.map((ev) => (
                    <option key={ev.id} value={ev.id} disabled={ev.spacesLeft <= 0}>
                      {ev.name} {ev.spacesLeft <= 0 ? '(Fully Booked)' : `($${ev.price.toFixed(2)})`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="first-name-input" className="block text-xs font-semibold text-stone-600 mb-1.5 font-mono">First Name</label>
                  <input
                    id="first-name-input"
                    type="text"
                    placeholder="Jane"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2 pl-3 pr-2 text-xs focus:outline-none focus:border-amber-800"
                    maxLength={30}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="last-name-input" className="block text-xs font-semibold text-stone-600 mb-1.5 font-mono">Last Name</label>
                  <input
                    id="last-name-input"
                    type="text"
                    placeholder="Doe"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2 pl-3 pr-2 text-xs focus:outline-none focus:border-amber-800"
                    maxLength={30}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email-input" className="block text-xs font-semibold text-stone-600 mb-1.5 font-mono">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                  <input
                    id="email-input"
                    type="email"
                    placeholder="janedoe@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-9 pr-3 text-xs focus:outline-none focus:border-amber-800"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Process Free Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Booked seats segment */}
          {bookedSlots.length > 0 && (
            <div className="bg-white border border-stone-200/80 p-5 rounded-2xl shadow-xs space-y-3">
              <h4 className="font-serif font-semibold text-stone-800 text-sm flex items-center gap-1.5">
                <Ticket className="w-4 h-4 text-amber-700 animate-pulse" />
                Your Booked Workshops
              </h4>
              <p className="text-stone-500 text-[10px]">Bring these active digital ticket codes with you to campus for fast validation.</p>

              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {bookedSlots.map((b) => (
                  <div key={b.id} className="bg-stone-50 border border-stone-200/60 p-3 rounded-xl relative">
                    <button
                      onClick={() => handleCancelBooking(b.id, b.eventName)}
                      className="absolute top-2.5 right-2.5 text-stone-400 hover:text-red-600 p-1 cursor-pointer"
                      title="Cancel Booking"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[9px] font-bold font-mono text-amber-800 uppercase block">{b.ticketCode}</span>
                    <span className="text-xs font-semibold text-stone-800 block mt-0.5 leading-tight">{b.eventName}</span>
                    <span className="text-[10px] text-stone-400 font-mono mt-1 block">{b.date}</span>
                    <span className="text-[9px] text-stone-500 block mt-1">Registrant: {b.fullName}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Booking Success Ticket Modal Receipt */}
      <AnimatePresence>
        {showBookingReceipt && (
          <div className="fixed inset-0 bg-stone-950/80 flex items-center justify-center p-4 z-50 overflow-y-auto" id="booking-receipt-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#fdfbf7] max-w-sm w-full rounded-3xl border border-stone-200 p-6 relative overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setShowBookingReceipt(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                title="Close Receipt"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mx-auto">
                  <CheckCircle className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-stone-800">Booking Confirmed!</h4>
                  <p className="text-stone-500 text-xs mt-1">An entry confirmation email has been dispatched.</p>
                </div>

                {/* Simulated physical ticket */}
                <div className="bg-white border-2 border-dashed border-stone-300 p-4 rounded-xl text-left space-y-2 font-mono text-[11px] text-stone-600 shadow-inner relative">
                  {/* Side notches representing a real punched ticket */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-4 h-4 bg-stone-950/80 rounded-full" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-4 h-4 bg-stone-950/80 rounded-full" />

                  <div className="flex justify-between items-baseline border-b border-stone-100 pb-2">
                    <span className="font-bold text-amber-800">BEAN BOUTIQUE CAMPUS</span>
                    <span className="font-bold text-stone-800">{showBookingReceipt.ticketCode}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 block uppercase font-sans">Workshop:</span>
                    <span className="font-sans font-bold text-stone-800 text-xs leading-tight block">{showBookingReceipt.eventName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 block uppercase font-sans">Date & Time:</span>
                    <span className="text-stone-800 block">{showBookingReceipt.date}</span>
                    <span className="text-stone-800 block">{showBookingReceipt.time}</span>
                  </div>
                  <div className="border-t border-stone-100 pt-2 flex justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block uppercase font-sans">Registrant:</span>
                      <span className="text-stone-800 block font-sans font-medium">{showBookingReceipt.fullName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-stone-400 block uppercase font-sans">Price:</span>
                      <span className="text-emerald-700 block font-bold font-sans">FREE SANDBOX</span>
                    </div>
                  </div>
                </div>

                {/* Mailto launch option */}
                <a
                  href={`mailto:${showBookingReceipt.email}?subject=My Booking: ${encodeURIComponent(showBookingReceipt.eventName)}&body=Hi! Here is my ticket confirmation ${showBookingReceipt.ticketCode} for ${encodeURIComponent(showBookingReceipt.eventName)} on ${showBookingReceipt.date}. See you there!`}
                  className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors block cursor-pointer"
                >
                  Sync Ticket to Your Mailbox
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
