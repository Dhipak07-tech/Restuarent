import React, { useRef, useCallback } from 'react';
import promoImage from '../Images/image_3.png';
import Reveal from './Reveal';

const Promotion: React.FC = () => {
  return (
    <section className="py-24 bg-dark-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* Image cluster with parallax-like stagger */}
        <div className="order-2 lg:order-1 relative">
          <Reveal scale duration={1.2}>
            <ZoomOnCursor>
              <div className="cursor-zoom relative z-10 rounded-4xl overflow-hidden shadow-2xl border-8 border-white/5">
                <img
                  src={promoImage}
                  alt="Our Service"
                  className="w-full h-auto aspect-[4/5] object-cover"
                />
              </div>
            </ZoomOnCursor>
          </Reveal>
          {/* Overlapping small images — staggered entry from sides */}
          <Reveal direction="left" delay={0.4} distance={60} className="absolute -top-12 -left-12 z-20">
            <div className="w-48 h-48 rounded-3xl overflow-hidden border-8 border-dark-bg shadow-2xl rotate-[-6deg]">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400"
                alt="Drink"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.6} distance={60} className="absolute -bottom-8 -right-8 z-20">
            <div className="w-40 h-40 rounded-3xl overflow-hidden border-8 border-dark-bg shadow-2xl rotate-[12deg]">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400"
                alt="Gourmet Food"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Text content with staggered reveals */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 className="text-6xl font-serif font-semibold leading-tight mb-8">
              Serving You <br /> Better
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-text-muted text-lg mb-12 leading-relaxed">
              We offer more than great food. From online orders to world-class chefs, we ensure every part of your experience is exceptional.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 mb-12">
            {[
              { icon: '🍴', title: 'Online Orders' },
              { icon: '🧹', title: 'Spotless Kitchen' },
              { icon: '📅', title: 'Table Reservation' },
              { icon: '👨‍🍳', title: 'World-Class Chefs' },
              { icon: '🕒', title: '24/7 Availability' },
              { icon: '🏢', title: 'Organized Dining Spaces' }
            ].map((feature, idx) => (
              <Reveal key={idx} delay={0.2 + idx * 0.08} distance={30}>
                <div className="flex items-center gap-4 group cursor-default">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-xl icon-hover-lift">
                    {feature.icon}
                  </div>
                  <span className="font-medium text-white/90">{feature.title}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <button className="btn-luxury bg-primary hover:bg-orange-600 text-white px-8 py-4 rounded-full flex items-center gap-3">
              <span className="text-lg font-bold">Book a Table</span>
              <div className="bg-black/20 p-1.5 rounded-full">
                <svg className="w-5 h-5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ── Zoom On Cursor ── 
   When the user moves their cursor over this container,
   the child image smoothly zooms toward the cursor position.
*/
const ZoomOnCursor: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Position of cursor relative to element (0–1)
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // The image inside
    const img = el.querySelector('img') as HTMLImageElement;
    if (img) {
      img.style.transformOrigin = `${x}% ${y}%`;
      img.style.transform = 'scale(1.25)';
      img.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1), transform-origin 0.4s cubic-bezier(0.16,1,0.3,1)';
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const img = el.querySelector('img') as HTMLImageElement;
    if (img) {
      img.style.transformOrigin = 'center center';
      img.style.transform = 'scale(1)';
      img.style.transition = 'transform 0.8s cubic-bezier(0.16,1,0.3,1), transform-origin 0.6s cubic-bezier(0.16,1,0.3,1)';
    }
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ overflow: 'hidden', borderRadius: 'inherit' }}
    >
      {children}
    </div>
  );
};

export default Promotion;
