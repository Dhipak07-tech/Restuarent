import React, { useRef, useEffect, useCallback } from 'react';
import heroImage from '../Images/Image_1.png';

interface HeroProps {
  animateIn?: boolean;
}

const Hero: React.FC<HeroProps> = ({ animateIn = false }) => {
  const anim = animateIn ? '' : 'hero-paused';

  // ── Refs for scroll-driven exit animation ──
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const rafId = useRef(0);

  const handleScroll = useCallback(() => {
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionH = section.offsetHeight;

      // progress: 0 at top, 1 when hero fully scrolled off
      // We only animate in the first 60% of the scroll-out
      const raw = Math.max(0, -rect.top) / (sectionH * 0.6);
      const p = Math.min(1, raw);

      // Ease-in-out quad for smoother acceleration
      const eased = p < 0.5
        ? 2 * p * p
        : 1 - Math.pow(-2 * p + 2, 2) / 2;

      // ── Text: fade + blur + move up ──
      if (textRef.current) {
        textRef.current.style.opacity = String(1 - eased);
        textRef.current.style.filter = `blur(${eased * 6}px)`;
        textRef.current.style.transform = `translate3d(0, ${-eased * 60}px, 0)`;
      }

      // ── CTA buttons: scale down + fade ──
      if (ctaRef.current) {
        const ctaP = Math.min(1, p * 1.3); // starts slightly early
        ctaRef.current.style.opacity = String(1 - ctaP);
        ctaRef.current.style.transform = `translate3d(0, ${-ctaP * 30}px, 0) scale(${1 - ctaP * 0.05})`;
      }

      // ── Image: parallax (slower) + scale + slight rotate ──
      if (imageRef.current) {
        const imgP = p * 0.7; // slower parallax
        imageRef.current.style.transform = `translate3d(0, ${-imgP * 40}px, 0) scale(${1 - imgP * 0.08}) rotate(${imgP * 2}deg)`;
        imageRef.current.style.opacity = String(1 - eased * 0.6);
      }

      // ── Glass cards: staggered fade ──
      if (cardsRef.current) {
        const cardP = Math.min(1, p * 1.1);
        cardsRef.current.style.opacity = String(1 - cardP);
        cardsRef.current.style.transform = `translate3d(0, ${-cardP * 40}px, 0)`;
      }

      // ── Dark overlay: fades in as user scrolls ──
      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(eased * 0.6);
      }
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden textured-bg"
    >
      {/* Scroll-driven dark gradient overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(10, 10, 10, 0.95) 100%)',
          opacity: 0,
          willChange: 'opacity',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          {/* Text group — scroll-driven exit */}
          <div
            ref={textRef}
            style={{ willChange: 'transform, opacity, filter' }}
          >
            <h1 className="text-6xl md:text-8xl font-serif font-semibold leading-[1.1] mb-8">
              <span className={`hero-line hero-line-1 ${anim}`}>Savor Every</span>
              <span className={`hero-line hero-line-2 ${anim}`}>Moment with</span>
              <span className={`hero-line hero-line-3 text-primary italic ${anim}`}>Every Bite</span>
            </h1>

            <p className={`hero-fade-up hero-fade-up-1 text-lg text-text-muted max-w-md mb-10 leading-relaxed ${anim}`}>
              Experience gourmet dining crafted with passion, fresh ingredients, and unforgettable flavors.
            </p>
          </div>

          {/* CTA — scroll-driven exit */}
          <div
            ref={ctaRef}
            style={{ willChange: 'transform, opacity' }}
          >
            <div className={`hero-fade-up hero-fade-up-2 ${anim}`}>
              <button className="btn-luxury bg-primary hover:bg-orange-600 text-white px-8 py-4 rounded-full flex items-center gap-3">
                <span className="text-lg font-bold">Reserve Your Table</span>
                <div className="bg-black/20 p-1.5 rounded-full">
                  <svg className="w-5 h-5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          {/* Glass cards — scroll-driven exit */}
          <div
            ref={cardsRef}
            className="mt-16 space-y-6"
            style={{ willChange: 'transform, opacity' }}
          >
            <div className={`hero-fade-up hero-fade-up-3 flex items-start gap-4 p-4 rounded-2xl glass-card max-w-sm cursor-pointer card-lift ${anim}`}>
              <div className="bg-white/10 p-2.5 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Special Events</h4>
                <p className="text-xs text-text-muted">Let us bring luxury to your special event</p>
              </div>
            </div>
            <div className={`hero-fade-up hero-fade-up-4 flex items-start gap-4 p-4 rounded-2xl glass-card max-w-sm cursor-pointer card-lift ${anim}`}>
              <div className="bg-white/10 p-2.5 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Chef's Experience</h4>
                <p className="text-xs text-text-muted">Enjoy a front-row seat to culinary excellence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Image column — scroll-driven parallax exit */}
        <div
          ref={imageRef}
          className="relative"
          style={{ willChange: 'transform, opacity' }}
        >
          <div className={`hero-image-reveal relative rounded-3xl overflow-hidden shadow-2xl ${anim}`}>
            <img
              src={heroImage}
              alt="Savorelle Signature Dish"
              className="w-full h-auto object-cover scale-105 hover:scale-100 transition-transform duration-700"
            />
          </div>
          {/* Decorative Arrow */}
          <div className={`hero-path-draw absolute top-0 left-0 -translate-x-12 -translate-y-6 hidden lg:block ${anim}`}>
            <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5 137.5C12.5 137.5 45 80 137.5 45M137.5 45L110 32.5M137.5 45L125 72.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 5" />
            </svg>
          </div>
          {/* Floating Tag */}
          <div className={`hero-tag-reveal absolute bottom-10 -right-4 glass-card p-6 rounded-3xl shadow-2xl max-w-[240px] ${anim}`}>
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2 rounded-lg">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M11 2v20c-5.07 0-9.22-3.9-9.73-8.86a.99.99 0 0 1 .91-1.1c.54-.05 1.01.35 1.05.89A7.74 7.74 0 0 0 11 19.92V11c0-.55.45-1 1-1h6.63c.53 0 .99.41 1.05.94a8.04 8.04 0 0 1-.22 2.6c-.1.45-.4.82-.82 1.02-.42.2-.91.19-1.32-.04a3.99 3.99 0 0 0-4.63.31l-.47.36c-.19.14-.38.28-.56.41a2.02 2.02 0 0 1-2.61-.26l-.41-.41a2 2 0 0 1-.26-2.61c.13-.18.27-.37.41-.56l.36-.47c.61-.79.72-1.84.31-2.72s-1.33-1.44-2.31-1.44H11V2c0-.55.45-1 1-1s1 .45 1 1v2c2.11 0 4.12.82 5.61 2.31s2.31 3.5 2.31 5.61c0 5.07-3.9 9.22-8.86 9.73-.54.06-1.04-.37-1.1-.91-.06-.54.37-1.04.91-1.1a8.04 8.04 0 0 0 7.03-7.72c0-1.78-.69-3.46-1.95-4.72S13.78 8 12 8v3c0 .55-.45 1-1 1s-1-.45-1-1V2c0-.55.45-1 1-1s1 .45 1 1z" /></svg>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white">Teriyaki Wings</h4>
                <p className="text-[10px] text-text-muted uppercase tracking-wider">Crispy, saucy wings with sesame</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
