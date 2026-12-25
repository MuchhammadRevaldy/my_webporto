import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiAward, FiGithub, FiLock, FiX } from 'react-icons/fi';
import { projects, achievements, techs } from '../../data/content';

const EASE = [0.32, 0.72, 0, 1];

const TABS = [
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'stack', label: 'Tech Stack' },
];

function SegmentedControl({ value, onChange }) {
    return (
        <div role="tablist" className="inline-flex rounded-full bg-slate-900/[0.06] p-1">
            {TABS.map((tab) => (
                <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={value === tab.id}
                    onClick={() => onChange(tab.id)}
                    className={`relative rounded-full px-3 sm:px-4 md:px-6 py-2 text-[13px] sm:text-sm font-semibold transition-colors ${value === tab.id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    {value === tab.id && (
                        <motion.span
                            layoutId="segment-thumb"
                            className="absolute inset-0 rounded-full bg-white shadow-[0_3px_8px_rgba(15,23,42,0.12),0_1px_1px_rgba(15,23,42,0.06)]"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                    )}
                    <span className="relative">{tab.label}</span>
                </button>
            ))}
        </div>
    );
}

function ProjectCard({ project, index, featured }) {
    const primary = project.live || project.code;
    // Projects with nothing public to open get a plain, unlinked thumbnail.
    const Thumb = primary ? 'a' : 'div';
    const linkProps = primary && {
        href: primary,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': `Open ${project.title}`,
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
            whileHover={{ y: -6 }}
            className={`group glass-light flex flex-col rounded-[1.75rem] p-2 text-slate-900 ${featured ? 'lg:col-span-2' : ''}`}
        >
            <Thumb
                {...linkProps}
                className="relative block aspect-[16/10] overflow-hidden rounded-[1.4rem] bg-slate-100"
            >
                <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                />
                {primary && (
                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-slate-800 shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:rotate-45">
                        <FiArrowUpRight />
                    </span>
                )}
            </Thumb>
            <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-xl font-bold tracking-tight">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5 pt-4">
                    {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-slate-900/[0.05] px-2.5 py-1 text-xs font-medium text-slate-600">
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.04] active:scale-95">
                            <FiArrowUpRight /> Live site
                        </a>
                    )}
                    {project.extra && (
                        <a href={project.extra.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition-transform hover:scale-[1.04] active:scale-95">
                            <FiArrowUpRight /> {project.extra.label}
                        </a>
                    )}
                    {project.code && (
                        <a href={project.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition-transform hover:scale-[1.04] active:scale-95">
                            <FiGithub /> Code
                        </a>
                    )}
                    {project.note && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/[0.05] px-4 py-2 text-xs font-semibold text-slate-600">
                            <FiLock /> {project.note}
                        </span>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

function Achievements({ onOpen }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, i) => (
                <motion.button
                    key={item.id}
                    type="button"
                    disabled={!item.image}
                    onClick={() => onOpen(item)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                    whileHover={item.image ? { y: -6 } : undefined}
                    className="glass-light rounded-[1.75rem] p-2 text-left text-slate-900 disabled:cursor-default"
                >
                    {item.image ? (
                        <div className="h-40 overflow-hidden rounded-[1.4rem] bg-slate-100">
                            <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                        </div>
                    ) : (
                        <div className="h-40 rounded-[1.4rem] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                            <FiAward className="text-4xl text-slate-400" />
                        </div>
                    )}
                    <div className="p-4">
                        <p className="font-semibold">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-500">
                            {item.detail}{item.date && ` · ${item.date}`}
                        </p>
                    </div>
                </motion.button>
            ))}
        </div>
    );
}

function Stack() {
    return (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-4 gap-y-8 max-w-3xl mx-auto">
            {techs.map(({ Icon, color, name }, i) => (
                <motion.div
                    key={name}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: i * 0.04 }}
                    className="flex flex-col items-center gap-2"
                >
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="glass-light flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-[22%]"
                    >
                        <Icon className="text-3xl md:text-4xl" style={{ color }} />
                    </motion.div>
                    <span className="text-xs font-medium text-slate-600">{name}</span>
                </motion.div>
            ))}
        </div>
    );
}

function CertificateModal({ item, onClose }) {
    return createPortal(
        <AnimatePresence>
            {item && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-md"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        onClick={(e) => e.stopPropagation()}
                        className="glass-light relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[2rem] p-3 text-slate-900"
                        data-lenis-prevent
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow backdrop-blur"
                        >
                            <FiX />
                        </button>
                        <img src={item.image} alt={`${item.title} certificate`} className="w-full rounded-[1.5rem]" />
                        <div className="p-4">
                            <p className="text-lg font-semibold">{item.title}</p>
                            <p className="text-sm text-slate-500">{item.detail}{item.date && ` · ${item.date}`}</p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
}

export default function Portfolio() {
    const [tab, setTab] = useState('projects');
    const [certificate, setCertificate] = useState(null);

    // About's folders open a specific tab via this event.
    useEffect(() => {
        const onTab = (e) => setTab(e.detail);
        window.addEventListener('portfolio:tab', onTab);
        return () => window.removeEventListener('portfolio:tab', onTab);
    }, []);

    // The section is pulled up over the tail of the zoom so the paper never sits empty.
    return (
        <section id="portfolio" className="relative z-10 -mt-[85vh] bg-[linear-gradient(to_bottom,transparent,var(--color-paper)_16vh)] text-slate-900 px-5 md:px-[6%] pt-[16vh] pb-24 overflow-hidden">
            {/* Pastel fields for the glass to pick up */}
            <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_16vh,black_50vh)]">
                <div className="absolute top-10 -left-40 h-[40rem] w-[40rem] rounded-full bg-sky-300/40 blur-[120px]" />
                <div className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-lime-200/50 blur-[120px]" />
                <div className="absolute bottom-0 left-1/4 h-[30rem] w-[30rem] rounded-full bg-orange-200/40 blur-[120px]" />
            </div>

            <div className="relative mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="flex flex-col items-center text-center"
                >
                    <h2 className="font-display text-5xl md:text-7xl font-bold tracking-[-0.04em]">Portfolio</h2>
                    <p className="mt-4 max-w-md text-slate-500">
                        Things I’ve built and shipped, straight from my GitHub.
                    </p>
                    <div className="mt-10">
                        <SegmentedControl value={tab} onChange={setTab} />
                    </div>
                </motion.div>

                <div className="mt-12 min-h-[480px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={tab}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        >
                            {tab === 'projects' && (
                                <div className="grid gap-4 md:gap-5 md:grid-cols-2 lg:grid-cols-3">
                                    {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} featured={i === 0} />)}
                                </div>
                            )}
                            {tab === 'achievements' && <Achievements onOpen={setCertificate} />}
                            {tab === 'stack' && <Stack />}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <CertificateModal item={certificate} onClose={() => setCertificate(null)} />
        </section>
    );
}
