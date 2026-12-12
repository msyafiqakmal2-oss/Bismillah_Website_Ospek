import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2, BookOpen } from 'lucide-react';
import { QURAN_VERSES } from '../data/wustqoData';

gsap.registerPlugin(ScrollTrigger);

interface PhilosophySectionProps {
  onOpenLightbox: (src: string, title: string) => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({
  onOpenLightbox,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-left', {
        x: -44,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });

      gsap.from('.phil-right', {
        x: 44,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="filosofi" ref={sectionRef} className="section philosophy-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">MAKNA &amp; LANDASAN SPIRITUAL</span>
          <h2 className="section-title">Filosofi Nama WUSTQO</h2>
          <div className="title-ornament">
            <span>❖</span>
          </div>
        </div>

        <div className="philosophy-grid">
          <div className="phil-left">
            <div className="ornate-frame">
              <img
                src="/images/filosofi-nama.jpg"
                alt="Slide Filosofi Nama WUSTQO"
                className="slide-preview-img"
              />
              <div className="frame-caption">
                <span>Slide Resmi Filosofi Angkatan • OSPEK 27</span>
                <button
                  type="button"
                  className="zoom-btn"
                  onClick={() =>
                    onOpenLightbox(
                      '/images/filosofi-nama.jpg',
                      'Filosofi Nama WUSTQO — OSPEK UNIDA 2027'
                    )
                  }
                >
                  <Maximize2 size={13} />
                  <span>Perbesar</span>
                </button>
              </div>
            </div>

            <div
              className="banner-pilar-card"
              onClick={() =>
                onOpenLightbox(
                  '/images/banner-pilar.jpg',
                  'Semboyan Utama: FAITH • STRENGTH • WORTH'
                )
              }
              title="Klik untuk memperbesar"
            >
              <img src="/images/banner-pilar.jpg" alt="Faith Strength Worth" />
            </div>
          </div>

          <div className="phil-right">
            <p className="lead-paragraph">
              <strong>WUSTQO</strong> merupakan identitas angkatan mahasiswa baru{' '}
              <strong>Universitas Darussalam Gontor (UNIDA Gontor) Tahun 2027</strong>{' '}
              yang berlandaskan filosofi <em>Al-‘Urwah Al-Wutsqā</em> (الْعُرْوَةُ
              الْوُثْقَى), yang bermakna <strong>pegangan yang paling kuat</strong>.
            </p>
            <p className="body-paragraph">
              Filosofi ini merepresentasikan keteguhan iman, kekuatan prinsip, dan
              persatuan dalam menjalani perjalanan menuntut ilmu. Dalam konteks OSPEK,
              WUSTQO bukan sekadar nama angkatan, melainkan simbol awal perjalanan
              mahasiswa untuk membentuk karakter, memperluas wawasan, menumbuhkan
              tanggung jawab, serta mengukuhkan komitmen terhadap nilai-nilai Islam dan
              pendidikan di lingkungan UNIDA Gontor.
            </p>

            {QURAN_VERSES.map((verse) => (
              <div key={verse.surah} className="quran-card">
                <div className="quran-header">
                  <span className="surah-badge">
                    <BookOpen size={13} />
                    <span>{verse.surah}</span>
                  </span>
                  <span className="quran-icon">۞</span>
                </div>
                <p className="arabic-verse" dir="rtl">
                  {verse.arabic}
                </p>
                <p className="verse-translation">{verse.translation}</p>
              </div>
            ))}

            <p className="closing-note">
              Kedua ayat tersebut menjadi pengingat bahwa keteguhan sejati berawal dari
              keimanan kepada Allah Swt. dan diwujudkan melalui amal kebaikan—menjaga
              akhlak, melatih kedisiplinan, membangun kemandirian, dan mengamalkan ilmu
              yang diperoleh.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
