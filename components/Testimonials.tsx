import React from 'react';
import { TESTIMONIALS } from '../constants';
import Reveal from './Reveal';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-dark-bg textured-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <Reveal>
            <h2 className="text-5xl font-serif font-semibold mb-6">
              Praise from <br />
              <span className="italic">Our Patrons</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-xs">
            <p className="text-text-muted text-right leading-relaxed">
              Real voices. Honest praise. Unforgettable moments shared at our table.
            </p>
          </Reveal>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.id} delay={idx * 0.15}>
              <div className="testimonial-card-hover bg-white/[0.03] backdrop-blur-md p-8 rounded-[2.5rem] border border-white/5 flex flex-col h-full hover:bg-white/[0.05] cursor-pointer">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary shadow-lg shadow-primary/20">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white">{t.name}</h4>
                    <p className="text-xs text-text-muted uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed italic text-lg mb-8">
                  {t.content}
                </p>
                <div className="mt-auto flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg key={star} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Navigation */}
        <Reveal delay={0.3}>
          <div className="mt-16 flex justify-center gap-4">
            <button className="nav-btn-luxury p-4 rounded-full border border-white/10 hover:border-white/30 text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <button className="nav-btn-luxury p-4 rounded-full border border-primary text-primary hover:bg-primary/10">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
