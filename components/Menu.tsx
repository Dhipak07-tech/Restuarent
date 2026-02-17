import React, { useRef, useEffect, useState, useCallback } from 'react';
import { MENU_ITEMS } from '../constants';
import Reveal from './Reveal';

/* ── Stagger config ── */
const STAGGER_DELAY = 0.15; // seconds between each card

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-dark-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <Reveal>
            <h2 className="text-5xl font-serif font-semibold mb-6">
              Indulge in <br />
              <span className="italic">Culinary Artistry</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-xs">
            <p className="text-text-muted text-right leading-relaxed">
              Explore our finest selections, crafted to perfection by world-class chefs.
            </p>
          </Reveal>
        </div>

        {/* Menu cards — 3D depth staggered entrance with floating idle */}
        <div className="grid md:grid-cols-3 gap-8" style={{ perspective: '1200px' }}>
          {MENU_ITEMS.slice(0, 3).map((item, idx) => (
            <MenuCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Navigation buttons */}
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

/* ─────────────────────────────────────────────
   MenuCard — 3D depth entrance + floating idle + premium hover
   ───────────────────────────────────────────── */
interface MenuItem {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
}

const MenuCard: React.FC<{ item: MenuItem; index: number }> = ({ item, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // ── IntersectionObserver: trigger entrance ──
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // ── After entrance animation ends, enable floating ──
  useEffect(() => {
    if (!isVisible) return;
    const delay = (index * STAGGER_DELAY + 0.8) * 1000; // after entrance completes
    const timer = setTimeout(() => setIsSettled(true), delay);
    return () => clearTimeout(timer);
  }, [isVisible, index]);

  // ── 3D Tilt on hover ──
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -8;
    const rotateY = (x - 0.5) * 8;
    el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.03)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = tiltRef.current;
    if (!el) return;
    setIsHovered(false);
    el.style.transform = '';
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  // ── Styles ──
  const staggerDelay = `${index * STAGGER_DELAY}s`;

  // Initial: stacked behind each other with 3D depth
  // Final: grid alignment
  const cardStyle: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? 'rotateX(0deg) scale(1) translateY(0px) translateZ(0px)'
      : `rotateX(8deg) scale(0.9) translateY(80px) translateZ(-50px)`,
    transition: `opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${staggerDelay}, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${staggerDelay}`,
    transformStyle: 'preserve-3d',
    willChange: 'transform, opacity',
  };

  return (
    <div ref={cardRef} style={cardStyle}>
      <div
        ref={tiltRef}
        className={`menu-card-tilt ${isSettled ? 'menu-card-float' : ''}`}
        style={{ animationDelay: `${index * 1.5}s` }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
      >
        <div className="group relative">
          {/* Subtle rotated bg accent */}
          <div
            className="absolute inset-0 bg-primary/5 rounded-[2.5rem] transition-transform duration-500"
            style={{
              transform: isHovered ? 'rotate(0deg)' : 'rotate(-3deg)',
            }}
          />

          <div
            className="relative bg-card-bg p-8 rounded-[2.5rem] border border-white/5 transition-shadow duration-500"
            style={{
              boxShadow: isHovered
                ? '0 30px 60px -12px rgba(0, 0, 0, 0.6), 0 0 40px -15px rgba(242, 116, 5, 0.12)'
                : '0 16px 40px -12px rgba(0, 0, 0, 0.4)',
            }}
          >
            {/* Image container */}
            <div className="relative mb-8 flex justify-center">
              <div className="w-56 h-56 rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-white/5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{
                    transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                  }}
                />
              </div>

              {/* Heart icon — fades in on hover */}
              <button
                className="absolute top-0 right-0 p-3 rounded-full transition-all duration-400"
                style={{
                  opacity: isHovered ? 1 : 0.4,
                  background: isHovered ? 'rgba(242, 116, 5, 0.15)' : 'rgba(255,255,255,0.05)',
                  transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  style={{ color: isHovered ? '#f27405' : 'white' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            <h3 className="text-2xl font-serif font-semibold text-center mb-2">{item.name}</h3>
            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="text-primary text-2xl font-bold">${item.price}</span>
            </div>

            <div className="flex items-center justify-between">
              <button className="btn-luxury bg-primary hover:bg-orange-600 text-white pl-6 pr-2 py-2 rounded-full flex items-center gap-3">
                <span className="text-sm font-bold">Order Now</span>
                <div className="bg-black/20 p-2 rounded-full">
                  <svg className="w-4 h-4 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </div>
              </button>
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-semibold">{item.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
