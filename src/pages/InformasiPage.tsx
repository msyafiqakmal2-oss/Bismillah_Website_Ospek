import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  BookOpen,
  CheckSquare,
  Download,
  ExternalLink,
  FileText,
  Sparkles,
  Square,
  Users,
  X,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { ParticleMode } from '../data/wustqoData';

type InfoCategory = 'all' | 'pendaftaran' | 'persiapan' | 'kampus';

interface InfoItem {
  id: string;
  number: string;
  title: string;
  hoverPrompt: string;
  tag: string;
  category: Exclude<InfoCategory, 'all'>;
  previewImage: string;
  summary: string;
  highlights: string[];
  checklist?: string[];
  actionLabel: string;
  actionUrl?: string;
}

const INFO_ITEMS: InfoItem[] = [
  {
    id: 'profil-unida',
    number: '01',
    title: 'Profil Lengkap UNIDA',
    hoverPrompt: 'Mengenal sejarah, sistem pesantren mahasiswa, & kampus UNIDA Gontor...',
    tag: 'INFORMASI',
    category: 'kampus',
    previewImage: '/images/hero-ospek-2027.jpg',
    summary:
      'Universitas Darussalam Gontor (UNIDA Gontor) adalah perguruan tinggi wakaf berbasis sistem pesantren mahasiswa penuh (full-boarding) yang memadukan ilmu pengetahuan modern dengan nilai-nilai keislaman.',
    highlights: [
      'Sistem pendidikan berasrama 24 jam (integrasi masjid, kelas, asrama, & olahraga)',
      'Bahasa pengantar perkuliahan bilingual (Bahasa Arab & Bahasa Inggris)',
      'Kampus Pusat Putra di Siman (Ponorogo) & Kampus Putri di Mantingan (Ngawi)',
    ],
    actionLabel: 'Kunjungi Situs Resmi UNIDA',
    actionUrl: 'https://unida.gontor.ac.id',
  },
  {
    id: 'tata-cara-pendaftaran',
    number: '02',
    title: 'Tata Cara Pendaftaran',
    hoverPrompt: 'Alur lengkap registrasi calon mahasiswa baru langkah demi langkah...',
    tag: 'PENDAFTARAN',
    category: 'pendaftaran',
    previewImage: '/images/filosofi-nama.jpg',
    summary:
      'Panduan alur registrasi ulang peserta OSPEK WUSTQO 2027 mulai dari pembuatan akun portal, unggah berkas identitas, verifikasi pembayaran, hingga pencetakan kartu peserta.',
    highlights: [
      '1. Login menggunakan Nomor Pendaftaran / NIM Sementara PMB',
      '2. Lengkapi biodata diri, ukuran jas almamater, & riwayat kesehatan',
      '3. Unggah scan surat pernyataan bermeterai & bukti pelunasan',
      '4. Unduh Kartu Tanda Peserta OSPEK WUSTQO 2027',
    ],
    actionLabel: 'Buka Portal Pendaftaran',
    actionUrl: 'https://pmb.unida.gontor.ac.id',
  },
  {
    id: 'guidebook',
    number: '03',
    title: 'Guide Book',
    hoverPrompt: 'Unduh buku panduan resmi OSPEK WUSTQO ’27 & tata tertib peserta...',
    tag: 'PANDUAN',
    category: 'pendaftaran',
    previewImage: '/images/logo-wustqo.jpg',
    summary:
      'Buku saku wajib bagi seluruh mahasiswa baru angkatan WUSTQO 2027 yang memuat filosofi angkatan, jadwal kegiatan harian, tata tertib kampus, serta lagu-lagu himne.',
    highlights: [
      'Bab I: Filosofi Al-‘Urwah Al-Wutsqā (Faith, Strength, Worth)',
      'Bab II: Tata Tertib Kehidupan Asrama & Etika Akademik',
      'Bab III: Rundown Kegiatan Pekan Perkenalan Khutbatu-l-‘Arsy & OSPEK',
    ],
    actionLabel: 'Unduh Guide Book (PDF)',
    actionUrl: '#download-guidebook',
  },
  {
    id: 'tes-minat-bakat',
    number: '04',
    title: 'Tes Minat Bakat',
    hoverPrompt: 'Klik untuk menuju portal pemetaan potensi akademik & minat bakat...',
    tag: 'ASESMEN',
    category: 'pendaftaran',
    previewImage: '/images/pilar-1-faith.jpg',
    summary:
      'Asesmen pemetaan potensi diri, gaya belajar, serta minat ekstrakurikuler mahasiswa baru untuk mempermudah penempatan Unit Kegiatan Mahasiswa (UKM) dan pembinaan akademik.',
    highlights: [
      'Durasi pengerjaan ± 35 menit secara daring',
      'Wajib dikerjakan mandiri sebelum kedatangan ke kampus',
      'Hasil pemetaan langsung terhubung ke profil pembimbing akademik',
    ],
    actionLabel: 'Mulai Tes Minat Bakat',
    actionUrl: '#portal-tes-minat',
  },
  {
    id: 'tes-kepribadian',
    number: '05',
    title: 'Tes Kepribadian',
    hoverPrompt: 'Klik untuk menuju tes psikometri & kesiapan adaptasi kehidupan kampus...',
    tag: 'ASESMEN',
    category: 'pendaftaran',
    previewImage: '/images/pilar-2-strength.jpg',
    summary:
      'Instrumen psikometri untuk memahami karakter kepemimpinan, kerja sama tim, dan kesiapan adaptasi mahasiswa baru dalam lingkungan pesantren kampus.',
    highlights: [
      'Terdiri dari 60 butir pernyataan situasional (tanpa jawaban salah/benar)',
      'Pastikan koneksi internet stabil selama sesi berlangsung',
      'Sertifikat bukti penyelesaian tes otomatis tersimpan di akun peserta',
    ],
    actionLabel: 'Mulai Tes Kepribadian',
    actionUrl: '#portal-tes-kepribadian',
  },
  {
    id: 'surat-pernyataan',
    number: '06',
    title: 'Surat Permohonan & Pernyataan',
    hoverPrompt: 'Unduh templat resmi surat pernyataan santri/mahasiswa & wali...',
    tag: 'BERKAS',
    category: 'pendaftaran',
    previewImage: '/images/tipografi-font.jpg',
    summary:
      'Kumpulan dokumen administratif wajib yang harus dicetak, diisi dengan tulisan rapi, ditandatangani di atas meterai Rp10.000, dan diserahkan saat daftar ulang fisik.',
    highlights: [
      'Surat Permohonan Menjadi Mahasiswa UNIDA Gontor',
      'Surat Pernyataan Kesanggupan Menaati Disiplin Asrama & Kampus',
      'Surat Pernyataan Persetujuan Orang Tua / Wali Mahasiswa',
    ],
    actionLabel: 'Unduh Paket Dokumen (.ZIP)',
    actionUrl: '#download-surat',
  },
  {
    id: 'daftar-perlengkapan',
    number: '07',
    title: 'Daftar Perlengkapan',
    hoverPrompt: 'Cek daftar barang pribadi, ibadah, & kebutuhan asrama yang wajib dibawa...',
    tag: 'PERSIAPAN',
    category: 'persiapan',
    previewImage: '/images/banner-pilar.jpg',
    summary:
      'Gunakan daftar periksa interaktif di bawah ini untuk memastikan seluruh perlengkapan ibadah, kuliah, dan kebutuhan kamar asrama sudah siap sebelum berangkat.',
    highlights: [
      'Beri tanda centang pada item yang sudah kamu masukkan ke dalam koper:',
    ],
    checklist: [
      'Al-Qur’an terjemah, perlengkapan shalat, & peci hitam polos (putra)',
      'Kemeja putih lengan panjang polos & celana kain gelap formal',
      'Sepatu pantofel hitam formal & sepatu olahraga beserta kaus kaki',
      'Alat tulis lengkap, buku catatan, & botol minum pribadi (tumbler)',
      'Perlengkapan mandi, handuk, & obat-obatan pribadi secukupnya',
      'Sprei ukuran single bed (90×200 cm) & gembok lemari',
    ],
    actionLabel: 'Simpan Checklist di Browser',
  },
  {
    id: 'outfit-unida',
    number: '08',
    title: 'Outfit UNIDA',
    hoverPrompt: 'Panduan aturan berpakaian harian, kuliah, olahraga, & acara resmi...',
    tag: 'ATRIBUT',
    category: 'persiapan',
    previewImage: '/images/palet-warna.jpg',
    summary:
      'Standar berpakaian rapi, sopan, dan mencerminkan identitas mahasiswa pesantren selama mengikuti rangkaian OSPEK WUSTQO 2027 maupun perkuliahan harian.',
    highlights: [
      'Sesi Pembukaan & Sidang Senat: Kemeja putih, dasi, celana/rok gelap, & jas almamater',
      'Kuliah Harian: Kemeja berkerah rapi (tidak ketat/transparan) & sepatu tertutup',
      'Olahraga & Kerja Bakti: Kaus olahraga lengan panjang/pendek sopan & celana training',
      'Ibadah & Kegiatan Malam: Baju koko / gamis sopan & peci / jilbab syar’i',
    ],
    actionLabel: 'Lihat Panduan Visual Dresscode',
  },
  {
    id: 'kegiatan-ormawa',
    number: '09',
    title: 'Kegiatan Organisasi Mahasiswa',
    hoverPrompt: 'Jelajahi DEMA, HMP, UKM olahraga, seni, riset, & kepanduan...',
    tag: 'KEMAHASISWAAN',
    category: 'kampus',
    previewImage: '/images/pilar-3-worth.jpg',
    summary:
      'Wadah pengembangan kepemimpinan, bakat, dan minat mahasiswa di bawah bimbingan Direktorat Kepengasuhan dan Kemahasiswaan UNIDA Gontor.',
    highlights: [
      'Dewan Mahasiswa (DEMA) & Himpunan Mahasiswa Program Studi (HMP)',
      'Koordinator Gugus Depan Gerakan Pramuka & Menwa',
      'UKM Olahraga (Futsal, Basket, Badminton, Panahan, Bela Diri)',
      'UKM Keilmuan & Seni (Debat Bahasa Arab/Inggris, Kaligrafi, Jurnalistik, Riset)',
    ],
    actionLabel: 'Eksplorasi Direktori UKM',
  },
  {
    id: 'galeri',
    number: '10',
    title: 'Galeri',
    hoverPrompt: 'Momen kebersamaan, atmosfer kampus, & kilas balik kegiatan OSPEK...',
    tag: 'DOKUMENTASI',
    category: 'kampus',
    previewImage: '/images/hero-ospek-2027.jpg',
    summary:
      'Dokumentasi visual atmosfer kampus Universitas Darussalam Gontor, arsip identitas visual WUSTQO 2027, serta semangat kebersamaan angkatan.',
    highlights: [
      'Upacara Apel Tahunan Pekan Perkenalan Khutbatu-l-‘Arsy',
      'Sesi Pengenalan Fakultas & Orientasi Kehidupan Asrama',
      'Identitas Visual & Kaligrafi Resmi Angkatan WUSTQO 2027',
    ],
    actionLabel: 'Lihat Arsip Kartu Identitas',
    actionUrl: '/#informasi',
  },
  {
    id: 'faq',
    number: '11',
    title: 'FAQ (Pertanyaan Umum)',
    hoverPrompt: 'Jawaban cepat atas pertanyaan yang paling sering diajukan peserta...',
    tag: 'BANTUAN',
    category: 'kampus',
    previewImage: '/images/filosofi-nama.jpg',
    summary:
      'Kumpulan jawaban atas pertanyaan yang paling sering diajukan calon mahasiswa baru dan orang tua wali terkait pelaksanaan OSPEK UNIDA 2027.',
    highlights: [
      'T: Apakah seluruh mahasiswa baru wajib tinggal di asrama? — J: Ya, seluruh mahasiswa S1 wajib mukim di asrama kampus.',
      'T: Apakah diperbolehkan membawa laptop/HP? — J: Laptop diperbolehkan untuk keperluan akademik sesuai regulasi asrama.',
      'T: Bagaimana jika butuh bantuan mendesak saat perjalanan ke kampus? — J: Hubungi Helpdesk WhatsApp panitia di halaman Kontak.',
    ],
    actionLabel: 'Tanya Langsung ke Panitia',
    actionUrl: '/kontak',
  },
  {
    id: 'susunan-kepanitiaan',
    number: '12',
    title: 'Susunan Kepanitiaan',
    hoverPrompt: 'Mengenal struktur panitia OSPEK WUSTQO 2027 beserta divisi terkait...',
    tag: 'ORGANISASI',
    category: 'kampus',
    previewImage: '/images/logo-wustqo.jpg',
    summary:
      'Struktur pelaksana OSPEK UNIDA Gontor 2027 yang terdiri dari unsur Pimpinan Universitas, Dosen Pembimbing, serta Dewan Mahasiswa (DEMA).',
    highlights: [
      'Pelindung & Penasihat: Rektorat & Wakil Rektor III UNIDA Gontor',
      'Penanggung Jawab Lapangan: Direktorat Kepengasuhan & Kemahasiswaan',
      'Ketua Panitia & Sekretaris Pelaksana: Pengurus DEMA UNIDA Gontor',
      'Divisi Acara, Kesekretariatan, Perlengkapan, Kesehatan, & Publikasi Media',
    ],
    actionLabel: 'Hubungi Sekretariat Panitia',
    actionUrl: '/kontak',
  },
];

