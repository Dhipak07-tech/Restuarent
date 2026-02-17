import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLDivElement>(null);
    const pos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [cursorLabel, setCursorLabel] = useState('');
    const rafId = useRef<number>(0);

    useEffect(() => {
        // Hide on touch devices
        if ('ontouchstart' in window) return;

        const handleMouseMove = (e: MouseEvent) => {
            pos.current = { x: e.clientX, y: e.clientY };

            // Move dot immediately (no lag)
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
            }
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        // Detect hovering on interactive elements
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const interactive = target.closest('a, button, [role="button"], .cursor-hover, input, select, textarea');
            const zoomTarget = target.closest('.cursor-zoom');

            if (zoomTarget) {
                setIsHovering(true);
                setCursorLabel('Explore');
            } else if (interactive) {
                setIsHovering(true);
                setCursorLabel('');
            } else {
                setIsHovering(false);
                setCursorLabel('');
            }
        };

        // Smooth ring follow using lerp
        const animate = () => {
            const lerp = 0.12; // Lower = smoother lag
            ringPos.current.x += (pos.current.x - ringPos.current.x) * lerp;
            ringPos.current.y += (pos.current.y - ringPos.current.y) * lerp;

            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
            }
            if (labelRef.current) {
                labelRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
            }

            rafId.current = requestAnimationFrame(animate);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);
        rafId.current = requestAnimationFrame(animate);

        // Hide default cursor
        document.documentElement.style.cursor = 'none';
        document.body.style.cursor = 'none';

        // Add cursor: none to all interactive elements
        const style = document.createElement('style');
        style.id = 'custom-cursor-style';
        style.textContent = '*, *::before, *::after { cursor: none !important; }';
        document.head.appendChild(style);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
            cancelAnimationFrame(rafId.current);
            document.documentElement.style.cursor = '';
            document.body.style.cursor = '';
            const el = document.getElementById('custom-cursor-style');
            if (el) el.remove();
        };
    }, []);

    // Hide on touch devices
    if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

    return (
        <>
            {/* Inner dot — follows cursor exactly */}
            <div
                ref={dotRef}
                className="cursor-dot"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: isHovering ? '6px' : '8px',
                    height: isHovering ? '6px' : '8px',
                    backgroundColor: '#f27405',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 100001,
                    transition: 'width 0.4s cubic-bezier(0.16,1,0.3,1), height 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease',
                    mixBlendMode: 'difference',
                    opacity: isClicking ? 0.6 : 1,
                }}
            />
            {/* Outer ring — follows with smooth delay */}
            <div
                ref={ringRef}
                className="cursor-ring"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: isHovering ? '64px' : '40px',
                    height: isHovering ? '64px' : '40px',
                    border: `1.5px solid ${isHovering ? '#f27405' : 'rgba(128,128,128,0.5)'}`,
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 100001,
                    transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1), height 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, background-color 0.4s ease',
                    backgroundColor: isHovering ? 'rgba(242, 116, 5, 0.06)' : 'transparent',
                    opacity: isClicking ? 0.5 : 1,
                }}
            />
            {/* Cursor label (for zoom targets) */}
            {cursorLabel && (
                <div
                    ref={labelRef}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        pointerEvents: 'none',
                        zIndex: 100001,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: '48px',
                    }}
                >
                    <span
                        style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: '#f27405',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {cursorLabel}
                    </span>
                </div>
            )}
        </>
    );
};

export default CustomCursor;
