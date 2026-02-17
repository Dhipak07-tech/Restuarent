import React from 'react';
import Reveal from './Reveal';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-bg textured-bg pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          <Reveal className="lg:col-span-2">
            <h2 className="text-5xl font-serif font-bold text-white mb-6">Savorelle</h2>
            <p className="text-text-muted text-lg max-w-sm mb-12">
              Where Taste Meets Elegance. An epicurean sanctuary dedicated to the art of fine dining.
            </p>
            <div className="flex gap-4">
              {['ig', 'fb', 'x', 'google'].map((social) => (
                <a key={social} href="#" className="social-link-luxury w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary text-white">
                  <span className="text-xs font-bold uppercase">{social}</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Our Menu', 'Tasting Experience', 'Book a Table', 'Gift Cards', 'Private Dining', 'Events'].map(link => (
                <li key={link}>
                  <a href="#" className="text-text-muted hover:text-primary transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Connect With Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary transition-colors">
                  <svg className="w-5 h-5 text-primary group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-text-muted">123 Culinary Avenue, New York, NY</span>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary transition-colors">
                  <svg className="w-5 h-5 text-primary group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-text-muted">+1 (800) 555-1234</span>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary transition-colors">
                  <svg className="w-5 h-5 text-primary group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-text-muted">reservations@savorelle.com</span>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary transition-colors">
                  <svg className="w-5 h-5 text-primary group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-text-muted">Mon-Sun: 12PM – 11:30PM</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-text-muted text-sm italic">© 2025 Savorelle Restaurant. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-text-muted">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

export default Footer;
