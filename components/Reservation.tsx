import React from 'react';
import Reveal from './Reveal';

const Reservation: React.FC = () => {
  return (
    <section className="relative min-h-[600px] flex items-center py-24 overflow-hidden">
      {/* Background Image with ambient zoom */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=2000"
          alt="Restaurant Background"
          className="w-full h-full object-cover ambient-zoom"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex justify-end">
        <Reveal direction="right" distance={80} duration={1.1}>
          <div className="bg-white p-12 rounded-4xl shadow-2xl w-full max-w-xl">
            <Reveal delay={0.2}>
              <h2 className="text-3xl font-serif font-bold text-black mb-8">Reserve Your Table</h2>
            </Reveal>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <Reveal delay={0.3} distance={20}>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Choose Location</label>
                  <div className="relative">
                    <select className="form-field-luxury w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 appearance-none focus:outline-none">
                      <option>Select your preferred dining spot.</option>
                      <option>New York City Main</option>
                      <option>London Terrace</option>
                      <option>Tokyo Zen Garden</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.38} distance={20}>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Guests</label>
                  <div className="relative">
                    <select className="form-field-luxury w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 appearance-none focus:outline-none">
                      <option>How many seats would you like?</option>
                      <option>1 Person</option>
                      <option>2 People</option>
                      <option>4 People</option>
                      <option>6+ People</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.46} distance={20}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        className="form-field-luxury w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none"
                        defaultValue="2025-02-25"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Time</label>
                    <div className="relative">
                      <select className="form-field-luxury w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 appearance-none focus:outline-none">
                        <option>6:00 PM - 7:00 PM WIB</option>
                        <option>7:00 PM - 8:00 PM</option>
                        <option>8:00 PM - 9:00 PM</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.54} distance={20}>
                <button className="btn-luxury w-full bg-primary hover:bg-orange-600 text-white font-bold py-5 rounded-full uppercase tracking-widest shadow-xl shadow-primary/20 mt-4">
                  Confirm Reservation
                </button>
              </Reveal>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Reservation;
