import React from 'react';
import { CHEFS } from '../constants';
import Reveal from './Reveal';

const Chefs: React.FC = () => {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <Reveal>
            <h2 className="text-5xl font-serif font-semibold mb-6">
              Crafted by <br />
              <span className="italic">Experts</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-xs">
            <p className="text-text-muted text-right leading-relaxed">
              Each dish begins with vision, skill, and passion. Get to know the culinary artists who turn fresh ingredients into works of art.
            </p>
          </Reveal>
        </div>

        {/* Chef cards with staggered reveal */}
        <div className="grid md:grid-cols-3 gap-10">
          {CHEFS.map((chef, idx) => (
            <Reveal key={chef.id} delay={idx * 0.15} scale>
              <div className="group text-center">
                <div className="relative mb-8 rounded-5xl overflow-hidden border-8 border-white/5 shadow-2xl aspect-square">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover img-grayscale-luxury scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent gradient-overlay-animate opacity-0 group-hover:opacity-100"></div>
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-1">{chef.name}</h3>
                <p className="text-text-muted uppercase tracking-widest text-xs font-semibold">{chef.role}</p>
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

export default Chefs;
