import React, { useRef, useEffect, useState, useCallback } from 'react';

/* ── Frame URLs via Vite glob (eager) ── */
const frameModules = import.meta.glob(
    '../Image_sequence/Whisk_yzy2kty5qgzwidmw0sz4ajytktmxqtlwugz40sm_*.jpg',
    { eager: true, import: 'default' }
) as Record<string, string>;

const framePaths = Object.entries(frameModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url as string);

const TOTAL = framePaths.length;

/* ── Timing ── */
const PLAY_DURATION = 4500;   // ms — slower, more cinematic playback
const EXIT_DURATION = 1400;   // ms — longer, smoother cross-dissolve

/* ── Cinematic ease: very gentle in → smooth linear → very gentle out ── */
function cinematicEase(t: number): number {
    // Longer ease-in and ease-out ramps for smoother feel
    if (t < 0.15) {
        const p = t / 0.15;
        return 0.15 * (p * p * p);                          // cubic ease-in
    }
    if (t > 0.85) {
        const p = (t - 0.85) / 0.15;
        return 0.85 + 0.15 * (1 - Math.pow(1 - p, 3));     // cubic ease-out
    }
    return t;
}

interface Props {
    onTransitionStart: () => void;   // Signals App: start cross-dissolve NOW
}

const SplashScreen: React.FC<Props> = ({ onTransitionStart }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const grainRef = useRef<HTMLCanvasElement>(null);
    const imgs = useRef<HTMLImageElement[]>([]);
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<'load' | 'play' | 'exit' | 'done'>('load');
    const t0 = useRef(0);
    const prevIdx = useRef(-1);
    const fired = useRef(false);

    /* ── Lock scroll ── */
    useEffect(() => {
        const orig = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = orig; };
    }, []);

    useEffect(() => {
        if (phase === 'done') document.body.style.overflow = '';
    }, [phase]);

    /* ── Preload frames ── */
    useEffect(() => {
        const arr: HTMLImageElement[] = new Array(TOTAL);
        let loaded = 0;

        framePaths.forEach((src, i) => {
            const img = new Image();
            img.decoding = 'async';
            img.src = src;
            img.onload = () => {
                loaded++;
                setProgress(loaded / TOTAL);
            };
            arr[i] = img;
        });

        imgs.current = arr;
    }, []);

    /* ── Canvas sizing ── */
    const sizeCanvas = useCallback(() => {
        const c = canvasRef.current;
        if (!c) return;
        const dpr = devicePixelRatio || 1;
        const w = innerWidth;
        const h = innerHeight;
        c.width = w * dpr;
        c.height = h * dpr;
        c.style.width = w + 'px';
        c.style.height = h + 'px';
        c.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }, []);

    useEffect(() => {
        sizeCanvas();
        addEventListener('resize', sizeCanvas);
        return () => removeEventListener('resize', sizeCanvas);
    }, [sizeCanvas]);

    /* ── Film grain texture ── */
    useEffect(() => {
        const gc = grainRef.current;
        if (!gc) return;
        const ctx = gc.getContext('2d');
        if (!ctx) return;
        gc.width = 256;
        gc.height = 256;
        const id = ctx.createImageData(256, 256);
        const d = id.data;
        for (let i = 0; i < d.length; i += 4) {
            const v = Math.random() * 255;
            d[i] = d[i + 1] = d[i + 2] = v;
            d[i + 3] = 10;
        }
        ctx.putImageData(id, 0, 0);
    }, []);

    /* ── Draw frame with motion-blur blend ── */
    const draw = useCallback((idx: number, fadeAlpha: number = 1) => {
        const c = canvasRef.current;
        const ctx = c?.getContext('2d');
        const im = imgs.current[idx];
        if (!c || !ctx || !im?.complete) return;

        const dpr = devicePixelRatio || 1;
        const w = c.width / dpr;
        const h = c.height / dpr;

        const s = Math.max(w / im.naturalWidth, h / im.naturalHeight);
        const sw = im.naturalWidth * s;
        const sh = im.naturalHeight * s;

        // Motion-blur: softer blend for smoother inter-frame transitions
        if (idx !== prevIdx.current && prevIdx.current >= 0) {
            ctx.globalAlpha = 0.25;   // 25% ghosting from previous frame
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, w, h);
            ctx.globalAlpha = 1;
        } else {
            ctx.clearRect(0, 0, w, h);
        }

        ctx.globalAlpha = fadeAlpha;
        ctx.filter = 'contrast(1.04) saturate(1.03)';
        ctx.drawImage(im, (w - sw) / 2, (h - sh) / 2, sw, sh);
        ctx.filter = 'none';
        ctx.globalAlpha = 1;

        prevIdx.current = idx;
    }, []);

    /* ── Start play ── */
    useEffect(() => {
        if (progress < 1 || phase !== 'load') return;
        const id = setTimeout(() => setPhase('play'), 120);
        return () => clearTimeout(id);
    }, [progress, phase]);

    /* ── Main RAF loop ── */
    useEffect(() => {
        if (phase !== 'play') return;

        let raf: number;
        t0.current = performance.now();
        fired.current = false;

        const tick = (now: number) => {
            const elapsed = now - t0.current;
            const lin = Math.min(1, elapsed / PLAY_DURATION);
            const eased = cinematicEase(lin);
            const idx = Math.min(TOTAL - 1, Math.floor(eased * TOTAL));

            // Smooth canvas fade-in over first 600ms
            const c = canvasRef.current;
            if (c) {
                c.style.opacity = String(Math.min(1, elapsed / 600));
            }

            draw(idx);

            // When we reach the last frame → immediately begin cross-dissolve
            // No hold phase, no dead time — instant connected transition
            if (idx >= TOTAL - 1 && !fired.current) {
                fired.current = true;
                onTransitionStart();        // Hero animations + homepage fade-in start NOW
                setPhase('exit');
                return;                     // stop the loop
            }

            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [phase, draw, onTransitionStart]);

    /* ── Exit: remove from DOM after cross-dissolve completes ── */
    useEffect(() => {
        if (phase !== 'exit') return;
        const id = setTimeout(() => setPhase('done'), EXIT_DURATION + 100);
        return () => clearTimeout(id);
    }, [phase]);

    if (phase === 'done') return null;

    const isExiting = phase === 'exit';

    return (
        <div
            className="fixed inset-0"
            style={{
                zIndex: 100000,
                background: '#000',
                overflow: 'hidden',
                opacity: isExiting ? 0 : 1,
                transition: isExiting
                    ? `opacity ${EXIT_DURATION}ms cubic-bezier(0.33, 1, 0.68, 1)`
                    : 'none',
                pointerEvents: isExiting ? 'none' : 'auto',
            }}
        >
            {/* Canvas with gentle zoom during playback */}
            <div
                className="absolute inset-0"
                style={{
                    transform: isExiting
                        ? 'scale(1.06)'
                        : phase === 'play'
                            ? 'scale(1.02)'
                            : 'scale(1)',
                    filter: isExiting ? 'blur(3px)' : 'blur(0px)',
                    transition: isExiting
                        ? `transform ${EXIT_DURATION}ms cubic-bezier(0.33, 1, 0.68, 1), filter ${EXIT_DURATION}ms cubic-bezier(0.33, 1, 0.68, 1)`
                        : `transform ${PLAY_DURATION}ms linear`,
                    willChange: 'transform, filter',
                }}
            >
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0"
                    style={{ opacity: 0 }}
                />
            </div>

            {/* Subtle dark overlay during exit */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: '#0a0a0a',
                    opacity: isExiting ? 0.4 : 0,
                    transition: `opacity ${EXIT_DURATION}ms cubic-bezier(0.33, 1, 0.68, 1)`,
                }}
            />

            {/* Vignette */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)',
                }}
            />

            {/* Film grain */}
            <canvas
                ref={grainRef}
                className="absolute inset-0 pointer-events-none"
                style={{
                    width: '100%',
                    height: '100%',
                    opacity: phase === 'play' ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    mixBlendMode: 'overlay',
                    imageRendering: 'pixelated',
                }}
            />

            {/* Loading screen */}
            <div
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{
                    opacity: phase === 'load' ? 1 : 0,
                    transition: 'opacity 0.4s ease',
                    pointerEvents: 'none',
                }}
            >
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4 tracking-tight">
                    Savorelle
                </h1>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6">
                    Fine Dining Experience
                </p>
                <div className="w-48 h-[1.5px] bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full rounded-full"
                        style={{
                            width: `${Math.round(progress * 100)}%`,
                            background: 'linear-gradient(90deg, #f27405, #ff9a44)',
                            transition: 'width 0.15s ease-out',
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
