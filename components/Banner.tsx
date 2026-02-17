import React from 'react';
import Reveal from './Reveal';

const Banner: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-dark-bg">
      <Reveal scale duration={1.2}>
        <div className="max-w-7xl mx-auto relative h-[500px] rounded-[3rem] overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1476502120023-74d6438596f2?auto=format&fit=crop&q=80&w=2000"
            alt="Banner Food"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/50 transition-colors duration-700 group-hover:bg-black/40"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <Reveal>
              <h2 className="text-6xl md:text-8xl font-serif font-semibold text-white mb-8">
                Let Flavor <br />
                <span className="italic">Lead the Way</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-xl text-white/80 max-w-lg mb-12">
                Reserve your table today and indulge in a taste that lingers.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <button className="btn-luxury bg-primary hover:bg-orange-600 text-white px-10 py-5 rounded-full flex items-center gap-4 shadow-2xl">
                <span className="text-xl font-bold">Book a Table</span>
                <div className="bg-black/20 p-2 rounded-full">
                  <svg className="w-6 h-6 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </div>
              </button>
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Banner;
