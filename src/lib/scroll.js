import Lenis from 'lenis';

let lenis = null;
let locked = false;

export function startSmoothScroll() {
    if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

    lenis = new Lenis({ lerp: 0.1 });
    if (locked) lenis.stop();
    let frame;
    const raf = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
        lenis = null;
    };
}

// Freezes page scrolling, e.g. while the opening splash plays.
export function setScrollLocked(value) {
    locked = value;
    document.documentElement.style.overflow = value ? 'hidden' : '';
    if (lenis) {
        if (value) lenis.stop();
        else lenis.start();
    }
}

export function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.2 });
    else el.scrollIntoView({ behavior: 'smooth' });
}
