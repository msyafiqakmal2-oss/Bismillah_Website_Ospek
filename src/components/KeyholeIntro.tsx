import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { KeyRound, Sparkles, ArrowRight } from 'lucide-react';

interface KeyholeIntroProps {
  onComplete?: () => void;
  /** Set true jika ingin intro selalu muncul setiap kali refresh saat testing */
  alwaysShow?: boolean;
}

export const KeyholeIntro: React.FC<KeyholeIntroProps> = ({
  onComplete,
  alwaysShow = false,
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (alwaysShow) return true;
    return sessionStorage.getItem('wustqo_intro_seen') !== 'true';
  });
  const [isUnlocking, setIsUnlocking] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const shieldWrapRef = useRef<HTMLDivElement | null>(null);
  const keyElementRef = useRef<HTMLDivElement | null>(null);
  const keyholeGlowRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const flashBeamRef = useRef<HTMLDivElement | null>(null);

  // Kunci scroll halaman utama selama gerbang pembuka tampil
  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  // Animasi masuk & idle mengambang
  useEffect(() => {
    if (!isVisible) return;

    const ctx = gsap.context(() => {
      // Entrance dramatis
      gsap.from('.intro-emblem-enter', {
        scale: 0.78,
        opacity: 0,
        y: 28,
        duration: 1.15,
        ease: 'power3.out',
      });

      gsap.from('.intro-text-enter', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        delay: 0.35,
        ease: 'power3.out',
      });

      // Efek melayang halus pada perisai lubang kunci
      gsap.to(shieldWrapRef.current, {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Denyut cahaya emas & biru di sekitar lubang kunci
      gsap.to(keyholeGlowRef.current, {
        scale: 1.18,
        opacity: 0.95,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, overlayRef);

    return () => ctx.revert();
  }, [isVisible]);

  // Efek 3D Tilt halus mengikuti posisi kursor
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isUnlocking || !shieldWrapRef.current) return;
    const { innerWidth, innerHeight } = window;
    const normX = (e.clientX / innerWidth - 0.5) * 2;
    const normY = (e.clientY / innerHeight - 0.5) * 2;

    gsap.to(shieldWrapRef.current, {
      rotateY: normX * 11,
      rotateX: -normY * 11,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const finishIntro = () => {
    sessionStorage.setItem('wustqo_intro_seen', 'true');
    setIsVisible(false);
    onComplete?.();
  };

  // Sekuens utama membuka kunci & menembus gerbang ke dalam website
  const handleUnlock = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });

    // 1. Kunci emas muncul & meluncur masuk ke pusat lubang kunci
    tl.fromTo(
      keyElementRef.current,
      { scale: 1.7, opacity: 0, y: 36, rotation: -35 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 0.55,
        ease: 'back.out(1.6)',
      }
    )
      // 2. Kunci berputar 90 derajat mengaktifkan mekanisme gerbang
      .to(keyElementRef.current, {
        rotation: 90,
        scale: 0.92,
        duration: 0.45,
        ease: 'power2.inOut',
      })
      // 3. Cahaya emas memancar keluar dari lubang kunci
      .to(
        flashBeamRef.current,
        {
          opacity: 1,
          scale: 2.8,
          duration: 0.45,
          ease: 'power2.out',
        },
        '-=0.15'
      )
      // 4. Perisai membesar menembus layar (zoom-through) sambil pintu terbelah kiri-kanan
      .to(
        shieldWrapRef.current,
        {
          scale: 5.2,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.in',
        },
        'openDoors'
      )
      .to(
        '.intro-ui-fade',
        {
          opacity: 0,
          y: 16,
          duration: 0.35,
          ease: 'power2.in',
        },
        'openDoors'
      )
      .to(
        leftDoorRef.current,
        {
          xPercent: -102,
          duration: 0.9,
          ease: 'power4.inOut',
        },
        'openDoors+=0.12'
      )
      .to(
        rightDoorRef.current,
        {
          xPercent: 102,
          duration: 0.9,
          ease: 'power4.inOut',
        },
        'openDoors+=0.12'
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power1.out',
        },
        '-=0.25'
      );
  };

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      className="wustqo-intro-overlay"
      onMouseMove={handleMouseMove}
      role="dialog"
      aria-modal="true"
      aria-label="Gerbang Pembuka WUSTQO 2027"
    >
      <style>{`
        .wustqo-intro-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          perspective: 1200px;
          user-select: none;
        }

        /* Daun Pintu Gerbang Kiri & Kanan */
        .intro-vault-door {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50.5%;
          background:
            radial-gradient(circle at center, rgba(196, 154, 82, 0.14) 0%, transparent 70%),
            repeating-linear-gradient(
              90deg,
              #261409 0px,
              #2E180B 28px,
              #231208 56px
            );
          z-index: 1;
        }

        .intro-vault-left {
          left: 0;
          border-right: 1.5px solid rgba(196, 154, 82, 0.55);
          box-shadow: inset -24px 0 60px rgba(0, 0, 0, 0.65);
        }

        .intro-vault-right {
          right: 0;
          border-left: 1.5px solid rgba(196, 154, 82, 0.55);
          box-shadow: inset 24px 0 60px rgba(0, 0, 0, 0.65);
        }

        /* Ornamen Lingkaran Geometris Samar di Sudut */
        .intro-geo-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(196, 154, 82, 0.18);
          pointer-events: none;
          z-index: 2;
          animation: introSlowSpin 38s linear infinite;
        }

        .intro-geo-ring.ring-1 {
          width: 520px;
          height: 520px;
          border-style: dashed;
        }

        .intro-geo-ring.ring-2 {
          width: 680px;
          height: 680px;
          animation-direction: reverse;
          animation-duration: 54s;
        }

        @keyframes introSlowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Tombol Skip di Pojok Kanan Atas */
        .intro-skip-btn {
          position: absolute;
          top: 24px;
          right: 28px;
          z-index: 20;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 999px;
          background: rgba(45, 24, 10, 0.72);
          border: 1px solid rgba(196, 154, 82, 0.45);
          color: #E3BC74;
          font-family: 'Cinzel', serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: all 0.25s ease;
        }

        .intro-skip-btn:hover {
          background: #6D1412;
          color: #F5F1E3;
          border-color: #C49A52;
        }

        /* Konten Tengah */
        .intro-center-stage {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 24px;
          max-width: 540px;
        }

        .intro-top-caption {
          font-family: 'Cinzel', serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.28em;
          color: #E3BC74;
          margin-bottom: 14px;
          text-transform: uppercase;
        }

        /* Wadah Perisai Lubang Kunci */
        .intro-shield-container {
          position: relative;
          width: 250px;
          height: 315px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transform-style: preserve-3d;
          margin-bottom: 18px;
          background: transparent;
          border: none;
          padding: 0;
        }

        .intro-shield-aura {
          position: absolute;
          inset: 14px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(227, 188, 116, 0.45) 0%,
            rgba(96, 165, 250, 0.22) 45%,
            transparent 72%
          );
          filter: blur(18px);
          opacity: 0.65;
          pointer-events: none;
        }

        .intro-shield-img {
          position: relative;
          z-index: 3;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 26%;
          border-radius: 36px;
          border: 2px solid rgba(196, 154, 82, 0.65);
          box-shadow:
            0 24px 60px rgba(0, 0, 0, 0.72),
            0 0 28px rgba(196, 154, 82, 0.35),
            0 0 18px rgba(96, 165, 250, 0.25);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .intro-shield-container:hover .intro-shield-img {
          box-shadow:
            0 28px 70px rgba(0, 0, 0, 0.82),
            0 0 42px rgba(227, 188, 116, 0.6),
            0 0 26px rgba(96, 165, 250, 0.42);
        }

        /* Ikon Kunci Emas yang Masuk Saat Diklik */
        .intro-floating-key {
          position: absolute;
          z-index: 6;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: radial-gradient(circle, #FFF3D1 0%, #C49A52 65%, #6D1412 100%);
          color: #2B180A;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 30px rgba(255, 232, 163, 0.95);
          opacity: 0;
          pointer-events: none;
        }

        /* Pancaran Cahaya saat Kunci Diputar */
        .intro-flash-beam {
          position: absolute;
          z-index: 5;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 248, 225, 0.98) 0%,
            rgba(227, 188, 116, 0.75) 40%,
            transparent 72%
          );
          opacity: 0;
          pointer-events: none;
        }

        .intro-arabic-sub {
          font-family: 'Amiri', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #E3BC74;
          line-height: 1.2;
          margin-bottom: 4px;
          text-shadow: 0 4px 18px rgba(0, 0, 0, 0.6);
        }

        .intro-main-heading {
          font-family: 'Cinzel', serif;
          font-size: clamp(1.55rem, 3.6vw, 2.25rem);
          font-weight: 900;
          letter-spacing: 0.1em;
          color: #F5F1E3;
          margin-bottom: 8px;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.65);
        }

        .intro-desc {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.88rem;
          color: rgba(245, 241, 227, 0.8);
          margin-bottom: 22px;
        }

        .intro-unlock-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 28px;
          border-radius: 999px;
          background: linear-gradient(135deg, #6D1412 0%, #482A15 100%);
          border: 1.5px solid #C49A52;
          color: #F5F1E3;
          font-family: 'Cinzel', serif;
          font-size: 0.84rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          cursor: pointer;
          box-shadow:
            0 12px 30px rgba(0, 0, 0, 0.45),
            0 0 20px rgba(196, 154, 82, 0.28);
          transition: all 0.28s ease;
        }

        .intro-unlock-btn:hover {
          transform: translateY(-2px) scale(1.03);
          background: linear-gradient(135deg, #851917 0%, #5B351B 100%);
          box-shadow:
            0 16px 36px rgba(0, 0, 0, 0.55),
            0 0 28px rgba(227, 188, 116, 0.48);
        }

        @media (max-width: 560px) {
          .intro-shield-container {
            width: 210px;
            height: 265px;
          }
        }
      `}</style>

      {/* Daun Pintu Kiri & Kanan */}
      <div ref={leftDoorRef} className="intro-vault-door intro-vault-left" />
      <div ref={rightDoorRef} className="intro-vault-door intro-vault-right" />

      {/* Cincin Geometris Latar */}
      <div className="intro-geo-ring ring-1" />
      <div className="intro-geo-ring ring-2" />

      {/* Tombol Lewati */}
      <button
        type="button"
        className="intro-skip-btn intro-ui-fade"
        onClick={finishIntro}
      >
        <span>LEWATI</span>
        <ArrowRight size={13} />
      </button>

      {/* Panggung Tengah */}
      <div className="intro-center-stage">
        <span className="intro-top-caption intro-text-enter intro-ui-fade">
          ✦ UNIVERSITAS DARUSSALAM GONTOR ✦
        </span>

        {/* Perisai Lubang Kunci Interaktif */}
        <button
          type="button"
          className="intro-shield-container intro-emblem-enter"
          onClick={handleUnlock}
          title="Klik untuk memutar kunci dan masuk"
          aria-label="Buka kunci gerbang WUSTQO 2027"
        >
          <div ref={shieldWrapRef} style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div ref={keyholeGlowRef} className="intro-shield-aura" />
            <div ref={flashBeamRef} className="intro-flash-beam" />
            <div ref={keyElementRef} className="intro-floating-key">
              <KeyRound size={30} />
            </div>
            <img
              src="/images/keyhole-shield.png"
              alt="Perisai Lubang Kunci WUSTQO 2027"
              className="intro-shield-img"
            />
          </div>
        </button>

        <div className="intro-ui-fade">
          <div className="intro-arabic-sub intro-text-enter">الْوُثْقَى</div>
          <h1 className="intro-main-heading intro-text-enter">
            GERBANG WUSTQO &apos;27
          </h1>
          <p className="intro-desc intro-text-enter">
            Sentuh perisai lubang kunci untuk menyingkap filosofi, trilogi nilai, dan
            perjalanan OSPEK UNIDA 2027.
          </p>

          <button
            type="button"
            className="intro-unlock-btn intro-text-enter"
            onClick={handleUnlock}
          >
            <Sparkles size={15} />
            <span>BUKA GERBANG WEBSITE</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeyholeIntro;