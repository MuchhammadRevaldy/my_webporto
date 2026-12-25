import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiFileText, FiArrowRight, FiMapPin, FiBookOpen, FiSmartphone, FiGithub } from 'react-icons/fi';
import { SiKotlin, SiLaravel, SiReact, SiThreedotjs } from 'react-icons/si';
import { profile, education, experience, projects, achievements } from '../../data/content';
import { scrollToId } from '../../lib/scroll';
import { Magnetic, Spotlight } from '../UI/interactions';
import CardStack from '../UI/CardStack';

const EASE = [0.32, 0.72, 0, 1];

const reveal = (delay = 0, y = 32) => ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, delay, ease: EASE },
});

const awards = achievements.filter((a) => a.image);
const certifications = achievements.filter((a) => !a.image);

const stacks = [
    {
        tab: 'projects',
        title: 'Projects',
        count: projects.length,
        description: `${projects.slice(0, 3).map((p) => p.title).join(', ')} and more: web, Android and 3D work from GitHub.`,
        cards: projects.map((p) => ({ key: p.id, image: p.image, title: p.title, focus: 'top' })),
    },
    {
        tab: 'achievements',
        title: 'Awards',
        count: awards.length,
        description: 'Podium finishes and finals in cloud computing and programming competitions.',
        cards: awards.map((a) => ({ key: a.id, image: a.image, title: a.title, focus: 'top' })),
    },
    {
        tab: 'achievements',
        title: 'Certifications',
        count: certifications.length,
        description: 'Professional networking certifications from BNSP and MikroTik.',
        cards: certifications.map((c) => ({ key: c.id, title: c.title, subtitle: c.detail })),
    },
];

function openPortfolio(tab) {
    window.dispatchEvent(new CustomEvent('portfolio:tab', { detail: tab }));
    scrollToId('portfolio');
}

function Badge({ item }) {
    return (
        <span className="absolute left-1.5 top-2.5 h-10 w-10 transition-transform duration-300 group-hover:scale-110">
            {item.current && <span className="absolute -inset-1 rounded-full border border-moss/60 animate-ping" />}
            {item.logo ? (
                <img src={item.logo} alt="" className="relative h-full w-full rounded-full bg-white object-contain p-1 ring-1 ring-white/20" />
            ) : (
                <span
                    className="relative flex h-full w-full items-center justify-center rounded-full text-[10px] font-bold tracking-tight text-white ring-1 ring-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                    style={{ background: `linear-gradient(140deg, hsl(${item.hue} 55% 48%), hsl(${item.hue + 30} 45% 28%))` }}
                >
                    {item.mark}
                </span>
            )}
        </span>
    );
}

function Timeline({ title, items }) {
    const listRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 85%', 'end 60%'] });
    const line = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

    return (
        <Spotlight {...reveal(0.1)} className="glass rounded-[2rem]" innerClassName="p-6 md:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/50 mb-6">{title}</h3>
            <ol ref={listRef} className="relative space-y-3">
                <span aria-hidden className="absolute left-[25px] top-6 bottom-6 w-px bg-white/10" />
                <motion.span aria-hidden style={{ scaleY: line }} className="absolute left-[25px] top-6 bottom-6 w-px origin-top bg-gradient-to-b from-moss to-moss/20" />
                {items.map((item, i) => (
                    <motion.li
                        key={item.title + item.period}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                        className="group relative rounded-2xl py-3 pl-16 pr-3 transition-colors hover:bg-white/[0.04]"
                    >
                        <Badge item={item} />
                        <div className="transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <p className="font-semibold text-white">{item.title}</p>
                                <span className="text-xs font-medium text-white/45 tabular-nums">{item.period}</span>
                            </div>
                            <p className="text-sm text-white/60 mt-0.5">{item.place}</p>
                            {item.note && <p className="text-sm text-white/45 mt-2 leading-relaxed">{item.note}</p>}
                        </div>
                    </motion.li>
                ))}
            </ol>
        </Spotlight>
    );
}

