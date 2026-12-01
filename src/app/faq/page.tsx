// src/app/faq/page.tsx
import InfoPageWrapper from '@/components/InfoPageWrapper';

export default function FaqPage() {
  const faqs = [
    {
      q: 'Apa itu Les Kelas Tambahan?',
      a: 'Les Kelas Tambahan (Kelas Tambahan Integral) adalah layanan bimbingan belajar non-formal untuk mendampingi siswa dalam memahami materi pelajaran dan tugas harian melalui pilihan Paket 1 Kelas, Paket 2 Kelas, maupun Paket 3 Kelas.',
    },
    {
      q: 'Bagaimana cara melakukan pembayaran biaya les bulanan?',
      a: 'Wali murid akan menerima ID Tagihan dan tautan pembayaran melalui WhatsApp, atau dapat memasukkan ID Tagihan langsung di halaman utama website, lalu membayar menggunakan QRIS yang mendukung seluruh aplikasi m-banking dan e-wallet.',
    },
    {
      q: 'Apakah konfirmasi pembayaran diproses secara otomatis?',
      a: 'Ya. Setelah pembayaran QRIS berhasil dilakukan, status tagihan di sistem otomatis berubah menjadi Lunas dan bukti pembayaran dikirimkan ke nomor WhatsApp wali murid yang terdaftar.',
    },
    {
      q: 'Bagaimana jika siswa berhalangan hadir pada jadwal sesi?',
      a: 'Wali murid atau siswa dapat menginformasikan ketidakhadiran maksimal 1x24 jam sebelum jadwal sesi dimulai untuk penjadwalan ulang (reschedule) sesuai kesepakatan dengan pengajar.',
    },
  ];

  return (
    <InfoPageWrapper
      judul="Pertanyaan yang Sering Diajukan (FAQ)"
      subjudul="Informasi seputar layanan bimbingan belajar dan pembayaran tagihan QRIS"
    >
      <div className="space-y-4">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-blue-500/15 bg-blue-500/[0.05] p-5"
          >
            <h2 className="font-bold text-base mb-1.5">{item.q}</h2>
            <p className="opacity-80 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </InfoPageWrapper>
  );
}