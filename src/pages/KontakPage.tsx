import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Send,
  MapPin,
  ExternalLink,
  Mail,
  Phone,
  Copy,
  Check,
  Clock,
  Globe,
  Instagram,
  Youtube,
  Facebook,
  Music2,
  ChevronDown,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { ParticleMode } from '../data/wustqoData';

interface SocialLink {
  label: string;
  url: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'unida.gontor.ac.id',
    url: 'https://unida.gontor.ac.id',
    icon: <Globe size={15} />,
  },
  {
    label: '@unida.gontor',
    url: 'https://instagram.com/unida.gontor',
    icon: <Instagram size={15} />,
  },
  {
    label: '@ospekunida.gontor',
    url: 'https://instagram.com/ospekunida.gontor',
    icon: <Instagram size={15} />,
  },
  {
    label: 'unidagontortv',
    url: 'https://youtube.com/@unidagontortv',
    icon: <Youtube size={15} />,
  },
  {
    label: 'gontortv',
    url: 'https://youtube.com/@gontortv',
    icon: <Youtube size={15} />,
  },
  {
    label: 'Universitas Darussalam Gontor',
    url: 'https://facebook.com',
    icon: <Facebook size={15} />,
  },
  {
    label: '@unida.gontor',
    url: 'https://tiktok.com/@unida.gontor',
    icon: <Music2 size={15} />,
  },
];

const CAMPUS_LOCATIONS = {
  siman: {
    name: 'Universitas Darussalam Gontor (Kampus Pusat)',
    address: 'Jl. Raya Siman, Desa Siman, Kec. Siman, Kab. Ponorogo, Jawa Timur 63471, Indonesia',
    mapsUrl: 'https://maps.google.com/?q=Universitas+Darussalam+Gontor+Siman+Ponorogo',
    embedUrl:
      'https://www.google.com/maps?q=Universitas+Darussalam+Gontor+Siman+Ponorogo&output=embed',
  },
  mantingan: {
    name: 'UNIDA Gontor Kampus Putri (Mantingan)',
    address: 'Sambirejo, Kec. Mantingan, Kab. Ngawi, Jawa Timur 63261, Indonesia',
    mapsUrl: 'https://maps.google.com/?q=Universitas+Darussalam+Gontor+Mantingan',
    embedUrl:
      'https://www.google.com/maps?q=Universitas+Darussalam+Gontor+Mantingan&output=embed',
  },
};

const QUICK_FAQS = [
  {
    q: 'Kapan batas waktu konfirmasi kehadiran & daftar ulang OSPEK 2027?',
    a: 'Konfirmasi kehadiran dilakukan maksimal H-7 sebelum kedatangan di kampus melalui portal PMB & OSPEK WUSTQO 2027. Tim sekretariat siap membantu verifikasi berkas setiap hari kerja.',
  },
  {
    q: 'Di mana titik kedatangan pertama mahasiswa baru saat tiba di kampus?',
    a: 'Mahasiswa baru putra diarahkan langsung menuju Gerbang Utama Kampus Pusat Siman (Ponorogo), sedangkan mahasiswi baru putri menuju Gerbang Kampus Mantingan (Ngawi).',
  },
  {
    q: 'Bagaimana jika mengalami kendala pada bukti pembayaran atau NIM sementara?',
    a: 'Silakan kirimkan nama lengkap, jalur masuk, serta tangkapan layar bukti transfer melalui formulir di samping atau langsung via WhatsApp resmi PMB/OSPEK.',
  },
];

