import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload } from 'react-icons/fi';
import { cvDataUrl } from '../../assets/cvData';

const cvImage = `${import.meta.env.BASE_URL}SandyCV.png`;

export default function CVPreview({ isOpen, onClose }) {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [isOpen, onClose]);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xl"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        onClick={(e) => e.stopPropagation()}
                        className="glass relative flex h-[88vh] w-full max-w-3xl flex-col rounded-[2rem] p-2"
                    >
                        <div className="flex items-center justify-between px-4 py-2">
                            <p className="text-sm font-semibold text-white/80">Curriculum Vitae</p>
                            <div className="flex items-center gap-2">
                                <a
                                    href={cvDataUrl}
                                    download="Revaldy_Sandy_Aji_CV.pdf"
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.04] active:scale-95"
                                >
                                    <FiDownload /> Download
                                </a>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
                                >
                                    <FiX />
                                </button>
                            </div>
                        </div>
                        <div className="min-h-0 flex-1 overflow-y-auto rounded-[1.5rem] bg-white" data-lenis-prevent>
                            <img src={cvImage} alt="CV of Revaldy Sandy Aji" className="block h-auto w-full" />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
}
