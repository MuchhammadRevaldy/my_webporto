import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

const finePointer = () => window.matchMedia('(pointer: fine)').matches;

// Pulls its child toward the cursor while hovered.
export function Magnetic({ children, strength = 0.35, className = '' }) {
    const x = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });
    const y = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });

    const onMove = (e) => {
        if (!finePointer()) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const reset = () => { x.set(0); y.set(0); };

    return (
        <motion.div style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className={`inline-block ${className}`}>
            {children}
        </motion.div>
    );
}

// A glass panel with a soft light that follows the cursor.
export function Spotlight({ as = 'div', className = '', innerClassName = '', children, color = 'rgba(255,255,255,0.14)', ...rest }) {
    const mx = useMotionValue(-400);
    const my = useMotionValue(-400);
    const background = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
    const Tag = motion[as];

    return (
        <Tag
            {...rest}
            onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                mx.set(e.clientX - r.left);
                my.set(e.clientY - r.top);
            }}
            onPointerLeave={() => { mx.set(-400); my.set(-400); }}
            className={`relative overflow-hidden ${className}`}
        >
            <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background }} />
            <div className={`relative h-full ${innerClassName}`}>{children}</div>
        </Tag>
    );
}

// Tilts in 3D toward the cursor, with a glare that tracks it.
export function Tilt({ children, className = '', max = 10 }) {
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const sx = useSpring(px, { stiffness: 160, damping: 18 });
    const sy = useSpring(py, { stiffness: 160, damping: 18 });
    const rotateY = useTransform(sx, [0, 1], [-max, max]);
    const rotateX = useTransform(sy, [0, 1], [max, -max]);
    const gx = useTransform(sx, (v) => `${v * 100}%`);
    const gy = useTransform(sy, (v) => `${v * 100}%`);
    const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.28), transparent 55%)`;

    return (
        <div style={{ perspective: 1000 }} className={className}>
            <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                onPointerMove={(e) => {
                    if (!finePointer()) return;
                    const r = e.currentTarget.getBoundingClientRect();
                    px.set((e.clientX - r.left) / r.width);
                    py.set((e.clientY - r.top) / r.height);
                }}
                onPointerLeave={() => { px.set(0.5); py.set(0.5); }}
                className="relative"
            >
                {children}
                <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay" style={{ background: glare }} />
            </motion.div>
        </div>
    );
}

// Counts up to a number the first time it scrolls into view.
export function CountUp({ value, suffix = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const [shown, setShown] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, value, {
            duration: 1.4,
            ease: [0.32, 0.72, 0, 1],
            onUpdate: (v) => setShown(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, value]);

    return <span ref={ref}>{shown}{suffix}</span>;
}