export const KontakPage: React.FC = () => {
  const [particleMode, setParticleMode] = useState<ParticleMode>('mixed');
  const [campus, setCampus] = useState<'siman' | 'mantingan'>('siman');
  const [copiedField, setCopiedField] = useState<'email' | 'wa' | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    status: '',
    subjek: '',
    pesan: '',
  });

  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.kontak-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.social-pill-item', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        delay: 0.35,
        ease: 'back.out(1.4)',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = (text: string, type: 'email' | 'wa') => {
    navigator.clipboard.writeText(text);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Format pesan otomatis ke WhatsApp resmi panitia
    const waNumber = '6282139703726';
    const text = [
      `*PESAN BARU — PORTAL WUSTQO '27*`,
      `Nama: ${formData.nama}`,
      `Email: ${formData.email}`,
      `Status: ${formData.status || 'Calon Mahasiswa'}`,
      `Subjek: ${formData.subjek}`,
      `Pesan: ${formData.pesan}`,
    ].join('\n');

    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const activeCampus = CAMPUS_LOCATIONS[campus];

  return (
    <div ref={pageRef} className="kontak-page-shell">
      <style>{`
        .kontak-page-shell {
          min-height: 100vh;
          position: relative;
          background-color: #F5F1E3;
          background-image:
            radial-gradient(circle at 18% 12%, rgba(196, 154, 82, 0.18) 0%, transparent 45%),
            radial-gradient(circle at 85% 30%, rgba(109, 20, 18, 0.09) 0%, transparent 48%),
            linear-gradient(rgba(196, 154, 82, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(196, 154, 82, 0.07) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 44px 44px, 44px 44px;
          color: #2B180A;
        }

        .kontak-main {
          position: relative;
          z-index: 10;
          max-width: 1240px;
          margin: 0 auto;
          padding: 42px 24px 72px;
        }

        /* HEADER */
        .kontak-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 38px;
        }

        .kontak-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 18px;
          border-radius: 999px;
          background: rgba(255, 253, 247, 0.92);
          border: 1px solid rgba(196, 154, 82, 0.55);
          font-family: 'Cinzel', serif;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: #6D1412;
          margin-bottom: 14px;
          box-shadow: 0 4px 14px rgba(72, 42, 21, 0.06);
        }

        .kontak-title {
          font-family: 'Cinzel', serif;
          font-size: clamp(2rem, 4.4vw, 3.25rem);
          font-weight: 900;
          color: #482A15;
          line-height: 1.12;
          margin-bottom: 12px;
          text-shadow: 0 2px 16px rgba(196, 154, 82, 0.25);
        }

        .kontak-subtitle {
          font-size: 0.98rem;
          color: #664C39;
        }

        /* MAIN 2-COLUMN GRID (Referensi Screenshot) */
        .kontak-grid {
          display: grid;
          grid-template-columns: 1.38fr 0.95fr;
          gap: 26px;
          align-items: start;
        }

        .wustqo-card {
          background: rgba(255, 253, 248, 0.96);
          border-radius: 24px;
          border: 1.5px solid rgba(196, 154, 82, 0.48);
          box-shadow: 0 20px 48px rgba(72, 42, 21, 0.1);
          padding: 32px;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }

        .wustqo-card:hover {
          border-color: #C49A52;
          box-shadow: 0 24px 56px rgba(72, 42, 21, 0.14);
        }

        .card-heading {
          font-family: 'Cinzel', serif;
          font-size: 1.45rem;
          font-weight: 800;
          color: #482A15;
          margin-bottom: 4px;
        }

        .card-sub {
          font-size: 0.88rem;
          color: #765B46;
          margin-bottom: 24px;
        }

        /* FORM */
        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          margin-bottom: 18px;
        }

        .form-label {
          display: block;
          font-size: 0.82rem;
          font-weight: 700;
          color: #482A15;
          margin-bottom: 7px;
        }

        .form-control {
          width: 100%;
          padding: 13px 16px;
          border-radius: 13px;
          border: 1.5px solid rgba(196, 154, 82, 0.45);
          background: #F8F4EA;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.9rem;
          color: #2B180A;
          outline: none;
          transition: all 0.22s ease;
        }

        .form-control::placeholder {
          color: #9C8470;
        }

        .form-control:focus {
          background: #FFFDF9;
          border-color: #6D1412;
          box-shadow: 0 0 0 4px rgba(109, 20, 18, 0.09);
        }

        textarea.form-control {
          min-height: 132px;
          resize: vertical;
        }

        .submit-btn {
          width: 100%;
          padding: 15px 24px;
          border-radius: 999px;
          border: 1.5px solid #C49A52;
          background: linear-gradient(135deg, #6D1412 0%, #482A15 100%);
          color: #F5F1E3;
          font-family: 'Cinzel', serif;
          font-size: 0.92rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          box-shadow: 0 12px 26px rgba(109, 20, 18, 0.28);
          transition: all 0.28s ease;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 34px rgba(109, 20, 18, 0.38);
        }

        .submit-feedback {
          margin-top: 14px;
          padding: 12px 16px;
          border-radius: 12px;
          background: rgba(196, 154, 82, 0.16);
          border: 1px solid #C49A52;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.84rem;
          font-weight: 600;
          color: #482A15;
        }

        /* RIGHT COLUMN */
        .right-stack {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .campus-switcher {
          display: flex;
          gap: 6px;
          background: #F3ECE0;
          padding: 4px;
          border-radius: 999px;
          border: 1px solid rgba(196, 154, 82, 0.4);
          margin-bottom: 16px;
        }

        .campus-tab {
          flex: 1;
          border: none;
          background: transparent;
          padding: 7px 12px;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 700;
          color: #482A15;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .campus-tab.active {
          background: #6D1412;
          color: #F5F1E3;
        }

        .location-header {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 14px;
        }

        .location-pin-badge {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(109, 20, 18, 0.1);
          border: 1px solid rgba(196, 154, 82, 0.45);
          color: #6D1412;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .location-header h4 {
          font-family: 'Cinzel', serif;
          font-size: 0.96rem;
          font-weight: 800;
          color: #482A15;
          margin-bottom: 3px;
        }

        .location-header p {
          font-size: 0.8rem;
          color: #664C39;
          line-height: 1.45;
        }

        .map-frame-box {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1.5px solid rgba(196, 154, 82, 0.55);
          height: 195px;
          margin-bottom: 12px;
          background: #EDE5D0;
        }

        .map-frame-box iframe {
          width: 100%;
          height: 100%;
          border: 0;
          filter: sepia(12%) contrast(102%);
        }

        .maps-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #6D1412;
          text-decoration: none;
        }

        .maps-link:hover {
          text-decoration: underline;
        }

        /* CONTACT CHANNELS */
        .channel-card-title {
          font-family: 'Cinzel', serif;
          font-size: 1.05rem;
          font-weight: 800;
          color: #482A15;
          margin-bottom: 14px;
        }

        .channel-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 15px;
          border-radius: 15px;
          margin-bottom: 10px;
          border: 1px solid rgba(196, 154, 82, 0.42);
          transition: all 0.22s ease;
        }

        .channel-item:last-child {
          margin-bottom: 0;
        }

        .channel-item.email-box {
          background: #FAF5EA;
        }

        .channel-item.wa-box {
          background: #F4F7EE;
          border-color: rgba(88, 129, 87, 0.35);
        }

        .channel-item.hours-box {
          background: #FBF7F0;
        }

        .channel-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .channel-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFDF8;
          flex-shrink: 0;
        }

        .channel-icon.maroon {
          background: #6D1412;
        }

        .channel-icon.green {
          background: #2E6F40;
        }

        .channel-icon.brown {
          background: #482A15;
        }

        .channel-meta span {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          color: #765B46;
        }

        .channel-meta strong {
          font-size: 0.86rem;
          color: #2B180A;
        }

        .copy-mini-btn {
          border: 1px solid rgba(196, 154, 82, 0.5);
          background: #FFFDF8;
          color: #482A15;
          padding: 6px 10px;
          border-radius: 9px;
          font-size: 0.72rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .copy-mini-btn:hover {
          background: #6D1412;
          color: #FFFDF8;
        }

        /* QUICK FAQ SECTION */
        .faq-strip {
          margin-top: 30px;
          background: rgba(255, 253, 248, 0.94);
          border-radius: 22px;
          border: 1.5px solid rgba(196, 154, 82, 0.45);
          padding: 24px 28px;
        }

        .faq-strip-title {
          font-family: 'Cinzel', serif;
          font-size: 1.05rem;
          font-weight: 800;
          color: #482A15;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .faq-item {
          border-bottom: 1px dashed rgba(196, 154, 82, 0.45);
          padding: 12px 0;
        }

        .faq-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .faq-question {
          width: 100%;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          text-align: left;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          color: #482A15;
          cursor: pointer;
        }

        .faq-answer {
          margin-top: 8px;
          font-size: 0.85rem;
          color: #664C39;
          line-height: 1.6;
        }

        /* BOTTOM SOCIAL PILLS BAR (Referensi Screenshot) */
        .social-pills-bar {
          margin-top: 34px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }

        .social-pill-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 999px;
          background: #FFFDF8;
          border: 1.5px solid rgba(196, 154, 82, 0.5);
          color: #482A15;
          font-size: 0.8rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 18px rgba(72, 42, 21, 0.08);
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .social-pill-item:hover {
          background: #6D1412;
          color: #F5F1E3;
          border-color: #C49A52;
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(109, 20, 18, 0.25);
        }

        @media (max-width: 960px) {
          .kontak-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .form-row-2 {
            grid-template-columns: 1fr;
          }
          .wustqo-card {
            padding: 22px;
          }
        }
      `}</style>

      <ParticleCanvas mode={particleMode} />
      <Navbar particleMode={particleMode} onChangeMode={setParticleMode} />

      <main className="kontak-main">
        {/* Header */}
        <header className="kontak-header kontak-reveal">
          <div className="kontak-eyebrow">
            <Sparkles size={13} />
            <span>PUSAT INFORMASI &amp; BANTUAN WUSTQO &apos;27</span>
          </div>
          <h1 className="kontak-title">Siap Membantu Kapan Saja</h1>
          <p className="kontak-subtitle">
            Ceritakan kebutuhanmu melalui form di bawah ini. Tim sekretariat OSPEK &amp;
            PMB UNIDA Gontor siap merespons dalam 1×24 jam.
          </p>
        </header>

        {/* Main 2-Column Layout */}
        <div className="kontak-grid">
          {/* Kiri: Form Kirim Pesan */}
          <section className="wustqo-card kontak-reveal" aria-label="Formulir Kontak">
            <h2 className="card-heading">Kirim Pesan</h2>
            <p className="card-sub">
              Ceritakan kebutuhanmu, kami akan follow up secepat mungkin.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="nama">
                    Nama Lengkap
                  </label>
                  <input
                    id="nama"
                    type="text"
                    required
                    className="form-control"
                    placeholder="Nama kamu"
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="form-control"
                    placeholder="email@contoh.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="status">
                  Status
                </label>
                <select
                  id="status"
                  required
                  className="form-control"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="" disabled>
                    Pilih Status
                  </option>
                  <option value="Calon Mahasiswa Baru (Putra - Siman)">
                    Calon Mahasiswa Baru (Putra - Siman)
                  </option>
                  <option value="Calon Mahasiswi Baru (Putri - Mantingan)">
                    Calon Mahasiswi Baru (Putri - Mantingan)
                  </option>
                  <option value="Orang Tua / Wali Santri">
                    Orang Tua / Wali Santri
                  </option>
                  <option value="Panitia / Tamu Umum">Panitia / Tamu Umum</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subjek">
                  Subjek
                </label>
                <input
                  id="subjek"
                  type="text"
                  required
                  className="form-control"
                  placeholder="Topik pesan kamu"
                  value={formData.subjek}
                  onChange={(e) =>
                    setFormData({ ...formData, subjek: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="pesan">
                  Pesan
                </label>
                <textarea
                  id="pesan"
                  required
                  className="form-control"
                  placeholder="Tulis pesan atau pertanyaanmu di sini..."
                  value={formData.pesan}
                  onChange={(e) =>
                    setFormData({ ...formData, pesan: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="submit-btn">
                <Send size={16} />
                <span>Kirim Pesan</span>
              </button>

              {submitted && (
                <div className="submit-feedback">
                  <CheckCircle2 size={18} />
                  <span>
                    Pesanmu siap diteruskan ke WhatsApp resmi panitia WUSTQO &apos;27!
                  </span>
                </div>
              )}
            </form>
          </section>

          {/* Kanan: Peta Kampus + Hubungi Kami */}
          <div className="right-stack kontak-reveal">
            {/* Kartu Peta Lokasi Kampus */}
            <section className="wustqo-card" aria-label="Lokasi Kampus">
              <div className="campus-switcher">
                <button
                  type="button"
                  className={`campus-tab ${campus === 'siman' ? 'active' : ''}`}
                  onClick={() => setCampus('siman')}
                >
                  Kampus Pusat (Siman)
                </button>
                <button
                  type="button"
                  className={`campus-tab ${campus === 'mantingan' ? 'active' : ''}`}
                  onClick={() => setCampus('mantingan')}
                >
                  Kampus Putri (Mantingan)
                </button>
              </div>

              <div className="location-header">
                <div className="location-pin-badge">
                  <MapPin size={19} />
                </div>
                <div>
                  <h4>{activeCampus.name}</h4>
                  <p>{activeCampus.address}</p>
                </div>
              </div>

              <div className="map-frame-box">
                <iframe
                  title={activeCampus.name}
                  src={activeCampus.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={activeCampus.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-link"
              >
                <span>Lihat di Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </section>

            {/* Kartu Hubungi Kami */}
            <section className="wustqo-card" aria-label="Kontak Langsung">
              <h3 className="channel-card-title">Hubungi Kami</h3>

              <div className="channel-item email-box">
                <div className="channel-left">
                  <div className="channel-icon maroon">
                    <Mail size={17} />
                  </div>
                  <div className="channel-meta">
                    <span>Email Resmi</span>
                    <strong>pmb@unida.gontor.ac.id</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => handleCopy('pmb@unida.gontor.ac.id', 'email')}
                >
                  {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedField === 'email' ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>

              <div className="channel-item wa-box">
                <div className="channel-left">
                  <div className="channel-icon green">
                    <Phone size={17} />
                  </div>
                  <div className="channel-meta">
                    <span>WhatsApp Helpdesk</span>
                    <strong>+62 821 3970 3726</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={() => handleCopy('+6282139703726', 'wa')}
                >
                  {copiedField === 'wa' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedField === 'wa' ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>

              <div className="channel-item hours-box">
                <div className="channel-left">
                  <div className="channel-icon brown">
                    <Clock size={17} />
                  </div>
                  <div className="channel-meta">
                    <span>Jam Operasional Sekretariat</span>
                    <strong>Sabtu – Kamis • 08.00 – 16.00 WIB</strong>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* FAQ Cepat Sebelum Mengirim Pesan */}
        <section className="faq-strip kontak-reveal" aria-label="Pertanyaan Umum">
          <h3 className="faq-strip-title">
            <Sparkles size={16} color="#6D1412" />
            <span>Pertanyaan yang Sering Diajukan (FAQ Cepat)</span>
          </h3>
          {QUICK_FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={17}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                </button>
                {isOpen && <p className="faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </section>

        {/* Baris Pil Sosial Media Resmi */}
        <nav className="social-pills-bar" aria-label="Kanal Media Sosial Resmi">
          {SOCIAL_LINKS.map((soc, index) => (
            <a
              key={`${soc.label}-${index}`}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill-item"
            >
              {soc.icon}
              <span>{soc.label}</span>
            </a>
          ))}
        </nav>
      </main>

      {/* Footer Resmi WUSTQO */}
      <footer className="footer">
        <div className="footer-top-bar">
          <span>unida.gontor.ac.id</span>
          <span className="fountain-motto">The Fountain of Wisdom</span>
        </div>
        <div className="container footer-main">
          <div className="footer-brand">
            <span className="footer-arabic">الْوُثْقَى</span>
            <h3>WUSTQO — OSPEK UNIDA 2027</h3>
            <p>Universitas Darussalam Gontor • Ponorogo, Jawa Timur</p>
          </div>
          <div className="footer-tagline">
            <span>FAITH</span> • <span>STRENGTH</span> • <span>WORTH</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default KontakPage;