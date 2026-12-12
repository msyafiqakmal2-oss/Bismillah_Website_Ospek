import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import { DEALER_CARDS } from '../data/wustqoData';

gsap.registerPlugin(ScrollTrigger);

interface DealerCardStackProps {
  onOpenLightbox: (src: string, title: string) => void;
}

export const DealerCardStack: React.FC<DealerCardStackProps> = ({ onOpenLightbox }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progressPercent, setProgressPercent] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.dealer-card');

      cards.forEach((card, i) => {
        const isLeft = card.dataset.side === 'left';
        gsap.set(card, {
          xPercent: isLeft ? -150 : 150,
          yPercent: 28,
          rotation: isLeft ? -28 : 28,
          scale: 1.14,
          opacity: 0,
          zIndex: i + 1,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2800',
          pin: true,
          scrub: 0.85,
          onUpdate: (self) => {
            const pct = Math.round(self.progress * 100);
            setProgressPercent(pct);
            const idx = Math.min(
              DEALER_CARDS.length - 1,
              Math.floor(self.progress * DEALER_CARDS.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      cards.forEach((card, i) => {
        const targetAngle = parseFloat(card.dataset.angle || '0');
        tl.to(
          card,
          {
            xPercent: 0,
            yPercent: i * -2.4,
            rotation: targetAngle,
            scale: 1 - i * 0.012,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
          },
          i * 0.72
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="galeri-kartu" ref={sectionRef} className="dealer-section">
      <div className="dealer-sticky-wrapper">
        <div className="dealer-header">
          <span className="section-tag">ARSIP VISUAL &amp; PRESENTASI</span>
          <h2 className="section-title">Galeri Kartu Identitas WUSTQO</h2>
          <p className="section-desc">
            Kartu meluncur bergantian dari sisi kiri dan kanan membentuk tumpukan utuh
            identitas visual OSPEK UNIDA 2027.
          </p>
        </div>

        <div className="dealer-stage">
          {DEALER_CARDS.map((card) => (
            <div
              key={card.id}
              className="dealer-card"
              data-side={card.side}
              data-angle={card.restAngle}
            >
              <div className="dealer-card-frame">
                <div className="dealer-img-wrapper">
                  <img src={card.image} alt={card.title} />
                  <button
                    type="button"
                    className="zoom-btn overlay-zoom"
                    onClick={() =>
                      onOpenLightbox(card.image, `${card.code} • ${card.title}`)
                    }
                  >
                    <Maximize2 size={13} />
                    <span>Perbesar</span>
                  </button>
                </div>
                <div className="dealer-card-label">
                  <span>
                    {card.code} • {card.category}
                  </span>
                  <h4>{card.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dealer-hud">
          <div className="dealer-progress-bar">
            <div
              className="dealer-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="dealer-counter">
            Kartu {activeIndex + 1} / {DEALER_CARDS.length} —{' '}
            {DEALER_CARDS[activeIndex]?.title}
          </span>
        </div>
      </div>
    </section>
  );
};
