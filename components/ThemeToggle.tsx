import React, { useState, useEffect } from 'react';

const ThemeToggle: React.FC = () => {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('savorelle-theme');
        if (saved === 'light') {
            setIsDark(false);
            document.documentElement.classList.add('light-mode');
        }
    }, []);

    const toggle = () => {
        const next = !isDark;
        setIsDark(next);
        if (next) {
            document.documentElement.classList.remove('light-mode');
            localStorage.setItem('savorelle-theme', 'dark');
        } else {
            document.documentElement.classList.add('light-mode');
            localStorage.setItem('savorelle-theme', 'light');
        }
    };

    return (
        <button
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-toggle-btn"
            style={{
                position: 'relative',
                width: '44px',
                height: '24px',
                borderRadius: '12px',
                border: '1.5px solid rgba(255,255,255,0.15)',
                background: isDark
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(242, 116, 5, 0.15)',
                cursor: 'none',
                transition: 'background 0.4s cubic-bezier(0.33, 1, 0.68, 1), border-color 0.4s ease',
                display: 'flex',
                alignItems: 'center',
                padding: '2px',
                flexShrink: 0,
            }}
        >
            {/* Sliding knob */}
            <div
                style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: isDark ? '#fff' : '#f27405',
                    transform: isDark ? 'translateX(0)' : 'translateX(20px)',
                    transition: 'transform 0.4s cubic-bezier(0.33, 1, 0.68, 1), background 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isDark
                        ? '0 1px 4px rgba(0,0,0,0.3)'
                        : '0 1px 6px rgba(242, 116, 5, 0.4)',
                }}
            >
                {/* Sun / Moon icon */}
                {isDark ? (
                    // Moon
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                ) : (
                    // Sun
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                )}
            </div>
        </button>
    );
};

export default ThemeToggle;
