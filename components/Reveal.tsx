import React, { useRef, useEffect, useState, ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
    duration?: number;
    distance?: number;
    scale?: boolean;
    threshold?: number;
    style?: React.CSSProperties;
}

const EASE = 'cubic-bezier(0.33, 1, 0.68, 1)'; // calmer expo.out — refined luxury easing

const Reveal: React.FC<RevealProps> = ({
    children,
    className = '',
    delay = 0,
    direction = 'up',
    duration = 0.8,
    distance = 36,
    scale = false,
    threshold = 0.12,
    style = {},
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold, rootMargin: '0px 0px -60px 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    const getInitialTransform = (): string => {
        const parts: string[] = [];
        switch (direction) {
            case 'up': parts.push(`translateY(${distance}px)`); break;
            case 'down': parts.push(`translateY(-${distance}px)`); break;
            case 'left': parts.push(`translateX(${distance}px)`); break;
            case 'right': parts.push(`translateX(-${distance}px)`); break;
        }
        if (scale) parts.push('scale(0.96)');
        return parts.join(' ');
    };

    const revealStyle: React.CSSProperties = {
        ...style,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0,0,0) scale(1)' : getInitialTransform(),
        transition: `opacity ${duration}s ${EASE} ${delay}s, transform ${duration}s ${EASE} ${delay}s`,
        willChange: 'opacity, transform',
    };

    return (
        <div ref={ref} className={className} style={revealStyle}>
            {children}
        </div>
    );
};

export default Reveal;