const CATEGORY_TABS: { id: InfoCategory; label: string }[] = [
  { id: 'all', label: 'Semua (12)' },
  { id: 'pendaftaran', label: 'Pendaftaran & Tes' },
  { id: 'persiapan', label: 'Perlengkapan & Outfit' },
  { id: 'kampus', label: 'Kampus & Panitia' },
];

export const InformasiPage: React.FC = () => {
  const [particleMode, setParticleMode] = useState<ParticleMode>('mixed');
  const [activeCategory, setActiveCategory] = useState<InfoCategory>('all');
  const [hoveredItem, setHoveredItem] = useState<InfoItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<InfoItem | null>(null);
  const [checkedGear, setCheckedGear] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('wustqo_gear_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const listWrapRef = useRef<HTMLDivElement | null>(null);
  const previewCardRef = useRef<HTMLDivElement | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const quickRotateRef = useRef<gsap.QuickToFunc | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? INFO_ITEMS
      : INFO_ITEMS.filter((item) => item.category === activeCategory);

  // Setup GSAP quickTo untuk floating preview card yang mengikuti gerakan vertikal kursor
  useEffect(() => {
    if (!previewCardRef.current) return;
    quickYRef.current = gsap.quickTo(previewCardRef.current, 'y', {
      duration: 0.42,
      ease: 'power3.out',
    });
    quickRotateRef.current = gsap.quickTo(previewCardRef.current, 'rotation', {
      duration: 0.5,
      ease: 'power2.out',
    });
  }, []);

  // Animasi entrance saat kategori berubah
  useEffect(() => {
    if (!listWrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.info-row-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: 'power2.out',
        }
      );
    }, listWrapRef);
    return () => ctx.revert();
  }, [activeCategory]);

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!listWrapRef.current || !quickYRef.current || !quickRotateRef.current) return;
    const rect = listWrapRef.current.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    const clampedY = Math.max(20, Math.min(rect.height - 250, relY - 110));
    quickYRef.current(clampedY);
    quickRotateRef.current(e.movementY * 0.25);
  };

  const toggleGearItem = (label: string) => {
    setCheckedGear((prev) => {
      const next = { ...prev, [label]: !prev[label] };
      localStorage.setItem('wustqo_gear_checklist', JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="info-page-shell">
      <style>{`
        .info-page-shell {
          min-height: 100vh;
          position: relative;
          background-color: #F5F1E3;
          background-image:
            radial-gradient(circle at 15% 15%, rgba(196, 154, 82, 0.16) 0%, transparent 45%),
            radial-gradient(circle at 85% 80%, rgba(109, 20, 18, 0.08) 0%, transparent 48%);
          color: #2B180A;
        }

        .info-main {
          position: relative;
          z-index: 10;
          max-width: 1180px;
          margin: 0 auto;
          padding: 48px 24px 96px;
        }

        /* HEADER */
        .info-header {
          text-align: center;
          max-width: 740px;
          margin: 0 auto 36px;
        }

        .info-eyebrow {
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
          letter-spacing: 0.16em;
          color: #6D1412;
          margin-bottom: 14px;
        }

        .info-title {
          font-family: 'Cinzel', serif;
          font-size: clamp(2.1rem, 4.6vw, 3.4rem);
          font-weight: 900;
          color: #482A15;
          line-height: 1.1;
          margin-bottom: 12px;
        }

        .info-subtitle {
          font-size: 0.98rem;
          color: #664C39;
        }

        /* CATEGORY FILTER PILLS */
        .info-filter-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 36px;
        }

        .filter-pill-btn {
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid rgba(196, 154, 82, 0.48);
          background: rgba(255, 253, 248, 0.88);
          font-family: 'Cinzel', serif;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #482A15;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .filter-pill-btn:hover {
          border-color: #6D1412;
          background: rgba(196, 154, 82, 0.16);
        }

        .filter-pill-btn.active {
          background: #6D1412;
          color: #F5F1E3;
          border-color: #C49A52;
          box-shadow: 0 6px 18px rgba(109, 20, 18, 0.26);
        }

        /* INTERACTIVE LIST STAGE (Referensi Video) */
        .info-list-stage {
          position: relative;
          border-top: 1.5px solid rgba(72, 42, 21, 0.22);
        }

        .info-row-item {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 22px 24px;
          border: none;
          border-bottom: 1px solid rgba(72, 42, 21, 0.16);
          background: transparent;
          text-align: left;
          cursor: pointer;
          overflow: hidden;
          transition: padding 0.32s cubic-bezier(0.22, 1, 0.36, 1);
          font-family: inherit;
        }

        /* Sapuan Latar Dark Maroon saat Hover */
        .info-row-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, #6D1412 0%, #482A15 100%);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 1;
        }

        .info-row-item:hover::before {
          transform: scaleX(1);
        }

        .info-row-item:hover {
          padding-left: 32px;
          padding-right: 32px;
        }

        .row-left-group {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 20px;
          min-width: 0;
          flex: 1;
        }

        .row-number {
          font-family: 'Cinzel', serif;
          font-size: 0.84rem;
          font-weight: 800;
          color: #C49A52;
          letter-spacing: 0.1em;
          flex-shrink: 0;
        }

        /* Kinetic Text Slot Roll (Judul berganti Kalimat Ajakan saat Hover) */
        .row-text-slot {
          position: relative;
          height: 34px;
          overflow: hidden;
          flex: 1;
        }

        .row-title-primary,
        .row-title-hover {
          display: block;
          line-height: 34px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
        }

        .row-title-primary {
          font-family: 'Cinzel', serif;
          font-size: clamp(1.1rem, 2.2vw, 1.55rem);
          font-weight: 800;
          color: #482A15;
          letter-spacing: 0.03em;
        }

        .row-title-hover {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.96rem;
          font-weight: 500;
          color: #F5F1E3;
          opacity: 0;
        }

        .info-row-item:hover .row-title-primary {
          transform: translateY(-100%);
          opacity: 0;
        }

        .info-row-item:hover .row-title-hover {
          transform: translateY(-100%);
          opacity: 1;
        }

        .row-right-group {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .row-tag {
          font-family: 'Cinzel', serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: #765B46;
          transition: color 0.28s ease;
        }

        .info-row-item:hover .row-tag {
          color: #E3BC74;
        }

        .row-arrow {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 1px solid rgba(196, 154, 82, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #482A15;
          transition: all 0.28s ease;
        }

        .info-row-item:hover .row-arrow {
          background: #C49A52;
          color: #2B180A;
          transform: rotate(45deg);
        }

        /* FLOATING PREVIEW CARD (MENGIKUTI KURSOR SEPERTI DI VIDEO) */
        .floating-preview-card {
          position: absolute;
          right: 115px;
          top: 0;
          width: 310px;
          background: #FFFDF8;
          padding: 10px;
          border-radius: 18px;
          border: 2px solid #C49A52;
          box-shadow: 0 26px 56px rgba(45, 24, 10, 0.34);
          pointer-events: none;
          z-index: 25;
          opacity: 0;
          transform: scale(0.92);
          transition: opacity 0.25s ease, transform 0.28s ease;
        }

        .floating-preview-card.is-visible {
          opacity: 1;
          transform: scale(1);
        }

        .floating-preview-card img {
          width: 100%;
          height: 175px;
          object-fit: cover;
          border-radius: 11px;
          display: block;
        }

        .preview-card-caption {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 6px 2px;
          font-size: 0.74rem;
          font-weight: 700;
          color: #6D1412;
        }

        /* SLIDE-OVER DETAIL DRAWER SAAT BARIS DIKLIK */
        .drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(29, 15, 6, 0.65);
          backdrop-filter: blur(6px);
          z-index: 200;
          display: flex;
          justify-content: flex-end;
        }

        .drawer-panel {
          width: 100%;
          max-width: 540px;
          height: 100%;
          background: #F5F1E3;
          border-left: 2px solid #C49A52;
          padding: 32px 28px;
          overflow-y: auto;
          box-shadow: -20px 0 60px rgba(0, 0, 0, 0.35);
          animation: slideInDrawer 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes slideInDrawer {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .drawer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .drawer-badge {
          font-family: 'Cinzel', serif;
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: #6D1412;
          background: rgba(109, 20, 18, 0.1);
          padding: 5px 14px;
          border-radius: 999px;
        }

        .drawer-close-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1.5px solid #C49A52;
          background: #FFFDF8;
          color: #482A15;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .drawer-cover {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 16px;
          border: 1.5px solid #C49A52;
          margin-bottom: 20px;
        }

        .drawer-title {
          font-family: 'Cinzel', serif;
          font-size: 1.6rem;
          font-weight: 900;
          color: #482A15;
          margin-bottom: 10px;
        }

        .drawer-summary {
          font-size: 0.94rem;
          color: #5C4332;
          line-height: 1.65;
          margin-bottom: 20px;
        }

        .drawer-box {
          background: #FFFDF8;
          border: 1px solid rgba(196, 154, 82, 0.45);
          border-radius: 16px;
          padding: 18px 20px;
          margin-bottom: 22px;
        }

        .drawer-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .drawer-list li {
          font-size: 0.88rem;
          color: #2B180A;
          padding-left: 18px;
          position: relative;
        }

        .drawer-list li::before {
          content: '❖';
          position: absolute;
          left: 0;
          color: #6D1412;
          font-size: 0.72rem;
        }

        .checklist-btn {
          width: 100%;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: transparent;
          border: none;
          text-align: left;
          padding: 8px 4px;
          font-size: 0.88rem;
          color: #2B180A;
          cursor: pointer;
          font-family: inherit;
        }

        .checklist-btn.checked span {
          text-decoration: line-through;
          opacity: 0.65;
        }

        .drawer-cta-btn {
          width: 100%;
          padding: 14px 22px;
          border-radius: 999px;
          border: 1.5px solid #C49A52;
          background: linear-gradient(135deg, #6D1412 0%, #482A15 100%);
          color: #F5F1E3;
          font-family: 'Cinzel', serif;
          font-size: 0.88rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-decoration: none;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .floating-preview-card {
            display: none;
          }
          .row-title-hover {
            display: none;
          }
          .info-row-item:hover .row-title-primary {
            transform: none;
            opacity: 1;
            color: #F5F1E3;
          }
        }
      `}</style>

      <ParticleCanvas mode={particleMode} />
      <Navbar particleMode={particleMode} onChangeMode={setParticleMode} />

      <main className="info-main">
        {/* Header */}
        <header className="info-header">
          <div className="info-eyebrow">
            <Sparkles size={13} />
            <span>WUSTQO &apos;27 • PORTAL RESMI OSPEK UNIDA GONTOR</span>
          </div>
          <h1 className="info-title">Pusat Informasi</h1>
          <p className="info-subtitle">
            Temukan panduan lengkap pendaftaran, asesmen, atribut, perlengkapan asrama,
            hingga struktur kepanitiaan OSPEK WUSTQO 2027.
          </p>
        </header>

        {/* Filter Kategori */}
        <div className="info-filter-bar" role="tablist" aria-label="Filter Informasi">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill-btn ${activeCategory === tab.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Daftar Informasi Interaktif + Kartu Preview Mengikuti Kursor */}
        <div
          ref={listWrapRef}
          className="info-list-stage"
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredItem(null)}
        >
          {/* Floating Image Card (Desktop) */}
          <div
            ref={previewCardRef}
            className={`floating-preview-card ${hoveredItem ? 'is-visible' : ''}`}
            aria-hidden="true"
          >
            {hoveredItem && (
              <>
                <img src={hoveredItem.previewImage} alt={hoveredItem.title} />
                <div className="preview-card-caption">
                  <span>
                    {hoveredItem.number} • {hoveredItem.tag}
                  </span>
                  <span>Klik untuk detail →</span>
                </div>
              </>
            )}
          </div>

          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="info-row-item"
              onMouseEnter={() => setHoveredItem(item)}
              onClick={() => setSelectedItem(item)}
            >
              <div className="row-left-group">
                <span className="row-number">{item.number}</span>
                <div className="row-text-slot">
                  <span className="row-title-primary">{item.title}</span>
                  <span className="row-title-hover">{item.hoverPrompt}</span>
                </div>
              </div>

              <div className="row-right-group">
                <span className="row-tag">{item.tag}</span>
                <span className="row-arrow">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Slide-Over Detail Drawer Saat Item Diklik */}
      {selectedItem && (
        <div
          className="drawer-backdrop"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top">
              <span className="drawer-badge">
                {selectedItem.number} • {selectedItem.tag}
              </span>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup panel"
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={selectedItem.previewImage}
              alt={selectedItem.title}
              className="drawer-cover"
            />

            <h2 className="drawer-title">{selectedItem.title}</h2>
            <p className="drawer-summary">{selectedItem.summary}</p>

            <div className="drawer-box">
              <ul className="drawer-list">
                {selectedItem.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {/* Checklist Interaktif Khusus Item Daftar Perlengkapan */}
              {selectedItem.checklist && (
                <div style={{ marginTop: '12px' }}>
                  {selectedItem.checklist.map((gear) => {
                    const isChecked = !!checkedGear[gear];
                    return (
                      <button
                        key={gear}
                        type="button"
                        className={`checklist-btn ${isChecked ? 'checked' : ''}`}
                        onClick={() => toggleGearItem(gear)}
                      >
                        {isChecked ? (
                          <CheckSquare size={17} color="#6D1412" />
                        ) : (
                          <Square size={17} color="#765B46" />
                        )}
                        <span>{gear}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {selectedItem.actionUrl ? (
              <a
                href={selectedItem.actionUrl}
                target={selectedItem.actionUrl.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="drawer-cta-btn"
              >
                {selectedItem.actionUrl.startsWith('#download') ? (
                  <Download size={16} />
                ) : selectedItem.id === 'susunan-kepanitiaan' ? (
                  <Users size={16} />
                ) : selectedItem.id === 'guidebook' ? (
                  <BookOpen size={16} />
                ) : selectedItem.id === 'surat-pernyataan' ? (
                  <FileText size={16} />
                ) : (
                  <ExternalLink size={16} />
                )}
                <span>{selectedItem.actionLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                className="drawer-cta-btn"
                onClick={() => setSelectedItem(null)}
              >
                <span>{selectedItem.actionLabel}</span>
              </button>
            )}
          </div>
        </div>
      )}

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

export default InformasiPage;