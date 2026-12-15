import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Building2,
  GraduationCap,
  HandCoins,
  FileWarning,
  ScrollText,
  UserCheck,
  UserRoundCheck,
  Sparkles,
  Copy,
  Check,
  Printer,
  ChevronDown,
  Calculator,
  Wallet,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { ParticleMode } from '../data/wustqoData';

type TabMode = 'maklumat' | 'mahasiswa' | 'mahasiswi';

interface FeeComponent {
  no: number;
  title: string;
  subtitle: string;
  amount: number;
}

interface ProgramFeeConfig {
  id: string;
  name: string;
  faculty: string;
  spp: number;
  praktikum: number;
  pengembangan: number;
}

const PROGRAM_OPTIONS: ProgramFeeConfig[] = [
  { id: 'saa', name: 'STUDI PERBANDINGAN AGAMA', faculty: 'Ushuluddin', spp: 2500000, praktikum: 600000, pengembangan: 1150000 },
  { id: 'afi', name: 'AQIDAH DAN FILSAFAT ISLAM', faculty: 'Ushuluddin', spp: 2500000, praktikum: 600000, pengembangan: 1150000 },
  { id: 'iqt', name: 'ILMU AL-QURAN DAN TAFSIR', faculty: 'Ushuluddin', spp: 2500000, praktikum: 600000, pengembangan: 1150000 },
  { id: 'pai', name: 'PENDIDIKAN AGAMA ISLAM', faculty: 'Tarbiyah', spp: 2600000, praktikum: 650000, pengembangan: 1200000 },
  { id: 'pba', name: 'PENDIDIKAN BAHASA ARAB', faculty: 'Tarbiyah', spp: 2600000, praktikum: 650000, pengembangan: 1200000 },
  { id: 'tbi', name: 'PENDIDIKAN BAHASA INGGRIS (TBI)', faculty: 'Tarbiyah', spp: 2600000, praktikum: 650000, pengembangan: 1200000 },
  { id: 'pm', name: 'PERBANDINGAN MAZHAB', faculty: 'Syariah', spp: 2550000, praktikum: 600000, pengembangan: 1150000 },
  { id: 'hes', name: 'HUKUM EKONOMI SYARIAH', faculty: 'Syariah', spp: 2650000, praktikum: 650000, pengembangan: 1200000 },
  { id: 'ei', name: 'EKONOMI ISLAM', faculty: 'Ekonomi & Manajemen', spp: 2750000, praktikum: 700000, pengembangan: 1250000 },
  { id: 'mnj', name: 'MANAJEMEN', faculty: 'Ekonomi & Manajemen', spp: 2850000, praktikum: 700000, pengembangan: 1300000 },
  { id: 'akt', name: 'AKUNTANSI', faculty: 'Ekonomi & Manajemen', spp: 2850000, praktikum: 750000, pengembangan: 1300000 },
  { id: 'hi', name: 'HUBUNGAN INTERNASIONAL', faculty: 'Humaniora', spp: 2800000, praktikum: 700000, pengembangan: 1250000 },
  { id: 'ilkom', name: 'ILMU KOMUNIKASI', faculty: 'Humaniora', spp: 2850000, praktikum: 850000, pengembangan: 1300000 },
  { id: 'ti', name: 'TEKNIK INFORMATIKA', faculty: 'Sains & Teknologi', spp: 3100000, praktikum: 950000, pengembangan: 1450000 },
  { id: 'tip', name: 'TEKNOLOGI INDUSTRI PERTANIAN', faculty: 'Sains & Teknologi', spp: 2950000, praktikum: 900000, pengembangan: 1350000 },
  { id: 'agt', name: 'AGROTEKNOLOGI', faculty: 'Sains & Teknologi', spp: 2900000, praktikum: 850000, pengembangan: 1350000 },
  { id: 'pmat', name: 'PENDIDIKAN MATEMATIKA', faculty: 'Sains & Teknologi', spp: 2700000, praktikum: 700000, pengembangan: 1250000 },
  { id: 'farm', name: 'FARMASI', faculty: 'Ilmu Kesehatan', spp: 3650000, praktikum: 1350000, pengembangan: 1750000 },
  { id: 'gizi', name: 'ILMU GIZI (NUTRITION SCIENCE)', faculty: 'Ilmu Kesehatan', spp: 3400000, praktikum: 1200000, pengembangan: 1600000 },
  { id: 'k3', name: 'KESELAMATAN DAN KESEHATAN KERJA (K3)', faculty: 'Ilmu Kesehatan', spp: 3350000, praktikum: 1150000, pengembangan: 1550000 },
  { id: 'ked', name: 'PENDIDIKAN DOKTER', faculty: 'Kedokteran', spp: 12500000, praktikum: 3500000, pengembangan: 5000000 },
  { id: 'prof-apoteker', name: 'PROFESI APOTEKER', faculty: 'Ilmu Kesehatan', spp: 6500000, praktikum: 2000000, pengembangan: 2500000 },
  { id: 'prof-dokter', name: 'PROFESI DOKTER', faculty: 'Kedokteran', spp: 14000000, praktikum: 4000000, pengembangan: 5000000 },
];

