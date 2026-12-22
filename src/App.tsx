import React, { useState, useEffect } from "react";
import {
  Main,
  Timeline,
  Expertise,
  ProofChain,
  Project,
  Certificates,
  Gallery,
  Contact,
  Navigation,
  Footer,
} from "./components";
import FadeIn from './components/FadeIn';
import ParallaxBg from './components/ParallaxBg';
import ScrollReveal from './components/ScrollReveal';

import './index.scss';
import './assets/styles/Animations.scss';

function App() {
  // Default to crisp white architectural paper monograph mode (matches reference images)
  const [mode, setMode] = useState<string>('light');

  const handleModeChange = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`}>
      <ParallaxBg />
      <ScrollReveal />
      <Navigation parentToChild={{ mode }} modeChange={handleModeChange} />
      <FadeIn transitionDuration={600}>
        <Main />
        <Expertise />
        <ProofChain />
        <Timeline />
        <Project />
        <Certificates />
        <Gallery />
        <Contact />
      </FadeIn>
      <Footer />
    </div>
  );
}

export default App;
