import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Wallpaper from './components/UI/Wallpaper';
import Navbar from './components/UI/Navbar';
import CVPreview from './components/UI/CVPreview';
import Splash from './components/UI/Splash';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import PortfolioIntro from './components/Sections/PortfolioIntro';
import Portfolio from './components/Sections/Portfolio';
import Contact from './components/Sections/Contact';
import { startSmoothScroll } from './lib/scroll';

export default function App() {
    const [showCV, setShowCV] = useState(false);
    // Flips when the splash starts opening; the hero and nav animate in from then.
    const [ready, setReady] = useState(false);
    const onSplashOpen = useCallback(() => setReady(true), []);
    const openCV = useCallback(() => setShowCV(true), []);
    const closeCV = useCallback(() => setShowCV(false), []);

    useEffect(() => startSmoothScroll(), []);

    return (
        <MotionConfig reducedMotion="user">
            <Wallpaper />
            <Splash onOpen={onSplashOpen} />
            <Navbar ready={ready} />
            <main className="relative">
                <Hero ready={ready} />
                <About onOpenCV={openCV} />
                <PortfolioIntro />
                <Portfolio />
                <Contact onOpenCV={openCV} />
            </main>
            <CVPreview isOpen={showCV} onClose={closeCV} />
        </MotionConfig>
    );
}
