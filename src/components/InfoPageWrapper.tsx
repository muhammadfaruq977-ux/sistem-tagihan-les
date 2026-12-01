// src/components/InfoPageWrapper.tsx
'use client';

import Link from 'next/link';
import { useState } from 'react';

interface InfoPageWrapperProps {
  judul: string;
  subjudul: string;
  children: React.ReactNode;
}

export default function InfoPageWrapper({
  judul,
  subjudul,
  children,
}: InfoPageWrapperProps) {
  const [gelap, setGelap] = useState(false);

  const t = gelap
    ? {
        bg: 'bg-gradient-to-b from-[#141b2d] via-[#182238] to-[#111827]',
        judul: 'text-white',
        sub: 'text-slate-400',
        teks: 'text-slate-100',
        panel:
          'bg-white/[0.06] border border-white/10 shadow-[8px_8px_20px_rgba(0,0,0,0.45),-6px_-6px_16px_rgba(255,255,255,0.04)]',
        bulatBesar: 'bg-blue-500/10 border-blue-400/20',
        bulatKecil: 'bg-blue-500/20 border-blue-400/20',
      }
    : {
        bg: 'bg-gradient-to-b from-[#f0f5fc] via-[#e6eefa] to-[#dde7f6]',
        judul: 'text-[#0b1230]',
        sub: 'text-slate-500',
        teks: 'text-[#0b1230]',
        panel:
          'bg-white/50 border border-white/80 shadow-[10px_10px_24px_rgba(163,184,214,0.45),-8px_-8px_20px_rgba(255,255,255,0.9)]',
        bulatBesar:
          'bg-gradient-to-br from-blue-200/60 to-blue-100/40 border-white/80',
        bulatKecil:
          'bg-gradient-to-br from-blue-300/50 to-blue-100/50 border-white/80',
      };

  return (
    <div
      className={`relative min-h-screen overflow-hidden font-sans transition-colors duration-500 ${t.bg} ${t.teks}`}
    >
      {/* Ornamen lingkaran latar belakang sama seperti halaman utama */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border-[14px] ${t.bulatBesar}`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-16 top-[22%] h-36 w-36 rounded-full border ${t.bulatKecil}`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute -bottom-32 -right-28 h-80 w-80 rounded-full border-[10px] ${t.bulatBesar}`}
      />

      {/* Tombol Ubah Tema */}
      <button
        type="button"
        onClick={() => setGelap((v) => !v)}
        aria-label="Ubah tema"
        className={`fixed right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-md transition-transform active:scale-95 ${t.panel} ${
          gelap ? 'text-amber-300' : 'text-[#0b1230]'
        }`}
      >
        {gelap ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
          </svg>
        )}
      </button>

      <main className="relative z-[1] mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-12">
        {/* Tombol Kembali ke Beranda */}
        <div className="mb-6">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold backdrop-blur-md transition-transform active:scale-95 ${t.panel} ${
              gelap ? 'text-blue-300' : 'text-blue-600'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-4 w-4"
            >
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Kembali ke Beranda
          </Link>
        </div>

        {/* Kartu Konten Utama */}
        <section
          className={`w-full rounded-[2rem] p-6 sm:p-10 backdrop-blur-xl ${t.panel}`}
        >
          <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-500">
            Kelas Tambahan Integral
          </span>
          <h1
            className={`mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight ${t.judul}`}
          >
            {judul}
          </h1>
          <p className={`mt-1.5 text-sm ${t.sub}`}>{subjudul}</p>

          <div className="mt-7 border-t border-blue-500/15 pt-6 text-sm leading-relaxed">
            {children}
          </div>

          {/* Navigasi Antar Halaman Legal */}
          <div className="mt-8 border-t border-blue-500/15 pt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold">
            <Link href="/faq" className="text-blue-500 hover:underline">
              FAQ
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-blue-500 hover:underline"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/refund-policy"
              className="text-blue-500 hover:underline"
            >
              Refund Policy
            </Link>
            <Link href="/kontak" className="text-blue-500 hover:underline">
              Kontak
            </Link>
          </div>
        </section>

        <p
          className={`mt-10 text-center text-[11px] tracking-[0.3em] ${t.sub}`}
        >
          BAYAR &nbsp;•&nbsp; CEK &nbsp;•&nbsp; BELAJAR
        </p>
      </main>
    </div>
  );
}