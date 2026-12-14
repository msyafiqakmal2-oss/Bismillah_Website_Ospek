import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ParticleMode } from '../data/wustqoData';

interface NavbarProps {
  particleMode?: ParticleMode;
  onChangeMode?: (mode: ParticleMode) => void;
}

interface NavItem {
  label: string;
  to: string;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', sectionId: 'home' },
  { label: 'Jurusan', to: '/jurusan' },
  { label: 'Timeline', to: '/#timeline', sectionId: 'timeline' },
  { label: 'Informasi', to: '/#informasi', sectionId: 'informasi' },
  { label: 'Kontak', to: '/kontak' },
  { label: 'Pembayaran', to: '/#pembayaran', sectionId: 'pembayaran' },
  { label: 'Tentang', to: '/#tentang', sectionId: 'tentang' },
];
export const Navbar: React.FC<NavbarProps> = () => {
  const location = useLocation();
  const [activeKey, setActiveKey] = useState<string>('/');

  // Sinkronkan status aktif dengan URL atau hash saat ini
  // Sinkronkan status aktif dengan URL atau hash saat ini
  useEffect(() => {
    if (location.pathname === '/jurusan' || location.pathname === '/kontak') {
      setActiveKey(location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (location.hash) {
      setActiveKey(`/${location.hash}`);
      const targetEl = document.getElementById(location.hash.replace('#', ''));
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else {
      setActiveKey('/');
    }
  }, [location]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    setActiveKey(item.to);

    // Jika sedang di halaman utama ('/') dan item punya target section di halaman yang sama
    if (location.pathname === '/' && item.sectionId) {
      const targetEl = document.getElementById(item.sectionId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', item.to);
      }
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
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="wustqo-brand"
          >
            <span className="wustqo-brand-arabic">الْوُثْقَى</span>
            <span className="wustqo-brand-divider" />
            <span className="wustqo-brand-title">WUSTQO &apos;27</span>
          </Link>

          {/* Tengah: Menu Navigasi Terpusat */}
          <nav className="wustqo-nav-center" aria-label="Navigasi Utama">
            <div className="wustqo-nav-pill-box">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`wustqo-nav-link ${activeKey === item.to ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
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

export default Navbar;