import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleMode } from './data/wustqoData';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { PillarPeelStack } from './components/PillarPeelStack';
import { DealerCardStack } from './components/DealerCardStack';
import { BrandIdentitySection } from './components/BrandIdentitySection';
import { LightboxModal } from './components/LightboxModal';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [particleMode, setParticleMode] = useState<ParticleMode>('mixed');
  const [lightboxData, setLightboxData] = useState<{
    src: string | null;
    title: string;
  }>({ src: null, title: '' });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, []);

  const handleOpenLightbox = (src: string, title: string) => {
    setLightboxData({ src, title });
  };

  const handleCloseLightbox = () => {
    setLightboxData({ src: null, title: '' });
  };

  return (
    <div className="app-shell">
      <ParticleCanvas mode={particleMode} />

      <Navbar particleMode={particleMode} onChangeMode={setParticleMode} />

      <main>
        <HeroSection onOpenLightbox={handleOpenLightbox} />
        <PhilosophySection onOpenLightbox={handleOpenLightbox} />
        <PillarPeelStack onOpenLightbox={handleOpenLightbox} />
        <DealerCardStack onOpenLightbox={handleOpenLightbox} />
        <BrandIdentitySection onOpenLightbox={handleOpenLightbox} />
      </main>

      <footer className="footer">
        <div className="footer-top-bar">
          <span>unida.gontor.ac.id</span>
          <span className="fountain-motto">The Fountain of Wisdom</span>
        </div>
        <div className="container footer-main">
          <div className="footer-brand">
            <span className="footer-arabic">الْوُثْقَى</span>
            <h3>WUSTQO — OSPEK UNIDA 2027</h3>
            <p>Universitas Darussalam Gontor • Ponorogo, Jawa Timur</p>
          </div>
          <div className="footer-tagline">
            <span>FAITH</span> • <span>STRENGTH</span> • <span>WORTH</span>
          </div>
        </div>
      </footer>

      <LightboxModal
        imageSrc={lightboxData.src}
        title={lightboxData.title}
        onClose={handleCloseLightbox}
      />
    </div>
  );
};

export default App;
