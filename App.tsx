import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Promotion from './components/Promotion';
import Chefs from './components/Chefs';
import Testimonials from './components/Testimonials';
import Reservation from './components/Reservation';
import Banner from './components/Banner';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import LuxuryDining from './components/LuxuryDining';
import SplashScreen from './components/SplashScreen';

const CROSS_FADE = 1400; // Must match SplashScreen EXIT_DURATION

const App: React.FC = () => {
  // 'splash'    → intro playing, homepage invisible (but in DOM, preloading)
  // 'crossfade' → splash fading out, homepage fading in (simultaneous, zero gap)
  // 'live'      → splash unmounted, homepage fully interactive
  const [stage, setStage] = useState<'splash' | 'crossfade' | 'live'>('splash');

  // Single callback: fires on exact last frame render
  // → starts homepage fade-in AND hero animations simultaneously
  const handleTransitionStart = useCallback(() => {
    setStage('crossfade');
    window.scrollTo(0, 0);
  }, []);

  // Unmount splash after cross-dissolve completes
  useEffect(() => {
    if (stage !== 'crossfade') return;
    const id = setTimeout(() => setStage('live'), CROSS_FADE + 200);
    return () => clearTimeout(id);
  }, [stage]);

  const showHomepage = stage === 'crossfade' || stage === 'live';

  return (
    <>
      <CustomCursor />

      {/* Splash layer — fixed overlay, fades out during cross-dissolve */}
      {stage !== 'live' && (
        <SplashScreen onTransitionStart={handleTransitionStart} />
      )}

      {/* Homepage — always in DOM (preloading), invisible until crossfade */}
      <div
        className="min-h-screen font-sans selection:bg-primary selection:text-white"
        style={{
          opacity: showHomepage ? 1 : 0,
          transform: showHomepage ? 'translateY(0)' : 'translateY(16px)',
          transition: showHomepage
            ? `opacity ${CROSS_FADE}ms cubic-bezier(0.33, 1, 0.68, 1), transform ${CROSS_FADE}ms cubic-bezier(0.33, 1, 0.68, 1)`
            : 'none',
          pointerEvents: showHomepage ? 'auto' : 'none',
        }}
      >
        <Header />
        <main>
          <Hero animateIn={showHomepage} />
          <Menu />
          <Promotion />
          <LuxuryDining />
          <Chefs />
          <Testimonials />
          <Reservation />
          <Banner />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;
