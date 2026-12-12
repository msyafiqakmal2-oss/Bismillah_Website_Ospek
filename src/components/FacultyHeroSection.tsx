import React, { useState, useEffect, useCallback } from 'react';

interface FacultyItem {
  id: string;
  code: string;
  arabic: string;
  name: string;
  tagline: string;
  accentColor: string;
  badgeText: string;
  description: string;
  programs: string[];
  icon: React.ReactNode;
}

const FACULTIES: FacultyItem[] = [
  {
    id: 'tarbiyah',
    code: 'F-01',
    arabic: 'كُلِّيَّةُ التَّرْبِيَةِ',
    name: 'Tarbiyah',
    tagline: 'Mencetak Pendidik Berjiwa Kepemimpinan & Peradaban',
    accentColor: '#6B1D1D',
    badgeText: 'Fakultas Keguruan & Ilmu Pendidikan',
    description:
      'Mengintegrasikan ilmu keguruan modern dengan sistem pendidikan pesantren untuk melahirkan pendidik berkarakter murobbi dan inovator pendidikan Islam.',
    programs: [
      'Pendidikan Agama Islam (PAI)',
      'Pendidikan Bahasa Arab (PBA)',
      'Tadris Bahasa Inggris (TBI)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    id: 'ushuluddin',
    code: 'F-02',
    arabic: 'كُلِّيَّةُ أُصُولِ الدِّينِ',
    name: 'Ushuluddin',
    tagline: 'Penjaga Kemurnian Akidah & Pemikiran Islam',
    accentColor: '#7C2D12',
    badgeText: 'Fakultas Teologi & Studi Al-Qur’an',
    description:
      'Memperdalam khazanah pemikiran Islam, studi perbandingan agama, serta tafsir Al-Qur’an dengan metodologi ilmiah yang kokoh dan moderat.',
    programs: [
      'Studi Agama-Agama (SAA)',
      'Aqidah dan Filsafat Islam (AFI)',
      'Ilmu Al-Qur’an dan Tafsir (IQT)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: 'syariah',
    code: 'F-03',
    arabic: 'كُلِّيَّةُ الشَّرِيعَةِ',
    name: 'Syariah',
    tagline: 'Penegak Keadilan Hukum & Muamalah Kontemporer',
    accentColor: '#581C1C',
    badgeText: 'Fakultas Hukum & Ekonomi Syariah',
    description:
      'Mengkaji hukum Islam komparatif dan hukum ekonomi syariah untuk menjawab tantangan regulasi perbankan, bisnis, dan tata hukum modern.',
    programs: [
      'Perbandingan Mazhab (PM)',
      'Hukum Ekonomi Syariah (HES)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18" />
        <path d="M5 7h14" />
        <path d="M5 7l-3 7h6l-3-7z" />
        <path d="M19 7l-3 7h6l-3-7z" />
      </svg>
    ),
  },
  {
    id: 'ekonomi-manajemen',
    code: 'F-04',
    arabic: 'كُلِّيَّةُ الاِقْتِصَادِ وَالإِدَارَةِ',
    name: 'Ekonomi & Manajemen',
    tagline: 'Wirausaha Etis & Arsitek Ekonomi Umat',
    accentColor: '#854D0E',
    badgeText: 'Fakultas Ekonomi & Manajemen',
    description:
      'Membangun kompetensi manajerial, tata kelola keuangan syariah, serta jiwa kewirausahaan global yang berlandaskan etika bisnis Islam.',
    programs: [
      'Ekonomi Islam (EI)',
      'Manajemen Bisnis',
      'Akuntansi',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </svg>
    ),
  },
  {
    id: 'humaniora',
    code: 'F-05',
    arabic: 'كُلِّيَّةُ العُلُومِ الإِنْسَانِيَّةِ',
    name: 'Humaniora',
    tagline: 'Diplomasi Global & Komunikasi Peradaban',
    accentColor: '#6B1D1D',
    badgeText: 'Fakultas Ilmu Sosial & Humaniora',
    description:
      'Mengasah kepekaan sosial, strategi diplomasi internasional, serta kecakapan komunikasi media digital untuk berperan di kancah global.',
    programs: [
      'Hubungan Internasional (HI)',
      'Ilmu Komunikasi (ILKOM)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: 'saintek',
    code: 'F-06',
    arabic: 'كُلِّيَّةُ العُلُومِ وَالتِّكْنُولُوجِيَا',
    name: 'Sains dan Teknologi',
    tagline: 'Inovasi Rekayasa Digital & Ketahanan Pangan',
    accentColor: '#3E1818',
    badgeText: 'Fakultas Sains & Teknologi',
    description:
      'Memadukan penguasaan rekayasa perangkat lunak, teknologi industri, agroteknologi, dan teknologi pangan dengan nilai-nilai etika keilmuan Islam.',
    programs: [
      'Teknik Informatika (TI)',
      'Teknologi Industri Pertanian (TIP)',
      'Agroteknologi (AGRO)',
      'Teknologi Pangan (TP)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    ),
  },
  {
    id: 'kesehatan',
    code: 'F-07',
    arabic: 'كُلِّيَّةُ العُلُومِ الصِّحِّيَّةِ',
    name: 'Kesehatan',
    tagline: 'Garda Terdepan Gizi, Farmasi & Keselamatan Kerja',
    accentColor: '#7C2D12',
    badgeText: 'Fakultas Ilmu Kesehatan',
    description:
      'Menyiapkan tenaga profesional di bidang farmasi halal, ilmu gizi klinis, serta kesehatan dan keselamatan kerja yang berorientasi kemanusiaan.',
    programs: [
      'Farmasi',
      'Ilmu Gizi',
      'Keselamatan dan Kesehatan Kerja (K3)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 'kedokteran',
    code: 'F-08',
    arabic: 'كُلِّيَّةُ الطِّبِّ',
    name: 'Kedokteran',
    tagline: 'Dokter Profesional Berakhlak Qur’ani',
    accentColor: '#6B1D1D',
    badgeText: 'Fakultas Kedokteran',
    description:
      'Mendidik calon dokter yang unggul secara klinis, tanggap terhadap kesehatan masyarakat, serta menjunjung tinggi adab dan etika kedokteran Islam.',
    programs: [
      'Pendidikan Dokter (S.Ked)',
      'Pendidikan Profesi Dokter (dr.)',
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2v20M2 12h20" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

export const FacultyHeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const total = FACULTIES.length;
  const activeFaculty = FACULTIES[activeIndex];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Dukungan tombol panah kiri/kanan pada keyboard saat section terlihat
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePrev, handleNext]);

  // Menghitung posisi relatif kartu (-2, -1, 0, +1, +2) untuk efek carousel mengambang
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="jurusan" className="wustqo-faculty-section">
      <style>{`
        .wustqo-faculty-section {
          position: relative;
          padding: 96px 20px 104px;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(253, 248, 242, 0.7) 0%, rgba(244, 234, 220, 0.85) 50%, rgba(253, 248, 242, 0.75) 100%);
          border-top: 1px solid rgba(196, 169, 132, 0.35);
          border-bottom: 1px solid rgba(196, 169, 132, 0.35);
        }

        .wustqo-faculty-container {
          max-width: 1240px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Header Section */
        .wustqo-faculty-header {
          text-align: center;
          margin-bottom: 44px;
        }
        .wustqo-faculty-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 18px;
          border-radius: 999px;
          background: rgba(107, 29, 29, 0.08);
          border: 1px solid rgba(107, 29, 29, 0.22);
          font-family: 'Cinzel', serif;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: #6B1D1D;
          text-transform: uppercase;
        }
        .wustqo-faculty-heading {
          font-family: 'Cinzel', serif;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          color: #3E1818;
          margin: 14px 0 10px;
          letter-spacing: 0.04em;
        }
        .wustqo-faculty-heading span {
          color: #6B1D1D;
        }
        .wustqo-faculty-sub {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14.5px;
          color: #6D4C41;
          max-width: 620px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Stage Carousel Kartu Mengambang */
        .wustqo-hero-stage {
          position: relative;
          height: 330px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1200px;
          margin-bottom: 34px;
        }

        .wustqo-hero-card {
          position: absolute;
          width: 245px;
          height: 295px;
          border-radius: 24px;
          padding: 24px 20px;
          background: rgba(255, 252, 247, 0.94);
          border: 1.5px solid #DFCBB2;
          box-shadow: 0 18px 38px rgba(58, 24, 24, 0.12);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          cursor: pointer;
          user-select: none;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.45s ease,
                      box-shadow 0.45s ease,
                      border-color 0.35s ease;
        }

        .wustqo-hero-card.is-center {
          background: linear-gradient(155deg, #6B1D1D 0%, #441010 100%);
          border: 2px solid #D4AF37;
          color: #FDF8F2;
          box-shadow: 0 26px 55px rgba(107, 29, 29, 0.36), 0 0 0 6px rgba(212, 175, 55, 0.16);
          animation: wustqoFloatCard 3.6s ease-in-out infinite;
        }

        @keyframes wustqoFloatCard {
          0%, 100% {
            transform: translateX(0) translateY(0px) scale(1.08);
          }
          50% {
            transform: translateX(0) translateY(-10px) scale(1.08);
          }
        }

        .wustqo-card-code {
          font-family: 'Cinzel', serif;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.16em;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(107, 29, 29, 0.08);
          color: #6B1D1D;
        }
        .is-center .wustqo-card-code {
          background: rgba(212, 175, 55, 0.2);
          color: #FDE047;
          border: 1px solid rgba(253, 224, 71, 0.35);
        }

        .wustqo-card-icon {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(107, 29, 29, 0.07);
          color: #6B1D1D;
          border: 1px solid rgba(196, 169, 132, 0.5);
          transition: all 0.35s ease;
        }
        .wustqo-card-icon svg {
          width: 30px;
          height: 30px;
        }
        .is-center .wustqo-card-icon {
          background: rgba(255, 255, 255, 0.12);
          color: #FDE047;
          border-color: rgba(253, 224, 71, 0.45);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .wustqo-card-arabic {
          font-family: 'Amiri', serif;
          font-size: 18px;
          color: #8D6E63;
          margin-bottom: 2px;
        }
        .is-center .wustqo-card-arabic {
          color: #F3D999;
        }

        .wustqo-card-title {
          font-family: 'Cinzel', serif;
          font-size: 16.5px;
          font-weight: 800;
          letter-spacing: 0.04em;
          color: #3E1818;
          line-height: 1.3;
        }
        .is-center .wustqo-card-title {
          color: #FFFFFF;
        }

        .wustqo-card-prodi-count {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          color: #795548;
        }
        .is-center .wustqo-card-prodi-count {
          color: #EAD8C0;
        }

        /* Tombol Geser Kiri & Kanan */
        .wustqo-nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 30;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1.5px solid #C4A984;
          background: rgba(253, 248, 242, 0.96);
          color: #6B1D1D;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(62, 24, 24, 0.14);
          transition: all 0.22s ease;
        }
        .wustqo-nav-arrow:hover {
          background: #6B1D1D;
          color: #FDF8F2;
          border-color: #6B1D1D;
          transform: translateY(-50%) scale(1.08);
        }
        .wustqo-nav-arrow.prev {
          left: max(8px, 4%);
        }
        .wustqo-nav-arrow.next {
          right: max(8px, 4%);
        }

        /* Pill Selector Cepat 8 Fakultas */
        .wustqo-faculty-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 34px;
        }
        .wustqo-f-pill {
          padding: 7px 15px;
          border-radius: 999px;
          font-family: 'Cinzel', serif;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          border: 1px solid #D4C3B0;
          background: rgba(255, 255, 255, 0.72);
          color: #4E342E;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .wustqo-f-pill:hover {
          border-color: #6B1D1D;
          color: #6B1D1D;
          transform: translateY(-1px);
        }
        .wustqo-f-pill.active {
          background: #6B1D1D;
          color: #FDF8F2;
          border-color: #6B1D1D;
          box-shadow: 0 4px 12px rgba(107, 29, 29, 0.22);
        }

        /* Panel Detail Fakultas Terpilih (Ala Hero Stats Box) */
        .wustqo-detail-panel {
          max-width: 960px;
          margin: 0 auto;
          background: rgba(255, 252, 247, 0.96);
          backdrop-filter: blur(12px);
          border: 1.5px solid #DFCBB2;
          border-radius: 28px;
          padding: 32px 36px;
          box-shadow: 0 20px 45px rgba(62, 24, 24, 0.09);
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 32px;
          align-items: center;
        }
        .wustqo-detail-badge {
          display: inline-block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11.5px;
          font-weight: 700;
          color: #6B1D1D;
          background: rgba(107, 29, 29, 0.08);
          padding: 5px 13px;
          border-radius: 999px;
          margin-bottom: 10px;
        }
        .wustqo-detail-title {
          font-family: 'Cinzel', serif;
          font-size: 26px;
          font-weight: 800;
          color: #3E1818;
          margin: 0 0 6px;
        }
        .wustqo-detail-tagline {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #9A6B26;
          margin: 0 0 12px;
        }
        .wustqo-detail-desc {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          color: #5D4037;
          line-height: 1.7;
          margin: 0;
        }

        .wustqo-prodi-box {
          background: #F8EFE4;
          border: 1px solid #E5D3BC;
          border-radius: 20px;
          padding: 20px 22px;
        }
        .wustqo-prodi-header {
          font-family: 'Cinzel', serif;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #6B1D1D;
          text-transform: uppercase;
          margin: 0 0 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .wustqo-prodi-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .wustqo-prodi-item {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid rgba(196, 169, 132, 0.45);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #3E1818;
        }
        .wustqo-prodi-dot {
          color: #B8860B;
          font-size: 12px;
        }

        @media (max-width: 820px) {
          .wustqo-detail-panel {
            grid-template-columns: 1fr;
            padding: 24px 20px;
            gap: 20px;
          }
          .wustqo-hero-card {
            width: 215px;
            height: 270px;
          }
        }
      `}</style>

      <div className="wustqo-faculty-container">
        {/* Header */}
        <div className="wustqo-faculty-header">
          <span className="wustqo-faculty-kicker">✦ Eksplorasi Akademik UNIDA Gontor ✦</span>
          <h2 className="wustqo-faculty-heading">
            Pilihan <span>8 Fakultas</span> Unggulan
          </h2>
          <p className="wustqo-faculty-sub">
            Geser ke kanan atau kiri untuk menjelajahi delapan fakultas dan program studi di Universitas Darussalam Gontor.
          </p>
        </div>

        {/* Stage Kartu Mengambang Ala Hero Select */}
        <div className="wustqo-hero-stage">
          <button
            type="button"
            onClick={handlePrev}
            className="wustqo-nav-arrow prev"
            aria-label="Fakultas Sebelumnya"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {FACULTIES.map((fac, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);
            if (absOffset > 2) return null; // Render 5 kartu terdekat agar halus & ringan

            const isCenter = offset === 0;
            const translateX = offset * 235;
            const scale = isCenter ? 1.08 : absOffset === 1 ? 0.88 : 0.72;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.42;
            const zIndex = 20 - absOffset * 5;
            const rotateY = offset * -12;

            return (
              <div
                key={fac.id}
                onClick={() => setActiveIndex(idx)}
                className={`wustqo-hero-card ${isCenter ? 'is-center' : ''}`}
                style={{
                  transform: isCenter
                    ? undefined
                    : `translateX(${translateX}px) scale(${scale}) perspective(900px) rotateY(${rotateY}deg)`,
                  opacity,
                  zIndex,
                }}
              >
                <span className="wustqo-card-code">{fac.code}</span>

                <div className="wustqo-card-icon">{fac.icon}</div>

                <div>
                  <div className="wustqo-card-arabic">{fac.arabic}</div>
                  <h3 className="wustqo-card-title">{fac.name}</h3>
                </div>

                <span className="wustqo-card-prodi-count">
                  {fac.programs.length} Program Studi
                </span>
              </div>
            );
          })}

          <button
            type="button"
            onClick={handleNext}
            className="wustqo-nav-arrow next"
            aria-label="Fakultas Berikutnya"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Bar Pilihan Cepat 8 Fakultas */}
        <div className="wustqo-faculty-pills">
          {FACULTIES.map((fac, idx) => (
            <button
              key={fac.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`wustqo-f-pill ${idx === activeIndex ? 'active' : ''}`}
            >
              {fac.name}
            </button>
          ))}
        </div>

        {/* Detail Fakultas yang Sedang Dipilih */}
        <div className="wustqo-detail-panel">
          <div>
            <span className="wustqo-detail-badge">{activeFaculty.badgeText}</span>
            <h3 className="wustqo-detail-title">Fakultas {activeFaculty.name}</h3>
            <p className="wustqo-detail-tagline">&ldquo;{activeFaculty.tagline}&rdquo;</p>
            <p className="wustqo-detail-desc">{activeFaculty.description}</p>
          </div>

          <div className="wustqo-prodi-box">
            <h4 className="wustqo-prodi-header">
              <span>✦</span> Program Studi Terdaftar
            </h4>
            <ul className="wustqo-prodi-list">
              {activeFaculty.programs.map((prodi) => (
                <li key={prodi} className="wustqo-prodi-item">
                  <span className="wustqo-prodi-dot">◆</span>
                  <span>{prodi}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};