const IMPORTANT_INFOS = [
  {
    title: 'Metode Pembayaran',
    desc: 'Transfer bank (Virtual Account BSI/Muamalat/BRI), e-wallet QRIS, atau langsung ke bagian keuangan kampus.',
    icon: <Building2 size={20} />,
  },
  {
    title: 'Program Beasiswa',
    desc: 'Tersedia skema beasiswa kader pesantren, hafizh Al-Qur’an, prestasi akademik, dan bantuan kurang mampu.',
    icon: <GraduationCap size={20} />,
  },
  {
    title: 'Bantuan Cicilan',
    desc: 'Hubungi bagian keuangan untuk pengajuan skema angsuran daftar ulang tanpa bunga (0%).',
    icon: <HandCoins size={20} />,
  },
  {
    title: 'Kebijakan Perubahan',
    desc: 'Rincian komponen biaya dapat disesuaikan sewaktu-waktu mengikuti kebijakan resmi Universitas Darussalam Gontor.',
    icon: <FileWarning size={20} />,
  },
];

function formatRupiah(num: number): string {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export const PembayaranPage: React.FC = () => {
  const [particleMode, setParticleMode] = useState<ParticleMode>('mixed');
  const [activeTab, setActiveTab] = useState<TabMode>('mahasiswa');
  const [selectedProdiId, setSelectedProdiId] = useState<string>('saa');
  const [installmentPlan, setInstallmentPlan] = useState<1 | 2 | 3>(1);
  const [copiedVa, setCopiedVa] = useState(false);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const totalDisplayRef = useRef<HTMLSpanElement | null>(null);
  const prevTotalRef = useRef<number>(8525000);

  const selectedProdi = useMemo(
    () => PROGRAM_OPTIONS.find((p) => p.id === selectedProdiId) || PROGRAM_OPTIONS[0],
    [selectedProdiId]
  );

  // Rincian Komponen Biaya sesuai referensi video (Mahasiswa 15 item, Mahasiswi 20 item)
  const feeItems: FeeComponent[] = useMemo(() => {
    const commonStart: FeeComponent[] = [
      { no: 1, title: 'Sumbangan Gedung', subtitle: 'Kontribusi pengembangan fasilitas gedung', amount: 850000 },
      { no: 2, title: 'Sumbangan Peringatan 100 Tahun Gontor', subtitle: 'Kontribusi perayaan 100 tahun pondok pesantren', amount: 300000 },
      { no: 3, title: 'Majalah Gontor', subtitle: 'Langganan majalah kampus tahunan', amount: 280000 },
      { no: 4, title: 'Biaya SPP', subtitle: 'Sumbangan Pembinaan Pendidikan (Semester 1)', amount: selectedProdi.spp },
      { no: 5, title: 'Praktikum', subtitle: 'Biaya praktikum dan laboratorium', amount: selectedProdi.praktikum },
      { no: 6, title: 'Pengembangan Institusi', subtitle: 'Dana pengembangan sarana dan prasarana institusi', amount: selectedProdi.pengembangan },
      { no: 7, title: 'Kepanitiaan', subtitle: 'Kontribusi untuk kegiatan kepanitiaan mahasiswa', amount: 375000 },
      {
        no: 8,
        title: activeTab === 'mahasiswi' ? 'Asrama dan Kegiatan Mahasiswi' : 'Asrama dan Kegiatan Mahasiswa',
        subtitle: activeTab === 'mahasiswi' ? 'Biaya asrama dan kegiatan mahasiswi per bulan' : 'Biaya asrama dan kegiatan mahasiswa per bulan',
        amount: 600000,
      },
      { no: 9, title: 'Uang Makan', subtitle: 'Biaya makan di asrama per bulan', amount: 370000 },
      { no: 10, title: 'Uang Kesehatan', subtitle: 'Dana kesehatan dan asuransi kesehatan dasar', amount: 150000 },
      { no: 11, title: 'Sewa Lemari', subtitle: 'Biaya sewa lemari asrama', amount: 160000 },
      { no: 12, title: 'Pembelian Kasur', subtitle: 'Kontribusi pembelian dan perawatan kasur asrama', amount: 250000 },
    ];

    if (activeTab === 'mahasiswi') {
      return [
        ...commonStart,
        { no: 13, title: 'Jas Almamater', subtitle: 'Seragam jas almamater UNIDA Gontor', amount: 160000 },
        { no: 14, title: 'Buku IELTS Kelas Bahasa', subtitle: 'Materi dan buku persiapan IELTS serta bahasa', amount: 300000 },
        { no: 15, title: 'Kepanitiaan OSPEK', subtitle: 'Biaya orientasi dan kegiatan OSPEK WUSTQO ’27', amount: 500000 },
        { no: 16, title: 'Seragam UNIDA Tosca', subtitle: 'Seragam UNIDA warna tosca', amount: 265000 },
        { no: 17, title: 'Seragam UNIDA Krem', subtitle: 'Seragam UNIDA warna krem', amount: 265000 },
        { no: 18, title: 'Kerudung Krem', subtitle: 'Kerudung untuk kegiatan kampus', amount: 80000 },
        { no: 19, title: 'Seragam Olahraga', subtitle: 'Pakaian olahraga almamater', amount: 189000 },
        { no: 20, title: 'Tas Sandal', subtitle: 'Tas dan sandal almamater', amount: 25000 },
      ];
    }

    return [
      ...commonStart,
      { no: 13, title: 'Jas dan Kaus Almamater', subtitle: 'Seragam dan pakaian almamater', amount: 300000 },
      { no: 14, title: 'Buku IELTS Kelas Bahasa', subtitle: 'Materi dan buku persiapan IELTS serta bahasa', amount: 300000 },
      { no: 15, title: 'Kepanitiaan OSPEK', subtitle: 'Biaya orientasi dan kegiatan OSPEK WUSTQO ’27', amount: 500000 },
    ];
  }, [activeTab, selectedProdi]);

  const totalCost = useMemo(
    () => feeItems.reduce((sum, item) => sum + item.amount, 0),
    [feeItems]
  );

  // Animasi entrance saat halaman dibuka
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pay-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  // Animasi stagger kartu biaya saat ganti tab / prodi
  useEffect(() => {
    if (activeTab === 'maklumat') return;
    gsap.fromTo(
      '.fee-item-card',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.02, ease: 'power2.out' }
    );
  }, [activeTab, selectedProdiId]);

  // Animasi rolling counter pada Total Biaya Pendaftaran
  useEffect(() => {
    if (!totalDisplayRef.current) return;
    const obj = { val: prevTotalRef.current };
    gsap.to(obj, {
      val: totalCost,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => {
        if (totalDisplayRef.current) {
          totalDisplayRef.current.textContent = formatRupiah(Math.round(obj.val));
        }
      },
      onComplete: () => {
        prevTotalRef.current = totalCost;
      },
    });
  }, [totalCost]);

  const handleCopyVa = () => {
    navigator.clipboard.writeText('8801202700192600');
    setCopiedVa(true);
    setTimeout(() => setCopiedVa(false), 1800);
  };

  return (
    <div ref={pageRef} className="pay-page-shell">
      <style>{`
        .pay-page-shell {
          min-height: 100vh;
          position: relative;
          background-color: #F5F1E3;
          background-image:
            radial-gradient(circle at 18% 12%, rgba(196, 154, 82, 0.18) 0%, transparent 45%),
            radial-gradient(circle at 82% 75%, rgba(109, 20, 18, 0.08) 0%, transparent 48%);
          color: #2B180A;
        }

        .pay-main {
          position: relative;
          z-index: 10;
          max-width: 1180px;
          margin: 0 auto;
          padding: 46px 24px 88px;
        }

        /* HEADER */
        .pay-header {
          text-align: center;
          max-width: 740px;
          margin: 0 auto 30px;
        }

        .pay-eyebrow {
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
        }

        .pay-title {
          font-family: 'Cinzel', serif;
          font-size: clamp(2rem, 4.4vw, 3.3rem);
          font-weight: 900;
          color: #482A15;
          line-height: 1.12;
          margin-bottom: 12px;
        }

        .pay-subtitle {
          font-size: 0.98rem;
          color: #664C39;
        }

        /* TABS: MAKLUMAT | MAHASISWA | MAHASISWI */
        .pay-tabs-bar {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
        }

        .pay-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          border-radius: 14px;
          border: 1.5px solid rgba(196, 154, 82, 0.5);
          background: #FFFDF8;
          font-family: 'Cinzel', serif;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #482A15;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(72, 42, 21, 0.06);
          transition: all 0.25s ease;
        }

        .pay-tab-btn:hover {
          border-color: #6D1412;
          transform: translateY(-2px);
        }

        .pay-tab-btn.active {
          background: linear-gradient(135deg, #6D1412 0%, #482A15 100%);
          color: #F5F1E3;
          border-color: #C49A52;
          box-shadow: 0 10px 24px rgba(109, 20, 18, 0.28);
        }

        /* PRODI SELECTOR BAR */
        .prodi-selector-row {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 34px;
        }

        .prodi-selector-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Cinzel', serif;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #482A15;
        }

        .prodi-select-wrap {
          position: relative;
          min-width: 320px;
        }

        .prodi-select {
          width: 100%;
          appearance: none;
          padding: 11px 40px 11px 18px;
          border-radius: 12px;
          border: 1.5px solid #C49A52;
          background: #FFFDF8;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: #482A15;
          cursor: pointer;
          outline: none;
          box-shadow: 0 6px 18px rgba(72, 42, 21, 0.07);
        }

        .prodi-select-icon {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: #6D1412;
        }

        /* SELECTED PRODI SUBHEADER */
        .prodi-heading-block {
          text-align: center;
          margin-bottom: 28px;
        }

        .prodi-heading-block h2 {
          font-family: 'Cinzel', serif;
          font-size: clamp(1.4rem, 3vw, 2rem);
          font-weight: 900;
          color: #482A15;
          letter-spacing: 0.05em;
        }

        .prodi-heading-block p {
          font-size: 0.86rem;
          color: #765B46;
        }

        /* FEE CARDS GRID (3 Columns like Video Reference) */
        .fee-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 34px;
        }

        .fee-item-card {
          position: relative;
          background: #FFFDF8;
          border: 1.5px solid rgba(196, 154, 82, 0.42);
          border-radius: 18px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-shadow: 0 10px 26px rgba(72, 42, 21, 0.06);
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }

        .fee-item-card:hover {
          transform: translateY(-4px);
          border-color: #6D1412;
          box-shadow: 0 16px 34px rgba(109, 20, 18, 0.14);
        }

        /* Dekorasi sudut bawah kanan seperti di video namun bernuansa emas WUSTQO */
        .fee-item-card::after {
          content: '';
          position: absolute;
          right: -14px;
          bottom: -14px;
          width: 72px;
          height: 72px;
          border-radius: 16px;
          background: rgba(196, 154, 82, 0.12);
          pointer-events: none;
        }

        .fee-card-top {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 16px;
        }

        .fee-num-badge {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: #F4ECE0;
          border: 1px solid rgba(196, 154, 82, 0.55);
          color: #6D1412;
          font-family: 'Cinzel', serif;
          font-size: 0.78rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .fee-card-top h3 {
          font-size: 0.94rem;
          font-weight: 700;
          color: #2B180A;
          line-height: 1.32;
          margin-bottom: 3px;
        }

        .fee-card-top p {
          font-size: 0.76rem;
          color: #765B46;
          line-height: 1.4;
        }

        .fee-nominal-box {
          position: relative;
          z-index: 2;
          background: #F8F3E8;
          border: 1px solid rgba(196, 154, 82, 0.38);
          border-radius: 12px;
          padding: 10px 14px;
        }

        .fee-nominal-label {
          display: block;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #765B46;
          margin-bottom: 2px;
        }

        .fee-nominal-value {
          font-size: 1.12rem;
          font-weight: 800;
          color: #6D1412;
        }

        /* TOTAL BIAYA PENDAFTARAN BANNER (Maroon-Gold Gradient) */
        .total-banner-card {
          background: linear-gradient(135deg, #6D1412 0%, #482A15 65%, #331B0B 100%);
          border: 2px solid #C49A52;
          border-radius: 22px;
          padding: 28px 34px;
          color: #F5F1E3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          box-shadow: 0 22px 50px rgba(72, 42, 21, 0.28);
          margin-bottom: 26px;
        }

        .total-label {
          display: block;
          font-family: 'Cinzel', serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #E3BC74;
          margin-bottom: 4px;
        }

        .total-amount-text {
          font-size: clamp(1.9rem, 4vw, 2.75rem);
          font-weight: 900;
          color: #FFFFFF;
          letter-spacing: 0.02em;
        }

        .total-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .va-copy-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 12px;
          background: rgba(245, 241, 227, 0.12);
          border: 1px solid rgba(196, 154, 82, 0.6);
          color: #F5F1E3;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.22s;
        }

        .va-copy-pill:hover {
          background: rgba(196, 154, 82, 0.25);
        }

        .print-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 16px;
          border-radius: 12px;
          background: #C49A52;
          border: none;
          color: #2B180A;
          font-size: 0.8rem;
          font-weight: 800;
          cursor: pointer;
        }

        /* SIMULASI ANGSURAN INTERAKTIF */
        .installment-box {
          background: rgba(255, 253, 248, 0.94);
          border: 1.5px solid rgba(196, 154, 82, 0.45);
          border-radius: 20px;
          padding: 20px 26px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .installment-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .installment-pills {
          display: flex;
          gap: 8px;
        }

        .inst-pill {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(196, 154, 82, 0.5);
          background: #F5F1E3;
          font-size: 0.78rem;
          font-weight: 700;
          color: #482A15;
          cursor: pointer;
        }

        .inst-pill.active {
          background: #6D1412;
          color: #F5F1E3;
          border-color: #C49A52;
        }

        /* MAKLUMAT REKTOR CARD */
        .maklumat-card {
          background: #FFFDF8;
          border: 1.5px solid #C49A52;
          border-radius: 24px;
          padding: 36px;
          box-shadow: 0 20px 48px rgba(72, 42, 21, 0.1);
          margin-bottom: 34px;
        }

        .maklumat-head {
          border-left: 4px solid #6D1412;
          padding-left: 16px;
          margin-bottom: 22px;
        }

        .maklumat-head h2 {
          font-family: 'Cinzel', serif;
          font-size: 1.55rem;
          font-weight: 900;
          color: #482A15;
        }

        .maklumat-head span {
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          color: #6D1412;
        }

        .maklumat-body p {
          font-size: 0.96rem;
          color: #482A15;
          line-height: 1.75;
          margin-bottom: 14px;
        }

        .maklumat-quote {
          background: #F7F1E3;
          border: 1px solid rgba(196, 154, 82, 0.5);
          border-radius: 14px;
          padding: 16px 20px;
          font-weight: 700;
          color: #482A15;
          margin: 20px 0 26px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .maklumat-sign {
          padding-top: 16px;
          border-top: 1px dashed rgba(196, 154, 82, 0.5);
        }

        /* INFORMASI PENTING (4 Kartu) */
        .important-info-shell {
          background: rgba(255, 253, 248, 0.95);
          border: 1.5px solid rgba(196, 154, 82, 0.48);
          border-radius: 24px;
          padding: 28px 32px;
        }

        .important-info-title {
          font-family: 'Cinzel', serif;
          font-size: 1.15rem;
          font-weight: 900;
          color: #482A15;
          border-left: 4px solid #6D1412;
          padding-left: 12px;
          margin-bottom: 20px;
        }

        .important-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .important-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px 18px;
          border-radius: 16px;
          background: #F8F3E8;
          border: 1px solid rgba(196, 154, 82, 0.38);
        }

        .important-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #6D1412;
          color: #E3BC74;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .important-item h4 {
          font-size: 0.92rem;
          font-weight: 800;
          color: #482A15;
          margin-bottom: 4px;
        }

        .important-item p {
          font-size: 0.82rem;
          color: #664C39;
          line-height: 1.5;
        }

        @media (max-width: 960px) {
          .fee-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .important-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .fee-cards-grid {
            grid-template-columns: 1fr;
          }
          .prodi-select-wrap {
            min-width: 100%;
          }
        }
      `}</style>

      <ParticleCanvas mode={particleMode} />
      <Navbar particleMode={particleMode} onChangeMode={setParticleMode} />

      <main className="pay-main">
        {/* Header */}
        <header className="pay-header pay-reveal">
          <div className="pay-eyebrow">
            <Sparkles size={13} />
            <span>TRANSPARANSI PEMBIAYAAN WUSTQO &apos;27</span>
          </div>
          <h1 className="pay-title">Biaya Pendidikan &amp; Daftar Ulang</h1>
          <p className="pay-subtitle">
            Informasi biaya yang ringkas, transparan, dan mudah dipahami untuk membantu
            Anda menyiapkan pembiayaan studi di Universitas Darussalam Gontor.
          </p>
        </header>

        {/* Tab Switcher: Maklumat | Mahasiswa | Mahasiswi */}
        <div className="pay-tabs-bar pay-reveal" role="tablist">
          <button
            type="button"
            className={`pay-tab-btn ${activeTab === 'maklumat' ? 'active' : ''}`}
            onClick={() => setActiveTab('maklumat')}
          >
            <ScrollText size={16} />
            <span>MAKLUMAT</span>
          </button>

          <button
            type="button"
            className={`pay-tab-btn ${activeTab === 'mahasiswa' ? 'active' : ''}`}
            onClick={() => setActiveTab('mahasiswa')}
          >
            <UserCheck size={16} />
            <span>MAHASISWA</span>
          </button>

          <button
            type="button"
            className={`pay-tab-btn ${activeTab === 'mahasiswi' ? 'active' : ''}`}
            onClick={() => setActiveTab('mahasiswi')}
          >
            <UserRoundCheck size={16} />
            <span>MAHASISWI</span>
          </button>
        </div>

        {/* Dropdown Pilih Program Studi */}
        {activeTab !== 'maklumat' && (
          <div className="prodi-selector-row pay-reveal">
            <span className="prodi-selector-label">
              <GraduationCap size={16} color="#6D1412" />
              <span>PILIH PROGRAM STUDI</span>
            </span>

            <div className="prodi-select-wrap">
              <select
                className="prodi-select"
                value={selectedProdiId}
                onChange={(e) => setSelectedProdiId(e.target.value)}
                aria-label="Pilih Program Studi"
              >
                {PROGRAM_OPTIONS.map((prodi) => (
                  <option key={prodi.id} value={prodi.id}>
                    {prodi.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} className="prodi-select-icon" />
            </div>
          </div>
        )}

        {/* TAB 1: MAKLUMAT REKTOR */}
        {activeTab === 'maklumat' ? (
          <section className="maklumat-card pay-reveal">
            <div className="maklumat-head">
              <h2>MAKLUMAT REKTOR</h2>
              <span>✦ TRANSPARANSI PENUH PEMBIAYAAN</span>
            </div>

            <div className="maklumat-body">
              <p>
                <strong>Assalamu&apos;alaikum Warahmatullahi Wabarakatuh,</strong>
              </p>
              <p>
                Dengan ini kami informasikan bahwa struktur biaya pendidikan di
                Universitas Darussalam Gontor dirancang dengan cermat sebagai kampus
                wakaf berbasis pesantren untuk memberikan kualitas pendidikan dan
                pembinaan karakter terbaik kepada seluruh mahasiswa.
              </p>
              <p>
                Kami berkomitmen untuk transparansi penuh dalam penggunaan dana
                pendidikan. Universitas juga menyediakan berbagai program beasiswa
                kader, tahfidz, prestasi, serta skema bantuan finansial bagi
                mahasiswa yang membutuhkan.
              </p>

              <div className="maklumat-quote">
                <Sparkles size={18} color="#6D1412" />
                <span>
                  Investasi dalam pendidikan ilmu dan akhlak adalah investasi terbaik
                  untuk masa depan peradaban.
                </span>
              </div>

              <div className="maklumat-sign">
                <strong>Rektor</strong>
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#765B46' }}>
                  Universitas Darussalam Gontor
                </p>
              </div>
            </div>
          </section>
        ) : (
          /* TAB 2 & 3: RINCIAN BIAYA MAHASISWA / MAHASISWI */
          <>
            <div className="prodi-heading-block">
              <h2>{selectedProdi.name}</h2>
              <p>
                Fakultas {selectedProdi.faculty} • Rincian Biaya Daftar Ulang{' '}
                {activeTab === 'mahasiswa' ? 'Mahasiswa (Putra)' : 'Mahasiswi (Putri)'}
              </p>
            </div>

            <div className="fee-cards-grid">
              {feeItems.map((item) => (
                <article key={item.no} className="fee-item-card">
                  <div className="fee-card-top">
                    <span className="fee-num-badge">{item.no}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                    </div>
                  </div>

                  <div className="fee-nominal-box">
                    <span className="fee-nominal-label">NOMINAL</span>
                    <span className="fee-nominal-value">
                      {formatRupiah(item.amount)}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Banner Total Biaya Pendaftaran */}
            <div className="total-banner-card">
              <div>
                <span className="total-label">
                  TOTAL BIAYA PENDAFTARAN ({feeItems.length} KOMPONEN)
                </span>
                <span ref={totalDisplayRef} className="total-amount-text">
                  {formatRupiah(totalCost)}
                </span>
              </div>

              <div className="total-actions">
                <button
                  type="button"
                  className="va-copy-pill"
                  onClick={handleCopyVa}
                  title="Salin Nomor Virtual Account Pembayaran"
                >
                  <Wallet size={15} />
                  <span>VA BSI: 8801-2027-0019-2600</span>
                  {copiedVa ? <Check size={14} /> : <Copy size={14} />}
                </button>

                <button
                  type="button"
                  className="print-btn"
                  onClick={() => window.print()}
                >
                  <Printer size={15} />
                  <span>Cetak Rincian</span>
                </button>
              </div>
            </div>

            {/* Simulasi Skema Cicilan Tanpa Bunga */}
            <div className="installment-box">
              <div className="installment-left">
                <Calculator size={20} color="#6D1412" />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem', color: '#482A15' }}>
                    Simulasi Skema Pembayaran (0% Bunga)
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: '#664C39' }}>
                    {installmentPlan === 1
                      ? `Pembayaran Lunas 1× Tahap: ${formatRupiah(totalCost)}`
                      : `Estimasi ${installmentPlan}× Angsuran: ${formatRupiah(
                          Math.ceil(totalCost / installmentPlan)
                        )} / tahap`}
                  </span>
                </div>
              </div>

              <div className="installment-pills">
                {([1, 2, 3] as const).map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    className={`inst-pill ${installmentPlan === plan ? 'active' : ''}`}
                    onClick={() => setInstallmentPlan(plan)}
                  >
                    {plan === 1 ? 'Lunas (1×)' : `Cicilan ${plan}×`}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Section Informasi Penting */}
        <section className="important-info-shell pay-reveal">
          <h3 className="important-info-title">INFORMASI PENTING</h3>
          <div className="important-grid">
            {IMPORTANT_INFOS.map((info) => (
              <div key={info.title} className="important-item">
                <div className="important-icon">{info.icon}</div>
                <div>
                  <h4>{info.title}</h4>
                  <p>{info.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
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

export default PembayaranPage;