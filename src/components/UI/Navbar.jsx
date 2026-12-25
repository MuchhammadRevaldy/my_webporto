import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion';
import { scrollToId } from '../../lib/scroll';

const NAV_ITEMS = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Contact', id: 'contact' },
];

// Everything after this point of the portfolio intro sits on light paper.
const LIGHT_FROM = 0.42;

function usePastIntro() {
    const [past, setPast] = useState(false);
    useEffect(() => {
        let frame = 0;
        const check = () => {
            frame = 0;
            const intro = document.getElementById('portfolio-intro');
            if (!intro) return;
            const travel = intro.offsetHeight - window.innerHeight;
            setPast(window.scrollY >= intro.offsetTop + travel * LIGHT_FROM);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
        check();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);
    return past;
}

// Inner padding of the track; the lens copy is offset by this much.
const PAD = 6;
const LENS_SPRING = { stiffness: 380, damping: 32, mass: 0.9 };
const LIFT = 1.32;

// A real label fades out wherever the lens covers it, so only the
// magnified copy inside the lens is ever visible there.
function NavLabel({ children, rect, sx, sw, scale, stretch }) {
    const opacity = useTransform(() => {
        if (!rect) return 1;
        const lensHalf = (sw.get() * scale.get() * stretch.get()) / 2;
        const lensCenter = sx.get() + sw.get() / 2;
        const labelHalf = rect.width / 2;
        const gap = Math.abs(rect.left + labelHalf - lensCenter) - lensHalf;
        // gap < 0 means the lens edge has crossed into the label's box.
        return Math.min(Math.max((gap + labelHalf * 0.6) / (labelHalf * 0.6), 0), 1);
    });
    return <motion.span style={{ opacity }} className="relative">{children}</motion.span>;
}

export default function Navbar({ ready = true }) {
    const [active, setActive] = useState('hero');
    const [lifted, setLifted] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [rects, setRects] = useState([]);

    const trackRef = useRef(null);
    const itemRefs = useRef([]);
    const lockUntil = useRef(0);
    const dragOrigin = useRef(null);
    const settleTimer = useRef(null);

    const x = useMotionValue(0);
    const w = useMotionValue(0);
    const sx = useSpring(x, LENS_SPRING);
    const sw = useSpring(w, LENS_SPRING);

    // The lens holds a copy of the labels that it slides against,
    // so scaling the lens magnifies whatever is underneath it.
    const copyX = useTransform(sx, (v) => PAD - v);

    // Stretch the lens in the direction of travel, like liquid.
    const velocity = useVelocity(sx);
    const stretch = useTransform(velocity, [-2500, 0, 2500], [1.18, 1, 1.18], { clamp: true });

    const light = usePastIntro();

    const lensScale = useSpring(1, { stiffness: 420, damping: 22 });
    useEffect(() => { lensScale.set(lifted ? LIFT : 1); }, [lifted, lensScale]);
    const activeIndex = NAV_ITEMS.findIndex((item) => item.id === active);

    const measure = useCallback(() => {
        setRects(itemRefs.current.map((el) => ({ left: el.offsetLeft, width: el.offsetWidth })));
    }, []);

    useLayoutEffect(() => {
        measure();
        window.addEventListener('resize', measure);
        document.fonts?.ready.then(measure);
        return () => window.removeEventListener('resize', measure);
    }, [measure]);

    // Lift the lens for the length of a slide, then let it settle.
    const pulse = useCallback(() => {
        setLifted(true);
        clearTimeout(settleTimer.current);
        settleTimer.current = setTimeout(() => setLifted(false), 420);
    }, []);

    // Follow the active item, unless the user is holding the lens.
    const firstPlacement = useRef(true);
    useEffect(() => {
        const rect = rects[activeIndex];
        if (!rect || dragging) return;
        x.set(rect.left);
        w.set(rect.width);
        if (firstPlacement.current) {
            sx.jump(rect.left);
            sw.jump(rect.width);
            firstPlacement.current = false;
        }
    }, [activeIndex, rects, dragging, x, w, sx, sw]);

    // Track which section is on screen.
    useEffect(() => {
        // The zoom intro counts as part of Portfolio.
        const ids = [...NAV_ITEMS.map((item) => item.id), 'portfolio-intro'];
        const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                if (Date.now() < lockUntil.current) return;
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id === 'portfolio-intro' ? 'portfolio' : entry.target.id);
                });
            },
            { rootMargin: '-45% 0px -45% 0px' },
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const go = useCallback((id) => {
        if (id !== active) pulse();
        lockUntil.current = Date.now() + 1400;
        setActive(id);
        scrollToId(id);
    }, [active, pulse]);

    const nearestIndex = (left) => {
        const center = left + w.get() / 2;
        let best = 0;
        rects.forEach((r, i) => {
            const d = Math.abs(r.left + r.width / 2 - center);
            if (d < Math.abs(rects[best].left + rects[best].width / 2 - center)) best = i;
        });
        return best;
    };

    const trackLeft = (event) => event.clientX - trackRef.current.getBoundingClientRect().left;

    const onPointerDown = (event) => {
        if (!rects.length) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        dragOrigin.current = { startX: event.clientX, moved: false };
        setDragging(true);
        setLifted(true);
        clearTimeout(settleTimer.current);
    };

    const onPointerMove = (event) => {
        if (!dragOrigin.current) return;
        if (Math.abs(event.clientX - dragOrigin.current.startX) > 4) dragOrigin.current.moved = true;
        if (!dragOrigin.current.moved) return;

        const first = rects[0];
        const last = rects[rects.length - 1];
        const width = w.get();
        const left = Math.min(Math.max(trackLeft(event) - width / 2, first.left), last.left + last.width - width);
        x.set(left);

        // Let the lens grow or shrink to the item it is passing over.
        const i = nearestIndex(left);
        w.set(rects[i].width);
    };

    const onPointerUp = (event) => {
        if (!dragOrigin.current) return;
        const { moved } = dragOrigin.current;
        dragOrigin.current = null;

        const index = moved
            ? nearestIndex(x.get())
            : rects.findIndex((r) => {
                const px = trackLeft(event);
                return px >= r.left && px <= r.left + r.width;
            });

        setDragging(false);
        settleTimer.current = setTimeout(() => setLifted(false), 260);
        if (index >= 0) go(NAV_ITEMS[index].id);
    };

    const labelClass = light ? 'text-slate-600' : 'text-white/70';
    const activeLabelClass = light ? 'text-tint' : 'text-white';

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 140, damping: 18, delay: 0.3 }}
            className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50"
            aria-label="Primary"
        >
            <div
                ref={trackRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                className={`relative flex rounded-full select-none touch-none cursor-pointer transition-[background,border-color,box-shadow] duration-500 ${light ? 'glass-light' : 'glass !bg-ink-950/55'}`}
                style={{ padding: PAD }}
            >
                {/* The glass lens */}
                <motion.div
                    aria-hidden
                    className="absolute left-0 z-10 rounded-full overflow-hidden pointer-events-none"
                    style={{ x: sx, width: sw, top: PAD, bottom: PAD, scaleX: stretch }}
                >
                    <motion.div
                        className="relative h-full w-full rounded-full overflow-hidden backdrop-blur-[6px] backdrop-saturate-150"
                        style={{ scale: lensScale }}
                    >
                        {/* Fill: tinted when resting, nearly clear while lifted */}
                        <motion.div
                            className={`absolute inset-0 rounded-full ${light ? 'bg-tint/12' : 'bg-white/16'}`}
                            animate={{ opacity: lifted ? 0.25 : 1 }}
                            transition={{ duration: 0.2 }}
                        />
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={{
                                boxShadow: lifted
                                    ? 'inset 0 1px 1px rgba(255,255,255,0.95), inset 0 -2px 3px rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.5), 0 8px 24px rgba(0,0,0,0.25)'
                                    : 'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.08), 0 0 0 rgba(0,0,0,0)',
                            }}
                            transition={{ duration: 0.25 }}
                        />
                        {/* Magnified copy of the labels */}
                        <motion.div className="absolute top-0 left-0 flex h-full" style={{ x: copyX }}>
                            {NAV_ITEMS.map((item) => (
                                <span
                                    key={item.id}
                                    className={`flex items-center px-3.5 md:px-5 text-[13px] md:text-sm font-medium whitespace-nowrap ${activeLabelClass}`}
                                >
                                    {item.label}
                                </span>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>

                {NAV_ITEMS.map((item, i) => (
                    <button
                        key={item.id}
                        ref={(el) => { itemRefs.current[i] = el; }}
                        type="button"
                        onClick={(e) => { if (e.detail === 0) go(item.id); }}
                        aria-current={active === item.id ? 'page' : undefined}
                        className={`relative px-3.5 md:px-5 py-2 text-[13px] md:text-sm font-medium whitespace-nowrap rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-tint ${labelClass}`}
                    >
                        <NavLabel rect={rects[i]} sx={sx} sw={sw} scale={lensScale} stretch={stretch}>
                            {item.label}
                        </NavLabel>
                    </button>
                ))}
            </div>
        </motion.nav>
    );
}
