import React from 'react';
import { ParticleMode } from '../data/wustqoData';

interface NavbarProps {
  particleMode?: ParticleMode;
  onChangeMode?: (mode: ParticleMode) => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Jurusan', href: '#jurusan' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Informasi', href: '#informasi' },
  { label: 'Kontak', href: '#kontak' },
  { label: 'Pembayaran', href: '#pembayaran' },
  { label: 'Tentang', href: '#tentang' },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <style>{`
        .wustqo-navbar {
          position: sticky;
          top: 0;
          z-index: 60;
          background: rgba(253, 248, 242, 0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #E5D7C6;
          padding: 14px 24px;
        }
        .wustqo-nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }
        .wustqo-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: #4A1515;
        }
        .wustqo-brand-arabic {
          font-family: 'Amiri', serif;
          font-size: 26px;
          font-weight: 700;
          color: #6B1D1D;
          line-height: 1;
        }
        .wustqo-brand-divider {
          width: 1.5px;
          height: 22px;
          background: #D4C3B0;
        }
        .wustqo-brand-title {
          font-family: 'Cinzel', serif;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: #3E1818;
        }
        .wustqo-nav-links {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }
        .wustqo-nav-link {
          position: relative;
          padding: 8px 14px;
          border-radius: 999px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #4E342E;
          text-decoration: none;
          transition: color 0.22s ease, background-color 0.22s ease, transform 0.22s ease;
        }
        .wustqo-nav-link::after {
          content: '';
          position: absolute;
          left: 16px;
          right: 16px;
          bottom: 5px;
          height: 2px;
          border-radius: 2px;
          background: #6B1D1D;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wustqo-nav-link:hover {
          color: #6B1D1D;
          background-color: rgba(107, 29, 29, 0.08);
          transform: translateY(-1.5px);
        }
        .wustqo-nav-link:hover::after {
          transform: scaleX(1);
        }
      `}</style>

      <header className="wustqo-navbar">
        <div className="wustqo-nav-inner">
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            className="wustqo-brand"
          >
            <span className="wustqo-brand-arabic">الْوُثْقَى</span>
            <span className="wustqo-brand-divider" />
            <span className="wustqo-brand-title">WUSTQO &apos;27</span>
          </a>

          <nav className="wustqo-nav-links" aria-label="Navigasi Utama">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="wustqo-nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
};