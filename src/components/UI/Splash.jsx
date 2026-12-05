import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion';
import { setScrollLocked } from '../../lib/scroll';

const EASE = [0.16, 1, 0.3, 1];
const OPEN_EASE = [0.76, 0, 0.24, 1];

// Seconds from mount.
const TIMING = {
    draw: 0.15,      // outline of the name sweeps in
    drawFor: 0.8,
    flood: 0.75,     // a disc of colour floods the letters
    floodFor: 0.7,
    open: 1.6,       // the splash opens from the centre
    openFor: 0.9,
};

const ROLES = ['Frontend', 'Mobile', 'Information Systems'];

/**
 * Opening splash: the name is drawn in outline, flooded with colour,
 * then the screen opens through a growing circle onto the hero.
 * Click, tap or any key skips straight to the opening.
 */
export default function Splash({ onOpen }) {
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [done, setDone] = useState(reduced);
    const opening = useRef(false);
    // useId output can hold characters that break url(#id) references.
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
    const drawId = `splash-draw-${uid}`;
    const floodId = `splash-flood-${uid}`;

    const hole = useMotionValue(0);
    const edge = useTransform(hole, (r) => Math.max(r - 1, 0));
    const mask = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${edge}px, #000 ${hole}px)`;

    const [percent, setPercent] = useState(0);

    const open = useCallback(() => {
        if (opening.current) return;
        opening.current = true;
        onOpen();
        const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24;
        animate(hole, radius, { duration: TIMING.openFor, ease: OPEN_EASE }).then(() => {
            setScrollLocked(false);
            setDone(true);
        });
    }, [hole, onOpen]);

    useEffect(() => {
        if (reduced) {
            onOpen();
            return;
        }
        setScrollLocked(true);
        const counter = animate(0, 100, {
            duration: TIMING.open - 0.15,
            ease: [0.4, 0, 0.2, 1],
            onUpdate: (v) => setPercent(Math.round(v)),
        });
        const timer = setTimeout(open, TIMING.open * 1000);
        window.addEventListener('keydown', open);
        return () => {
            counter.stop();
            clearTimeout(timer);
            window.removeEventListener('keydown', open);
            setScrollLocked(false);
        };
    }, [open, onOpen, reduced]);

    if (done) return null;

    const name = (
        <>
            <text x="500" y="215" fontSize="245" letterSpacing="-6">REVALDY</text>
            <text x="500" y="392" fontSize="150" letterSpacing="-2">SANDY AJI</text>
        </>
    );

    return (
        <motion.div
            aria-hidden
            onPointerDown={open}
            style={{ maskImage: mask, WebkitMaskImage: mask }}
            className="fixed inset-0 z-[80] flex flex-col bg-ink-950 text-white select-none cursor-pointer"
        >
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="px-6 md:px-[4%] pt-7 flex gap-[0.6em] text-[11px] font-medium uppercase tracking-[0.22em] text-white/55"
            >
                {ROLES.map((role, i) => (
                    <span key={role} className="flex gap-[0.6em]">
                        {i > 0 && <span className="text-moss">/</span>}
                        {role}
                    </span>
                ))}
            </motion.p>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg viewBox="0 20 1000 400" className="w-[min(88vw,130svh)] font-display font-black overflow-visible" textAnchor="middle">
                    <defs>
                        <clipPath id={drawId}>
                            <motion.rect
                                x="0" y="0" width="1000" height="440"
                                style={{ originX: 0 }}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ delay: TIMING.draw, duration: TIMING.drawFor, ease: EASE }}
                            />
                        </clipPath>
                        <clipPath id={floodId}>
                            <motion.circle
                                cx="0" cy="220" r="60"
                                initial={{ x: -260, scale: 1 }}
                                animate={{ x: 500, scale: 13 }}
                                transition={{ delay: TIMING.flood, duration: TIMING.floodFor, ease: OPEN_EASE }}
                            />
                        </clipPath>
                    </defs>

                    {/* Outline pass */}
                    <g clipPath={`url(#${drawId})`} fill="#fff" filter="url(#outline-faint)">
                        {name}
                    </g>

                    {/* Flood pass */}
                    <g clipPath={`url(#${floodId})`}>
                        <g fill="#ffffff"><text x="500" y="215" fontSize="245" letterSpacing="-6">REVALDY</text></g>
                        <g fill="#9db37a"><text x="500" y="392" fontSize="150" letterSpacing="-2">SANDY AJI</text></g>
                    </g>
                </svg>
            </div>

            <div className="mt-auto px-6 md:px-[4%] pb-7 flex items-end justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
                <span>Portfolio · {new Date().getFullYear()}</span>
                <span className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white tabular-nums normal-case">
                    {percent}
                    <span className="text-white/35">%</span>
                </span>
            </div>
        </motion.div>
    );
}
