import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import { PILLARS } from '../data/wustqoData';

gsap.registerPlugin(ScrollTrigger);

interface PillarPeelStackProps {
  onOpenLightbox: (src: string, title: string) => void;
}

export const PillarPeelStack: React.FC<PillarPeelStackProps> = ({ onOpenLightbox }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.peel-card');
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          const nextCard = cards[index + 1];
          gsap.to(card, {
            scale: 0.89,
            rotationX: 15,
            y: -36,
            opacity: 0.22,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 86%',
              end: 'top 18%',
              scrub: true,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pilar" className="sticky-stack-section">
      <div className="sticky-stack-intro container">
        <span className="section-tag">TRILOGI NILAI ANGKATAN</span>
        <h2 className="section-title">Tiga Pilar Utama WUSTQO</h2>
        <p className="section-desc">
          Gulir perlahan untuk merasakan efek tumpukan kartu 3D yang menyingkap setiap
          pilar fondasi generasi WUSTQO 2027.
        </p>
      </div>

      <div ref={containerRef} className="sticky-cards-container">
        {PILLARS.map((pillar) => (
          <article key={pillar.id} className="peel-card">
            <div className={`peel-card-inner card-theme-${pillar.theme}`}>
              <div className="peel-card-left">
                <div className="pillar-number-badge">{pillar.number}</div>
                <span className="pillar-subtitle">{pillar.subtitle}</span>
                <h3 className="pillar-heading">{pillar.title}</h3>
                <p className="pillar-description">{pillar.description}</p>
                <div className="pillar-tags">
                  {pillar.highlights.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="peel-card-right">
                <div className="pillar-image-box">
                  <img src={pillar.image} alt={`Slide ${pillar.title}`} />
                  <button
                    type="button"
                    className="zoom-btn overlay-zoom"
                    onClick={() =>
                      onOpenLightbox(
                        pillar.image,
                        `Pilar ${pillar.number} — ${pillar.title}`
                      )
                    }
                  >
                    <Maximize2 size={13} />
                    <span>Lihat Slide</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
