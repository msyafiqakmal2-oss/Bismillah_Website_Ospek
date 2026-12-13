import React, { useState } from 'react';
import { ParticleMode } from '../data/wustqoData';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { Navbar } from '../components/Navbar';
import { FacultyHeroSection } from '../components/FacultyHeroSection';

export const JurusanPage: React.FC = () => {
  const [particleMode, setParticleMode] = useState<ParticleMode>('mixed');

  return (
    <div className="app-shell">
      <ParticleCanvas mode={particleMode} />

      <Navbar particleMode={particleMode} onChangeMode={setParticleMode} />

      <main style={{ paddingTop: '72px' }}>
        <FacultyHeroSection />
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
    </div>
  );
};

export default JurusanPage;