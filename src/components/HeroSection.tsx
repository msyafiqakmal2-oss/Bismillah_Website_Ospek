import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onOpenLightbox: (src: string, title: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenLightbox }) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.to('.hero-logo-card', {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero-section">
      <div className="hero-bg-layer">
        <img
          src="/images/hero-ospek-2027.jpg"
          alt="Latar OSPEK UNIDA 2027"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <div className="hero-badge hero-anim">
          <Sparkles size={14} className="text-gold" />
          <span>UNIVERSITAS DARUSSALAM GONTOR • ANGKATAN 2027</span>
        </div>

        <button
          type="button"
          className="hero-logo-card hero-anim"
          onClick={() =>
            onOpenLightbox('/images/logo-wustqo.jpg', 'Logo Utama WUSTQO — OSPEK 27')
          }
          title="Klik untuk memperbesar logo"
        >
          <img
            src="/images/logo-wustqo.jpg"
            alt="Logo Kaligrafi WUSTQO OSPEK 27"
            className="hero-emblem-img"
          />
        </button>

        <h1 className="hero-title hero-anim">
          <span className="title-top">AL-‘URWAH AL-WUTSQĀ</span>
          <span className="title-main">WUSTQO 2027</span>
        </h1>

        <p className="hero-subtitle hero-anim">
          Pegangan yang paling kuat — Simbol keteguhan iman, kekuatan prinsip, dan
          persatuan langkah mahasiswa baru Universitas Darussalam Gontor dalam menuntut
          ilmu.
        </p>

        <div className="hero-pillars-pill hero-anim">
          <span>FAITH</span>
          <span className="sep">•</span>
          <span>STRENGTH</span>
          <span className="sep">•</span>
          <span>WORTH</span>
        </div>

        <div className="hero-actions hero-anim">
          <a href="#filosofi" className="btn-primary">
            Jelajahi Filosofi
          </a>
          <a href="#pilar" className="btn-secondary">
            Eksplorasi 3 Pilar (3D Stack)
          </a>
        </div>
      </div>

      <a href="#filosofi" className="scroll-indicator" aria-label="Gulir ke bawah">
        <span>Gulir ke bawah</span>
        <ArrowDown size={16} className="bounce-arrow" />
      </a>
    </section>
  );
};
