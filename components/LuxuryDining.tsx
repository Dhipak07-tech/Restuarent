import React, { useRef, useEffect, useState, useCallback } from 'react';
import Reveal from './Reveal';

/* ── Card data ── */
const CARDS = [
    {
        src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600',
        alt: 'Black Pasta',
        rotation: '-5deg',
    },
    {
        src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
        alt: 'Plating',
        rotation: '5deg',
    },
    {
        src: 'https://images.unsplash.com/photo-1560717845-968823efbee1?auto=format&fit=crop&q=80&w=600',
        alt: 'Grilled Steak',
        rotation: '3deg',
    },
    {
        src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
        alt: 'Salmon',
        rotation: '-4deg',
    },
];

/* Diagonal flow order: top-left(0), top-right(1), bottom-left(2), bottom-right(3) */
const STAGGER_DELAYS = [0, 0.15, 0.3, 0.45];
const FLOAT_DELAYS = [0, 1.5, 3, 4.5]; // staggered float for organic feel

/* ── 3D Tilt Card with mouse-follow ── */
const TiltImageCard: React.FC<{
    src: string;
    alt: string;
    rotation: string;
    floatDelay: number;
    index: number;
}> = ({ src, alt, rotation, floatDelay, index }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (y - 0.5) * -6; // max 6deg
        const rotateY = (x - 0.5) * 6;  // max 6deg
        el.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.04)
      translateY(-8px)
    `;
    }, []);

    const handleMouseLeave = useCallback(() => {
        const el = cardRef.current;
        if (!el) return;
        setIsHovered(false);
        el.style.transform = '';
    }, []);

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
    }, []);

    return (
        <div
            ref={cardRef}
            className="luxury-card-base group cursor-pointer"
            style={{
                animationDelay: `${floatDelay}s`,
                transformStyle: 'preserve-3d',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
        >
            <div
                className="relative rounded-3xl overflow-hidden border-4 border-white/5"
                style={{
                    rotate: rotation,
                    boxShadow: isHovered
                        ? '0 35px 70px -15px rgba(0,0,0,0.5), 0 0 40px -10px rgba(242,116,5,0.15)'
                        : '0 20px 40px -15px rgba(0,0,0,0.4)',
                    transition: 'box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
            >
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-auto object-cover"
                    style={{
                        transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                        transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                        filter: isHovered ? 'brightness(1.1) saturate(1.1)' : 'brightness(1) saturate(1)',
                    }}
                />
                {/* Hover gradient overlay */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(180deg, transparent 40%, rgba(242,116,5,0.08) 100%)',
                        opacity: isHovered ? 1 : 0,
                        transition: 'opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                />
            </div>
        </div>
    );
};

/* ── Parallax Image Grid ── */
const ParallaxGrid: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        // IntersectionObserver for reveal trigger (20% threshold)
        const revealObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsRevealed(true);
                    revealObserver.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        revealObserver.observe(section);

        // Scroll listener for parallax
        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const viewH = window.innerHeight;
            // 0 when section enters bottom, 1 when it leaves top
            const progress = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH + rect.height)));
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            revealObserver.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Parallax offsets: top cards drift up, bottom cards drift down
    const parallaxY = (scrollProgress - 0.5) * 40; // ±20px range

    return (
        <div ref={sectionRef} className="relative" style={{ perspective: '1000px' }}>
            <div
                className="grid grid-cols-2 gap-6 items-center"
                style={{
                    transform: `rotateX(${(scrollProgress - 0.5) * 3}deg)`,
                    transition: 'transform 0.1s linear',
                    transformStyle: 'preserve-3d',
                }}
            >
                {/* Column 1: cards 0, 2 */}
                <div className="space-y-6">
                    {[0, 2].map((i) => (
                        <div
                            key={i}
                            className={`luxury-card-reveal ${isRevealed ? 'luxury-card-visible' : ''}`}
                            style={{
                                transitionDelay: `${STAGGER_DELAYS[i]}s`,
                                transform: isRevealed
                                    ? `translateY(${-parallaxY}px)`
                                    : `translateY(80px) rotate(${i % 2 === 0 ? '-3deg' : '3deg'}) scale(0.95)`,
                                willChange: 'transform, opacity, filter',
                            }}
                        >
                            <TiltImageCard
                                src={CARDS[i].src}
                                alt={CARDS[i].alt}
                                rotation={CARDS[i].rotation}
                                floatDelay={FLOAT_DELAYS[i]}
                                index={i}
                            />
                        </div>
                    ))}
                </div>
                {/* Column 2: cards 1, 3 — offset down for masonry feel */}
                <div className="space-y-6 mt-12">
                    {[1, 3].map((i) => (
                        <div
                            key={i}
                            className={`luxury-card-reveal ${isRevealed ? 'luxury-card-visible' : ''}`}
                            style={{
                                transitionDelay: `${STAGGER_DELAYS[i]}s`,
                                transform: isRevealed
                                    ? `translateY(${parallaxY}px)`
                                    : `translateY(80px) rotate(${i % 2 === 0 ? '-3deg' : '3deg'}) scale(0.95)`,
                                willChange: 'transform, opacity, filter',
                            }}
                        >
                            <TiltImageCard
                                src={CARDS[i].src}
                                alt={CARDS[i].alt}
                                rotation={CARDS[i].rotation}
                                floatDelay={FLOAT_DELAYS[i]}
                                index={i}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

/* ── Main Section ── */
const LuxuryDining: React.FC = () => {
    return (
        <section className="py-24 bg-dark-bg overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                <ParallaxGrid />
                <div>
                    <Reveal>
                        <h2 className="text-7xl font-serif font-semibold leading-tight mb-8">
                            Luxury dining <br />
                            <span className="italic">starts here</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <p className="text-xl text-text-muted mb-12 max-w-lg leading-relaxed">
                            Whether it's an intimate dinner or a grand celebration, we're here to make it special.
                        </p>
                    </Reveal>
                    <Reveal delay={0.24}>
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

export default LuxuryDining;
