import { useEffect, useRef, useState } from 'react';
import {
    AnimatePresence, animate, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform,
} from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../../data/content';
import { scrollToId } from '../../lib/scroll';
import { Magnetic } from '../UI/interactions';

const EASE = [0.16, 1, 0.3, 1];
const WORDS = ['web interfaces', 'Android apps', '3D experiences', 'AI-powered tools'];
const ROLES = ['Frontend', 'Mobile', 'Information Systems'];
const NOW = 'Studying Information Systems at UMBY, and building Tani Muda for young farmers.';

// Cursor parallax strength per layer, in px at the edge of the screen.
const DEPTH = { first: 10, last: 18, portrait: 26 };
const SPOT_RADIUS = 150;

// Letters rise out of a mask one by one.
function RisingWord({ text, ready, delay }) {
    return (
        <span className="inline-flex whitespace-pre" aria-hidden>
            {text.split('').map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                    <motion.span
                        className="inline-block"
                        initial={{ y: '105%' }}
                        animate={ready ? { y: '0%' } : undefined}
                        transition={{ delay: delay + i * 0.055, duration: 0.9, ease: EASE }}
                    >
                        {ch}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

/**
 * The name and portrait. Rendered twice: once normally, and once as the
 * "ink" version that only shows inside the cursor spotlight.
 */
function Composition({ ready, layers, ink = false }) {
    return (
        <div className="absolute inset-0" aria-hidden={ink || undefined}>
            <motion.p
                style={{ x: layers.firstX, y: layers.firstY }}
                className={`absolute left-[4%] top-[14%] lg:top-[15%] font-display font-black uppercase leading-[0.8] tracking-[-0.05em] text-[19vw] lg:text-[15vw] ${
                    ink ? 'text-white [filter:url(#outline-moss)]' : 'text-white'
                }`}
            >
                <RisingWord text="Revaldy" ready={ready} delay={0.1} />
            </motion.p>

            <motion.div
                style={{ x: layers.portraitX, y: layers.portraitY }}
                className="absolute bottom-0 left-1/2 lg:left-[56%] -translate-x-1/2 h-[56%] lg:h-[80%] aspect-square"
            >
                <motion.img
                    src="/portrait-cutout.webp"
                    alt={ink ? '' : 'Revaldy Sandy Aji'}
                    initial={{ opacity: 0, y: 60 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: 0.4, duration: 1.1, ease: EASE }}
                    draggable={false}
                    className={`h-full w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_78%,transparent)] ${
                        ink ? '[filter:grayscale(1)_contrast(1.35)_sepia(0.5)_hue-rotate(40deg)_saturate(1.6)]' : ''
                    }`}
                />
            </motion.div>

            <motion.p
                style={{ x: layers.lastX, y: layers.lastY }}
                className={`absolute right-[4%] top-[33%] lg:top-[44%] font-display font-black uppercase leading-[0.8] tracking-[-0.04em] text-[13vw] lg:text-[10.5vw] ${
                    ink ? 'text-moss' : 'text-white [filter:url(#outline-white)]'
                }`}
            >
                <RisingWord text="Sandy Aji" ready={ready} delay={0.25} />
            </motion.p>
        </div>
    );
}

function Typewriter({ text, start, delay }) {
    const [shown, setShown] = useState(0);
    useEffect(() => {
        if (!start) return;
        let i = 0;
        let timer = setTimeout(function tick() {
            i += 1;
            setShown(i);
            if (i < text.length) timer = setTimeout(tick, /[.,]/.test(text[i - 1]) ? 320 : 38);
        }, delay * 1000);
        return () => clearTimeout(timer);
    }, [start, text, delay]);

    return (
        <p className="font-mono text-[13px] leading-relaxed text-white/80 min-h-[4.5em]">
            {text.slice(0, shown)}
            <span className="ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[2px] bg-moss animate-pulse" />
        </p>
    );
}

export default function Hero({ ready }) {
    const sectionRef = useRef(null);
    const [word, setWord] = useState(0);

    useEffect(() => {
        if (!ready) return;
        const id = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2400);
        return () => clearInterval(id);
    }, [ready]);

    // Cursor position, -1..1 across the screen.
    const mx = useSpring(0, { stiffness: 70, damping: 20 });
    const my = useSpring(0, { stiffness: 70, damping: 20 });

    // Scroll parallax: layers leave at different speeds.
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
    const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    const layers = {
        firstX: useTransform(mx, (v) => v * -DEPTH.first),
        firstY: useTransform(() => my.get() * -DEPTH.first * 0.4 + scrollYProgress.get() * -160),
        lastX: useTransform(mx, (v) => v * -DEPTH.last),
        lastY: useTransform(() => my.get() * -DEPTH.last * 0.3 + scrollYProgress.get() * -60),
        portraitX: useTransform(mx, (v) => v * DEPTH.portrait),
        portraitY: useTransform(() => scrollYProgress.get() * 120),
    };

    // Ink spotlight that follows the cursor.
    const spotX = useSpring(0, { stiffness: 300, damping: 30 });
    const spotY = useSpring(0, { stiffness: 300, damping: 30 });
    const spotR = useMotionValue(0);
    const clip = useMotionTemplate`circle(${spotR}px at ${spotX}px ${spotY}px)`;
    const spotOn = useRef(false);

    const onPointerMove = (e) => {
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
        if (!ready || e.pointerType !== 'mouse') return;
        const r = sectionRef.current.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        if (!spotOn.current) {
            spotOn.current = true;
            spotX.jump(x);
            spotY.jump(y);
            animate(spotR, SPOT_RADIUS, { duration: 0.6, ease: EASE });
        }
        spotX.set(x);
        spotY.set(y);
    };

    const onPointerLeave = () => {
        mx.set(0);
        my.set(0);
        spotOn.current = false;
        animate(spotR, 0, { duration: 0.45, ease: EASE });
    };

    const latest = projects[0];
    const latestUrl = latest.live || latest.code;
    const latestLink = latestUrl
        ? { href: latestUrl, target: '_blank', rel: 'noopener noreferrer' }
        : { href: '#portfolio', onClick: (e) => { e.preventDefault(); scrollToId('portfolio'); } };

    return (
        <section
            id="hero"
            ref={sectionRef}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className="relative h-svh min-h-[620px] overflow-hidden"
        >
            <motion.div style={{ opacity: fade }} className="absolute inset-0">
                <Composition ready={ready} layers={layers} />
                <motion.div style={{ clipPath: clip }} className="absolute inset-0 hidden md:block pointer-events-none">
                    <div className="absolute inset-0 bg-ink-950/85" />
                    <Composition ready={ready} layers={layers} ink />
                </motion.div>
            </motion.div>

            {/* On small screens the copy sits over the portrait; shade it for legibility. */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-ink-950 via-ink-950/75 to-transparent lg:hidden" />

            {/* Bottom-left: what I do */}
            <motion.div
                style={{ opacity: fade }}
                className="absolute left-[4%] right-[4%] bottom-[5%] lg:right-auto lg:bottom-[8%] lg:max-w-xs z-10"
            >
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: 0.8, duration: 0.8, ease: EASE }}
                    className="flex flex-wrap gap-[0.6em] text-[11px] font-medium uppercase tracking-[0.22em] text-white/55"
                >
                    {ROLES.map((role, i) => (
                        <span key={role} className="flex gap-[0.6em]">
                            {i > 0 && <span className="text-moss">/</span>}
                            {role}
                        </span>
                    ))}
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
                    className="mt-4 font-display text-3xl md:text-4xl font-bold leading-tight tracking-tight"
                >
                    I build
                    <br />
                    <span className="relative inline-grid text-moss">
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                                key={WORDS[word]}
                                initial={{ opacity: 0, y: '0.5em', filter: 'blur(6px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, y: '-0.5em', filter: 'blur(6px)' }}
                                transition={{ duration: 0.5, ease: EASE }}
                                className="whitespace-nowrap"
                            >
                                {WORDS[word]}.
                            </motion.span>
                        </AnimatePresence>
                    </span>
                </motion.h1>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
                >
                    <div className="my-5 h-px w-10 bg-moss" />
                    <p className="text-sm leading-relaxed text-white/60 hidden sm:block">
                        Frontend and mobile developer from Yogyakarta. Clean, fast interfaces for the web and Android.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Magnetic>
                            <button
                                type="button"
                                onClick={() => scrollToId('portfolio')}
                                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.04] active:scale-95"
                            >
                                See my work
                            </button>
                        </Magnetic>
                        <Magnetic>
                            <button
                                type="button"
                                onClick={() => scrollToId('about')}
                                className="glass rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.04] active:scale-95"
                            >
                                About me
                            </button>
                        </Magnetic>
                    </div>
                </motion.div>
            </motion.div>

            {/* Right: latest project + a note that types itself */}
            <motion.div style={{ opacity: fade }} className="absolute right-[4%] top-[13%] hidden lg:block z-10 w-[min(19vw,260px)]">
                <motion.a
                    {...latestLink}
                    initial={{ opacity: 0, y: 20, rotate: 3 }}
                    animate={ready ? { opacity: 1, y: 0, rotate: 0 } : undefined}
                    transition={{ delay: 0.6, duration: 1, ease: EASE }}
                    whileHover={{ y: -4, rotate: -1.5 }}
                    className="group glass block rounded-[1.5rem] p-2"
                >
                    <div className="overflow-hidden rounded-[1.1rem] aspect-[16/10]">
                        <img src={latest.image} alt="" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-2 pt-3 pb-1">
                        <div>
                            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">Latest project</p>
                            <p className="font-semibold">{latest.title}</p>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-moss text-ink-950 transition-transform group-hover:rotate-45">
                            <FiArrowUpRight />
                        </span>
                    </div>
                </motion.a>
            </motion.div>

            <motion.div style={{ opacity: fade }} className="absolute right-[4%] bottom-[8%] hidden lg:block z-10 w-[min(22vw,300px)]">
                <motion.div
                    initial={{ opacity: 0, y: 20, rotate: -3 }}
                    animate={ready ? { opacity: 1, y: 0, rotate: -1.5 } : undefined}
                    transition={{ delay: 0.75, duration: 1, ease: EASE }}
                    className="glass rounded-[1.5rem] p-5"
                >
                    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
                        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle" />
                        Right now
                    </p>
                    <Typewriter text={NOW} start={ready} delay={1.6} />
                </motion.div>
            </motion.div>
        </section>
    );
}
