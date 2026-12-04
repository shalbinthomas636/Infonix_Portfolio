import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './context/ThemeContext';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import ParticleField from './components/ParticleField';
import { ScrollProgress, CursorGlow, Orbs, BackToTop } from './components/Effects';
import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certificates from './sections/Certificates';
import Achievements from './sections/Achievements';
import Interests from './sections/Interests';
import Contact from './sections/Contact';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function App() {
  const { setPalette } = useTheme();
  const toggleMatrix = () => setPalette((p) => (p === 'matrix' ? 'lime' : 'matrix'));

  // Hidden detail: Konami code switches to the matrix palette
  useEffect(() => {
    let i = 0;
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[i]) {
        i += 1;
        if (i === KONAMI.length) { toggleMatrix(); i = 0; }
      } else {
        i = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setPalette]);

  useEffect(() => {
    console.log('%c> hello, visitor. Say hi: shalbinthomas636@gmail.com', 'color:#cdf23b;font-family:monospace;font-size:14px;font-weight:bold');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <ParticleField />
      <Orbs />
      <CursorGlow />
      <ScrollProgress />
      <Header onLogoTripleClick={toggleMatrix} />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Education />
        <Certificates />
        <Achievements />
        <Interests />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