// ---------------------------------------------------------------------------
// Intro: a pinned statement whose words light up with scroll, surrounded by
// floating glass pieces that drift past at different depths.
// ---------------------------------------------------------------------------

const STATEMENT =
    'I turn real problems into interfaces that feel obvious. Android tools for a factory floor, 3D anatomy in the browser, and an app that walks young farmers through a planting season.';

// Words that get the accent colour once lit.
const ACCENT = new Set(['obvious.', 'factory', 'floor,', '3D', 'anatomy', 'young', 'farmers']);

function Word({ word, progress, range }) {
    const opacity = useTransform(progress, range, [0.14, 1]);
    const y = useTransform(progress, range, [8, 0]);
    return (
        <motion.span style={{ opacity, y }} className={`inline-block mr-[0.25em] ${ACCENT.has(word) ? 'text-moss' : ''}`}>
            {word}
        </motion.span>
    );
}

// depth: 1 is the statement's plane. Bigger = closer (moves faster, sharper),
// smaller = further away (slower, smaller, softly blurred).
const FLOATERS = [
    { depth: 1.6, pos: 'left-[6%] top-[14%]', rotate: -6, kind: 'image', src: projects[0].image, label: projects[0].title },
    { depth: 0.55, pos: 'left-[22%] top-[6%]', rotate: 4, kind: 'chip', Icon: FiMapPin, text: profile.location },
    { depth: 1.25, pos: 'right-[7%] top-[10%]', rotate: 5, kind: 'card', Icon: FiBookOpen, title: 'Information Systems', sub: 'UMBY · current' },
    { depth: 0.45, pos: 'right-[24%] top-[4%]', rotate: -3, kind: 'icon', Icon: SiReact, color: '#61dafb' },
    { depth: 0.7, pos: 'left-[3%] top-[52%]', rotate: 3, kind: 'icon', Icon: SiKotlin, color: '#a97bff' },
    { depth: 1.9, pos: 'left-[10%] bottom-[6%]', rotate: 4, kind: 'card', Icon: FiSmartphone, title: 'Android intern', sub: '1 year · Quick Tractor' },
    { depth: 0.5, pos: 'left-[34%] bottom-[4%]', rotate: -5, kind: 'icon', Icon: SiThreedotjs, color: '#ffffff' },
    { depth: 1.45, pos: 'right-[5%] bottom-[10%]', rotate: 6, kind: 'image', src: projects[2].image, label: projects[2].title },
    { depth: 0.65, pos: 'right-[30%] bottom-[3%]', rotate: 3, kind: 'chip', Icon: FiGithub, text: `${projects.length} projects on GitHub` },
    { depth: 0.4, pos: 'right-[3%] top-[48%]', rotate: -4, kind: 'icon', Icon: SiLaravel, color: '#ff6b5e' },
];

function Floater({ item, progress, mx, my }) {
    const travel = 420 * item.depth;
    const y = useTransform(() => (0.5 - progress.get()) * travel * 2 + my.get() * item.depth * -14);
    const x = useTransform(mx, (v) => v * item.depth * -18);
    const rotate = useTransform(progress, [0, 1], [item.rotate - 4, item.rotate + 4]);
    const far = item.depth < 0.8;

    let body;
    if (item.kind === 'image') {
        body = (
            <div className="glass rounded-[1.4rem] p-1.5 w-[200px] xl:w-[240px]">
                <img src={item.src} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-[1.1rem] object-cover object-top" />
                <p className="px-2 pt-2 pb-1 text-xs font-semibold text-white/80">{item.label}</p>
            </div>
        );
    } else if (item.kind === 'card') {
        body = (
            <div className="glass flex items-center gap-3 rounded-[1.25rem] p-3 pr-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-moss/20 text-moss"><item.Icon /></span>
                <span>
                    <span className="block text-sm font-semibold">{item.title}</span>
                    <span className="block text-xs text-white/50">{item.sub}</span>
                </span>
            </div>
        );
    } else if (item.kind === 'chip') {
        body = (
            <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/80 whitespace-nowrap">
                <item.Icon className="text-moss" /> {item.text}
            </div>
        );
    } else {
        body = (
            <div className="glass flex h-14 w-14 items-center justify-center rounded-[1.1rem] text-2xl">
                <item.Icon style={{ color: item.color }} />
            </div>
        );
    }

    return (
        <motion.div
            style={{ x, y, rotate, scale: far ? 0.82 : 1 }}
            className={`absolute ${item.pos} hidden md:block ${far ? 'opacity-55 blur-[1.5px]' : ''}`}
        >
            {body}
        </motion.div>
    );
}

