import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { CountUp } from './interactions';

const SPRING = { type: 'spring', stiffness: 260, damping: 22 };

// How each paper sits when the folder is closed and when it fans open.
// Index 0 is the back paper, the last index is the front one.
const LAYOUTS = {
    1: [{ rest: { x: '0%', rotate: 0 }, open: { x: '0%', rotate: -3 } }],
    2: [
        { rest: { x: '-4%', rotate: -3 }, open: { x: '-16%', rotate: -10 } },
        { rest: { x: '4%', rotate: 2 }, open: { x: '14%', rotate: 7 } },
    ],
    3: [
        { rest: { x: '-6%', rotate: -4 }, open: { x: '-24%', rotate: -12 } },
        { rest: { x: '0%', rotate: 0 }, open: { x: '0%', rotate: -1 } },
        { rest: { x: '6%', rotate: 4 }, open: { x: '22%', rotate: 11 } },
    ],
};

function Paper({ paper }) {
    if (paper.image) {
        return <img src={paper.image} alt="" loading="lazy" className="h-full w-full object-cover object-top" />;
    }
    // A plain document for items that have no scan or screenshot.
    return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white to-slate-100 p-4 text-left text-slate-800">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-400">Certificate</span>
            <div>
                <p className="text-sm font-bold leading-snug">{paper.title}</p>
                <p className="mt-1 text-[11px] text-slate-500">{paper.subtitle}</p>
            </div>
            <div className="h-px w-1/2 bg-slate-300" />
        </div>
    );
}

/**
 * A glass folder holding up to three "papers". Hovering (or tapping)
 * lifts the papers out of the pocket and fans them.
 */
export default function Folder({ count, label, papers, onOpen, delay = 0 }) {
    const shown = papers.slice(0, 3);
    const layout = LAYOUTS[shown.length] || LAYOUTS[3];

    return (
        <motion.button
            type="button"
            onClick={onOpen}
            initial="hidden"
            whileInView="rest"
            whileHover="open"
            whileFocus="open"
            whileTap="open"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
                hidden: { opacity: 0, y: 40 },
                rest: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: [0.32, 0.72, 0, 1] } },
                open: { opacity: 1, y: -4 },
            }}
            aria-label={`${count} ${label}, open`}
            className="group relative block w-full aspect-[5/4] text-left outline-none"
        >
            {/* Back of the folder, with its tab */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 top-[6%] rounded-[1.75rem] bg-[#191c25] border border-white/10" />
            <div aria-hidden className="absolute left-0 top-0 h-[14%] w-[42%] rounded-t-[1.25rem] bg-[#191c25] border border-b-0 border-white/10" />

            {/* Papers */}
            <div className="absolute inset-x-[9%] top-[16%] bottom-[20%] z-0">
                {shown.map((paper, i) => (
                    <motion.div
                        key={paper.key}
                        variants={{
                            hidden: { y: '28%', ...layout[i].rest },
                            rest: { y: `${20 - i * 4}%`, ...layout[i].rest, transition: SPRING },
                            open: { y: `${-30 + i * 6}%`, ...layout[i].open, transition: { ...SPRING, delay: i * 0.04 } },
                        }}
                        style={{ zIndex: i }}
                        className="absolute inset-0 overflow-hidden rounded-xl bg-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] ring-1 ring-black/10"
                    >
                        <Paper paper={paper} />
                    </motion.div>
                ))}
            </div>

            {/* Front pocket */}
            <div className="absolute inset-x-0 bottom-0 z-10 h-[56%] rounded-[1.75rem] border border-white/15 bg-[linear-gradient(160deg,rgba(52,57,74,0.72),rgba(22,25,34,0.82))] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_-12px_30px_-12px_rgba(0,0,0,0.5)]">
                <div className="absolute left-5 bottom-4 md:left-6 md:bottom-5">
                    <p className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white tabular-nums">
                        <CountUp value={count} />
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white/65">{label}</p>
                </div>
                <span className="absolute right-4 bottom-4 md:right-5 md:bottom-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/80 ring-1 ring-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-ink-950 group-hover:rotate-45">
                    <FiArrowUpRight />
                </span>
            </div>
        </motion.button>
    );
}
