import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';

const WORD = 'PORTFOLIO';
// The camera dives into the solid stem of the "I" so the screen fills with
// paper colour, which is where the light portfolio section begins.
const TARGET = WORD.lastIndexOf('I');
const MAX_SCALE = 70;

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

export default function PortfolioIntro() {
    const sectionRef = useRef(null);
    const wordRef = useRef(null);
    const targetRef = useRef(null);
    const [origin, setOrigin] = useState('50% 50%');
    // Distance from the target letter to the centre of the screen.
    const offsetX = useMotionValue(0);
    const offsetY = useMotionValue(0);

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

    // Exponential zoom reads as constant speed to the eye.
    const scale = useTransform(scrollYProgress, (v) => Math.pow(MAX_SCALE, clamp01((v - 0.04) / 0.5)));
    const captionOpacity = useTransform(scrollYProgress, [0.02, 0.12], [1, 0]);
    // Glide the letter to the centre while the zoom is still gentle.
    const glide = useTransform(scrollYProgress, [0.02, 0.32], [0, 1], { clamp: true });
    const x = useTransform(() => glide.get() * offsetX.get());
    const y = useTransform(() => glide.get() * offsetY.get());
    const fillOpacity = useTransform(scrollYProgress, [0.36, 0.48], [0, 1]);

    useLayoutEffect(() => {
        const place = () => {
            const word = wordRef.current;
            const letter = targetRef.current;
            if (!word || !letter) return;
            // Ratios of rects are unaffected by the current scale.
            const w = word.getBoundingClientRect();
            const l = letter.getBoundingClientRect();
            const x = ((l.left + l.width / 2 - w.left) / w.width) * 100;
            const y = ((l.top + l.height / 2 - w.top) / w.height) * 100;
            setOrigin(`${x}% ${y}%`);

            // Offsets use untransformed layout sizes (the word is centred
            // horizontally in the sticky frame, which is its offsetParent).
            const stage = word.parentElement;
            offsetX.set(word.offsetWidth * (0.5 - x / 100));
            offsetY.set(stage.clientHeight / 2 - (word.offsetTop + (y / 100) * word.offsetHeight));
        };
        place();
        document.fonts?.ready.then(place);
        window.addEventListener('resize', place);
        return () => window.removeEventListener('resize', place);
    }, [offsetX, offsetY]);

    return (
        <div ref={sectionRef} id="portfolio-intro" className="relative h-[200vh]" aria-hidden>
            <div className="sticky top-0 h-svh overflow-hidden flex flex-col items-center justify-center">
                <motion.h2
                    ref={wordRef}
                    style={{ x, y, scale, transformOrigin: origin }}
                    className="font-display font-black tracking-[-0.05em] leading-[0.8] text-paper text-[17vw] will-change-transform"
                >
                    {WORD.split('').map((ch, i) => (
                        <span key={i} ref={i === TARGET ? targetRef : undefined}>{ch}</span>
                    ))}
                </motion.h2>
                <motion.p style={{ opacity: captionOpacity }} className="mt-8 text-sm md:text-base text-white/50 tracking-wide">
                    Selected work, 2022 – 2025 · keep scrolling
                </motion.p>
                <motion.div style={{ opacity: fillOpacity }} className="absolute inset-0 bg-paper pointer-events-none" />
            </div>
        </div>
    );
}
