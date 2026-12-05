import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiFileText, FiInfo, FiX } from 'react-icons/fi';
import { profile } from '../../data/content';

const EASE = [0.32, 0.72, 0, 1];

const pill = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:scale-[1.04] active:scale-95';

export default function Contact({ onOpenCV }) {
    const [showGithubNote, setShowGithubNote] = useState(false);

    return (
        <section id="contact" className="relative bg-paper text-slate-900 px-5 md:px-[6%] pt-8 pb-10 overflow-hidden">
            <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-[36rem] w-[60rem] rounded-full bg-sky-300/35 blur-[140px]" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="glass-light relative mx-auto max-w-4xl rounded-[2.5rem] px-6 py-14 md:px-16 md:py-20 text-center"
            >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Contact</p>
                <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold tracking-[-0.04em]">
                    Let’s build something
                    <br className="hidden md:block" /> together.
                </h2>
                <p className="mx-auto mt-5 max-w-md text-slate-500">
                    Open to frontend and mobile roles, internships and freelance work.
                </p>

                <div className="mt-10 flex flex-wrap justify-center gap-3">
                    <a href={`mailto:${profile.email}`} className={`${pill} bg-slate-900 text-white`}>
                        <FiMail /> {profile.email}
                    </a>
                    <button type="button" onClick={onOpenCV} className={`${pill} bg-white text-slate-900 shadow-sm`}>
                        <FiFileText /> View CV
                    </button>
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className={`${pill} bg-white text-slate-900 shadow-sm`}
                    >
                        <FiLinkedin /> LinkedIn
                    </a>
                    <button type="button" onClick={() => setShowGithubNote(true)} className={`${pill} bg-white text-slate-900 shadow-sm`}>
                        <FiGithub /> GitHub
                    </button>
                </div>
            </motion.div>

            <footer className="relative mt-16 text-center text-xs text-slate-400">
                © {new Date().getFullYear()} {profile.name}
            </footer>

            <AnimatePresence>
                {showGithubNote && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowGithubNote(false)}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            onClick={(e) => e.stopPropagation()}
                            className="glass-light relative w-full max-w-sm rounded-[2rem] p-7 text-center text-slate-900"
                        >
                            <button
                                type="button"
                                aria-label="Close"
                                onClick={() => setShowGithubNote(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
                            >
                                <FiX size={20} />
                            </button>
                            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                                <FiInfo size={26} />
                            </div>
                            <h3 className="text-xl font-semibold">Just a heads up</h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-500">
                                This is my <span className="font-semibold text-slate-800">second GitHub account</span>. My first one was flagged, so I’m rebuilding my presence here.
                            </p>
                            <div className="mt-6 grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowGithubNote(false)}
                                    className="rounded-2xl bg-slate-900/[0.06] py-3 text-sm font-semibold"
                                >
                                    Cancel
                                </button>
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setShowGithubNote(false)}
                                    className="rounded-2xl bg-tint py-3 text-sm font-semibold text-white"
                                >
                                    Continue
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
