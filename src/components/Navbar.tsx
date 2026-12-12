import React, { useEffect, useState } from 'react';
import { Sparkles, Leaf, Compass, Network, Layers } from 'lucide-react';
import { ParticleMode } from '../data/wustqoData';

interface NavbarProps {
  particleMode: ParticleMode;
  onChangeMode: (mode: ParticleMode) => void;
}

const MODE_OPTIONS: { id: ParticleMode; label: string; icon: React.ReactNode }[] = [
  { id: 'mixed', label: 'Semua', icon: <Layers size={13} /> },
  { id: 'leaves', label: 'Daun', icon: <Leaf size={13} /> },
  { id: 'embers', label: 'Cahaya', icon: <Sparkles size={13} /> },
  { id: 'geo', label: 'Ornamen', icon: <Compass size={13} /> },
  { id: 'constellation', label: 'Jaring', icon: <Network size={13} /> },
];

export const Navbar: React.FC<NavbarProps> = ({ particleMode, onChangeMode }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="nav-brand">
          <span className="brand-arabic">الْوُثْقَى</span>
          <span className="brand-divider" />
          <span className="brand-title">WUSTQO &apos;27</span>
        </a>

        <nav className="nav-links" aria-label="Navigasi Utama">
          <a href="#filosofi">Filosofi</a>
          <a href="#pilar">3 Pilar Utama</a>
          <a href="#galeri-kartu">Galeri Kartu</a>
          <a href="#identitas">Identitas &amp; Warna</a>
        </nav>

        <div className="particle-controls" role="group" aria-label="Mode Partikel">
          {MODE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`particle-btn ${particleMode === opt.id ? 'active' : ''}`}
              onClick={() => onChangeMode(opt.id)}
              title={`Variasi Partikel: ${opt.label}`}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