function AboutIntro({ onOpenCV }) {
    const trackRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

    const mx = useSpring(0, { stiffness: 60, damping: 18 });
    const my = useSpring(0, { stiffness: 60, damping: 18 });

    const words = STATEMENT.split(' ');
    const actionsOpacity = useTransform(progress, [0.72, 0.85], [0, 1]);
    const actionsY = useTransform(progress, [0.72, 0.85], [20, 0]);
    const labelScale = useTransform(progress, [0, 0.2], [0.9, 1]);

    return (
        <div ref={trackRef} className="relative h-[280vh]">
            <div
                className="sticky top-0 h-svh overflow-hidden flex items-center justify-center px-5"
                onPointerMove={(e) => {
                    mx.set((e.clientX / window.innerWidth) * 2 - 1);
                    my.set((e.clientY / window.innerHeight) * 2 - 1);
                }}
                onPointerLeave={() => { mx.set(0); my.set(0); }}
            >
                {FLOATERS.map((item, i) => <Floater key={i} item={item} progress={progress} mx={mx} my={my} />)}

                <div className="relative z-10 max-w-4xl text-center">
                    <motion.p style={{ scale: labelScale }} className="mb-8 text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
                        About me
                    </motion.p>
                    <p className="font-display font-bold tracking-[-0.03em] leading-[1.12] text-[clamp(1.75rem,4.2vw,3.6rem)]">
                        {words.map((word, i) => {
                            const start = 0.08 + (i / words.length) * 0.6;
                            return <Word key={i} word={word} progress={progress} range={[start, start + 0.06]} />;
                        })}
                    </p>
                    <motion.div style={{ opacity: actionsOpacity, y: actionsY }} className="mt-10 flex flex-wrap justify-center gap-3">
                        <Magnetic>
                            <button
                                type="button"
                                onClick={onOpenCV}
                                className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.04] active:scale-95"
                            >
                                <FiFileText /> View CV
                            </button>
                        </Magnetic>
                        <Magnetic>
                            <button
                                type="button"
                                onClick={() => scrollToId('portfolio')}
                                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.04] active:scale-95"
                            >
                                View projects <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </Magnetic>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default function About({ onOpenCV }) {
    return (
        <section id="about" className="relative pb-24">
            <AboutIntro onOpenCV={onOpenCV} />

            <div className="px-5 md:px-[6%]">
            {/* Card decks: hover fans them, click shuffles, "See all" jumps to the list */}
            <div className="mx-auto max-w-7xl mt-8 md:mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {stacks.map((st, i) => (
                    <CardStack key={st.title} {...st} delay={i * 0.1} onOpen={() => openPortfolio(st.tab)} />
                ))}
            </div>

            {/* Education & experience */}
            <div className="mx-auto max-w-7xl mt-16 md:mt-20 grid gap-4 md:gap-5 lg:grid-cols-[2fr_3fr] items-start">
                <Timeline title="Education" items={education} />
                <Timeline title="Experience" items={experience} />
            </div>
            </div>
        </section>
    );
}
