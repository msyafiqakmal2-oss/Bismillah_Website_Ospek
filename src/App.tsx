import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleMode } from './data/wustqoData';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FacultyHeroSection } from './components/FacultyHeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { PillarPeelStack } from './components/PillarPeelStack';
import { DealerCardStack } from './components/DealerCardStack';
import { BrandIdentitySection } from './components/BrandIdentitySection';
import { LightboxModal } from './components/LightboxModal';

gsap.registerPlugin(ScrollTrigger);

const PARTICLE_OPTIONS: { mode: ParticleMode; label: string; icon: React.ReactNode }[] = [
  {
    mode: 'mixed',
    label: 'Semua',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    mode: 'leaves' as ParticleMode,
    label: 'Daun',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    mode: 'sparkles' as ParticleMode,
    label: 'Cahaya',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
      </svg>
    ),
  },
  {
    mode: 'ornaments' as ParticleMode,
    label: 'Ornamen',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8a4 4 0 1 0 4 4" />
      </svg>
    ),
  },
  {
    mode: 'network' as ParticleMode,
    label: 'Jaring',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
        <path d="M12 12V8" />
      </svg>
    ),
  },
];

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

      {/* FLOATING DOCK PEMILIH EFEK PARTIKEL DI SISI KANAN */}
      <style>{`
        .wustqo-effect-dock {
          position: fixed;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          z-index: 90;
          display: flex;
          align-items: center;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }
        .wustqo-dock-trigger {
          background: #6B1D1D;
          color: #FDF8F2;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-right: none;
          border-radius: 14px 0 0 14px;
          padding: 13px 10px;
          cursor: pointer;
          box-shadow: -4px 4px 18px rgba(45, 20, 15, 0.2);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          transition: all 0.28s ease;
        }
        .wustqo-effect-dock:hover .wustqo-dock-trigger {
          opacity: 0;
          pointer-events: none;
          transform: translateX(100%);
        }
        .wustqo-dock-panel {
          position: absolute;
          right: 12px;
          background: rgba(253, 248, 242, 0.96);
          backdrop-filter: blur(10px);
          border: 1px solid #E5D7C6;
          border-radius: 18px;
          padding: 8px;
          box-shadow: 0 10px 30px rgba(58, 28, 20, 0.18);
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 148px;
          opacity: 0;
          visibility: hidden;
          transform: translateX(24px) scale(0.96);
          transition: all 0.26s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wustqo-effect-dock:hover .wustqo-dock-panel {
          opacity: 1;
          visibility: visible;
          transform: translateX(0) scale(1);
        }
        .wustqo-dock-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 9px 14px;
          border: none;
          border-radius: 12px;
          background: transparent;
          color: #3E2723;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          text-align: left;
          transition: all 0.18s ease;
        }
        .wustqo-dock-btn:hover,
        .wustqo-dock-btn.active {
          background: #6B1D1D;
          color: #FFFFFF;
          transform: translateX(-3px);
          box-shadow: 0 4px 12px rgba(107, 29, 29, 0.25);
        }
        .wustqo-dock-btn svg {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }
      `}</style>

      <aside className="wustqo-effect-dock" aria-label="Pengaturan Efek Latar">
        <div className="wustqo-dock-trigger" title="Arahkan kursor untuk ubah efek">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
          </svg>
          <span style={{ fontSize: '10px', fontWeight: 700, writingMode: 'vertical-rl', letterSpacing: '0.08em' }}>
            EFEK
          </span>
        </div>

        <div className="wustqo-dock-panel">
          {PARTICLE_OPTIONS.map((item) => (
            <button
              key={item.mode}
              type="button"
              className={`wustqo-dock-btn ${particleMode === item.mode ? 'active' : ''}`}
              onMouseEnter={() => setParticleMode(item.mode)}
              onClick={() => setParticleMode(item.mode)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      <main>
        <div id="home">
          <HeroSection onOpenLightbox={handleOpenLightbox} />
        </div>

        {/* Bagian Jurusan / 8 Fakultas (Hero Selector Mengambang) */}
        <FacultyHeroSection />

        <div id="tentang">
          <PhilosophySection onOpenLightbox={handleOpenLightbox} />
        </div>
        <div id="timeline">
          <PillarPeelStack onOpenLightbox={handleOpenLightbox} />
        </div>
        <div id="informasi">
          <DealerCardStack onOpenLightbox={handleOpenLightbox} />
        </div>
        <div id="pembayaran">
          <BrandIdentitySection onOpenLightbox={handleOpenLightbox} />
        </div>
      </main>

      <footer id="kontak" className="footer">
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