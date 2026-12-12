import React, { useState } from 'react';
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
  const [activeHref, setActiveHref] = useState('#home');

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setActiveHref(href);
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
          backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(196, 169, 132, 0.35);
          padding: 12px 32px;
        }
        .wustqo-nav-inner {
          max-width: 1360px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 24px;
        }
        .wustqo-brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          padding-left: 4px;
        }
        .wustqo-brand-arabic {
          font-family: 'Amiri', serif;
          font-size: 28px;
          font-weight: 700;
          color: #6B1D1D;
          line-height: 1;
        }
        .wustqo-brand-divider {
          width: 1.5px;
          height: 24px;
          background: linear-gradient(to bottom, transparent, #C4A984, transparent);
        }
        .wustqo-brand-title {
          font-family: 'Cinzel', serif;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #3E1818;
        }

        /* Wadah Menu Terpusat (Tepat di Tengah) */
        .wustqo-nav-center {
          display: flex;
          justify-content: center;
        }
        .wustqo-nav-pill-box {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(245, 237, 226, 0.75);
          border: 1px solid rgba(196, 169, 132, 0.45);
          border-radius: 999px;
          padding: 5px 8px;
          box-shadow: 0 4px 20px rgba(62, 24, 24, 0.05);
          flex-wrap: wrap;
          justify-content: center;
        }
        .wustqo-nav-link {
          position: relative;
          padding: 7px 15px;
          border-radius: 999px;
          font-family: 'Cinzel', serif;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: #4E342E;
          text-decoration: none;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          white-space: nowrap;
        }
        .wustqo-nav-link::after {
          content: '✦';
          position: absolute;
          left: 50%;
          bottom: -2px;
          font-size: 8px;
          color: #B8860B;
          opacity: 0;
          transform: translateX(-50%) translateY(4px);
          transition: all 0.25s ease;
        }
        .wustqo-nav-link:hover {
          color: #6B1D1D;
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 2px 10px rgba(107, 29, 29, 0.1);
          transform: translateY(-1px);
        }
        .wustqo-nav-link:hover::after,
        .wustqo-nav-link.active::after {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        .wustqo-nav-link.active {
          background: #6B1D1D;
          color: #FDF8F2;
          box-shadow: 0 4px 12px rgba(107, 29, 29, 0.25);
        }

        /* Lencana Kanan Penyeimbang Grid */
        .wustqo-nav-right {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Cinzel', serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #7A5C43;
          padding: 6px 14px;
          border-radius: 999px;
          border: 1px solid rgba(196, 169, 132, 0.45);
          background: rgba(255, 255, 255, 0.5);
          white-space: nowrap;
        }

        @media (max-width: 1024px) {
          .wustqo-nav-inner {
            grid-template-columns: 1fr;
            justify-items: center;
            gap: 12px;
          }
          .wustqo-nav-right {
            display: none;
          }
        }
      `}</style>

      <header className="wustqo-navbar">
        <div className="wustqo-nav-inner">
          {/* Kiri: Brand Wustqo */}
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            className="wustqo-brand"
          >
            <span className="wustqo-brand-arabic">الْوُثْقَى</span>
            <span className="wustqo-brand-divider" />
            <span className="wustqo-brand-title">WUSTQO &apos;27</span>
          </a>

          {/* Tengah: Menu Navigasi Terpusat */}
          <nav className="wustqo-nav-center" aria-label="Navigasi Utama">
            <div className="wustqo-nav-pill-box">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`wustqo-nav-link ${activeHref === item.href ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Kanan: Penyeimbang Simetris */}
          <div className="wustqo-nav-right">
            <span>UNIDA GONTOR</span>
          </div>
        </div>
      </header>
    </>
  );
};