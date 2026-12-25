import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiRepeat } from 'react-icons/fi';
import { Magnetic } from './interactions';

const SPRING = { type: 'spring', stiffness: 260, damping: 24 };

// Resting and hovered pose for each depth (0 = front card).
const POSES = [
    { rest: { x: 0, y: 0, rotate: 0 }, open: { x: 0, y: -12, rotate: -1.5 } },
    { rest: { x: -22, y: -12, rotate: -6 }, open: { x: -58, y: -14, rotate: -10 } },
    { rest: { x: 22, y: -18, rotate: 5 }, open: { x: 56, y: -22, rotate: 9 } },
    { rest: { x: -8, y: -30, rotate: -2.5 }, open: { x: -20, y: -44, rotate: -4 } },
    { rest: { x: 10, y: -36, rotate: 2.5 }, open: { x: 24, y: -52, rotate: 5 } },
];

function CardFace({ card }) {
    if (card.image) {
        return (
            <>
                <img src={card.image} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: card.focus || 'center' }} />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <p className="absolute left-4 right-4 bottom-3 text-left text-sm font-semibold leading-snug text-white">{card.title}</p>
            </>
        );
    }
    // No scan available: a typeset certificate.
    return (
        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#f7f5ef] to-[#e8e4d8] p-5 text-left text-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Certificate</span>
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="font-display text-lg font-bold leading-tight">{card.title}</p>
                    <p className="mt-1.5 text-xs text-slate-500">{card.subtitle}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-moss text-xs font-bold text-moss">✓</span>
            </div>
        </div>
    );
}

const ROLL = 'transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]';

/**
 * Hover: a white fill rises from the bottom, the label rolls up to a copy
 * of itself, and the arrow flies out top-right while a new one flies in.
 */
function SeeAll({ onClick }) {
    return (
        <motion.button
            type="button"
            onClick={onClick}
            whileTap={{ scale: 0.94 }}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white/10 py-2 pl-4 pr-2 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors duration-500 hover:text-ink-950"
        >
            <span aria-hidden className={`absolute inset-0 translate-y-full rounded-full bg-white ${ROLL} group-hover:translate-y-0`} />
            <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
                <span className={`block ${ROLL} group-hover:-translate-y-full`}>See all</span>
                <span aria-hidden className={`block ${ROLL} group-hover:-translate-y-full`}>See all</span>
            </span>
            <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/15 transition-colors duration-500 group-hover:bg-ink-950 group-hover:text-white">
                <FiArrowUpRight className={`${ROLL} group-hover:translate-x-[160%] group-hover:-translate-y-[160%]`} />
                <FiArrowUpRight aria-hidden className={`absolute -translate-x-[160%] translate-y-[160%] ${ROLL} group-hover:translate-x-0 group-hover:translate-y-0`} />
            </span>
        </motion.button>
    );
}

/**
 * A fanned deck of landscape cards. Hover spreads the fan, clicking the
 * deck sends the front card to the back. The title block underneath
 * says what the deck holds and links to the full list.
 */
export default function CardStack({ title, count, description, cards, onOpen, delay = 0 }) {
    const [order, setOrder] = useState(() => cards.map((_, i) => i));
    const [hovered, setHovered] = useState(false);

    const shuffle = () => setOrder((o) => [...o.slice(1), o[0]]);
    const visible = order.slice(0, POSES.length);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay, ease: [0.32, 0.72, 0, 1] }}
            className="flex flex-col items-center"
        >
            <button
                type="button"
                onClick={shuffle}
                onPointerEnter={() => setHovered(true)}
                onPointerLeave={() => setHovered(false)}
                onFocus={() => setHovered(true)}
                onBlur={() => setHovered(false)}
                aria-label={`Show next ${title.toLowerCase()} card`}
                className="relative mt-14 w-[86%] max-w-[340px] aspect-[16/10] cursor-pointer outline-none"
            >
                {cards.map((card, i) => {
                    const depth = visible.indexOf(i);
                    const shown = depth !== -1;
                    const pose = shown ? POSES[depth][hovered ? 'open' : 'rest'] : POSES[POSES.length - 1].rest;
                    return (
                        <motion.div
                            key={card.key}
                            initial={false}
                            animate={{ ...pose, scale: shown ? 1 - depth * 0.03 : 0.85, opacity: shown ? 1 : 0 }}
                            transition={SPRING}
                            style={{ zIndex: shown ? POSES.length - depth : 0 }}
                            className="absolute inset-0 overflow-hidden rounded-[1.25rem] bg-slate-200 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
                        >
                            <CardFace card={card} />
                        </motion.div>
                    );
                })}

                {cards.length > 1 && (
                    <span className="glass absolute -bottom-4 left-1/2 z-20 -translate-x-1/2 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-white/80 whitespace-nowrap">
                        <FiRepeat /> {order[0] + 1} / {cards.length}
                    </span>
                )}
            </button>

            <div className="mt-10 w-full text-center">
                <h3 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.04em]">
                    {title}
                    <sup className="ml-1 align-super text-base font-semibold text-moss tabular-nums">{count}</sup>
                </h3>
                <p className="mx-auto mt-3 max-w-[18rem] text-sm leading-relaxed text-white/55">{description}</p>
                <Magnetic className="mt-5">
                    <SeeAll onClick={onOpen} />
                </Magnetic>
            </div>
        </motion.div>
    );
}
