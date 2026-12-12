import React, { useState } from 'react';
import { Check, Copy, Maximize2, Type } from 'lucide-react';
import { COLOR_PALETTE } from '../data/wustqoData';

interface BrandIdentitySectionProps {
  onOpenLightbox: (src: string, title: string) => void;
}

export const BrandIdentitySection: React.FC<BrandIdentitySectionProps> = ({
  onOpenLightbox,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section id="identitas" className="section brand-system-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">BRAND GUIDELINE</span>
          <h2 className="section-title">Palet Warna &amp; Tipografi Resmi</h2>
          <p className="section-desc">
            Klik pada kartu warna untuk menyalin kode HEX secara instan untuk kebutuhan
            desain publikasi angkatan.
          </p>
        </div>

        <div className="palette-grid">
          {COLOR_PALETTE.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                className={`swatch-card ${swatch.isLight ? 'light-swatch' : ''}`}
                onClick={() => handleCopyHex(swatch.hex)}
              >
                <div
                  className="swatch-circle"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="swatch-info">
                  <span className="swatch-role">{swatch.role}</span>
                  <h3>{swatch.name}</h3>
                  <span className="hex-code">
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{isCopied ? 'Tersalin!' : swatch.hex}</span>
                  </span>
                  <p>{swatch.meaning}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="guideline-dual-grid">
          <div className="guideline-card">
            <div className="guideline-img-wrap">
              <img src="/images/palet-warna.jpg" alt="Referensi Palet Warna WUSTQO" />
              <button
                type="button"
                className="zoom-btn overlay-zoom"
                onClick={() =>
                  onOpenLightbox(
                    '/images/palet-warna.jpg',
                    'Palet Warna Resmi WUSTQO 2027'
                  )
                }
              >
                <Maximize2 size={13} />
                <span>Perbesar Slide</span>
              </button>
            </div>
            <div className="guideline-meta">
              <h4>Sistem Warna Terpadu</h4>
              <p>
                Perpaduan Dark Brown, Dark Maroon, Gold, dan Cream menciptakan nuansa
                klasik, berwibawa, dan hangat.
              </p>
            </div>
          </div>

          <div className="guideline-card">
            <div className="guideline-img-wrap">
              <img
                src="/images/tipografi-font.jpg"
                alt="Referensi Tipografi Font WUSTQO"
              />
              <button
                type="button"
                className="zoom-btn overlay-zoom"
                onClick={() =>
                  onOpenLightbox(
                    '/images/tipografi-font.jpg',
                    'Tipografi Resmi: LT Museum Bold & TT Prosto Sans'
                  )
                }
              >
                <Maximize2 size={13} />
                <span>Perbesar Slide</span>
              </button>
            </div>
            <div className="guideline-meta">
              <h4>
                <Type size={16} className="inline-icon" /> Tipografi Primer &amp;
                Sekunder
              </h4>
              <p>
                <strong>1. Primer:</strong> LT Museum Bold (Judul &amp; Display Klasik) •{' '}
                <strong>2. Sekunder:</strong> TT Prosto Sans (Teks Utama &amp;
                Keterbacaan Modern).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
