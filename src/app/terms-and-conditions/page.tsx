// src/app/terms-and-conditions/page.tsx
import InfoPageWrapper from '@/components/InfoPageWrapper';

export default function TermsAndConditionsPage() {
  return (
    <InfoPageWrapper
      judul="Syarat & Ketentuan"
      subjudul="Ketentuan penggunaan layanan bimbingan belajar dan portal pembayaran"
    >
      <div className="space-y-4">
        <p className="opacity-80">
          Dengan mengakses situs <strong>kelastambahanintegral.web.id</strong>{' '}
          dan menggunakan layanan bimbingan belajar{' '}
          <strong>Les Kelas Tambahan</strong>, wali murid dan siswa menyetujui
          ketentuan berikut:
        </p>
        <ol className="list-decimal pl-5 space-y-3 opacity-85">
          <li>
            <strong>Ruang Lingkup Layanan:</strong> Les Kelas Tambahan
            menyelenggarakan jasa pendampingan belajar non-formal sesuai paket
            kelas (Paket 1 Kelas, Paket 2 Kelas, atau Paket 3 Kelas) dan jadwal
            yang disepakati.
          </li>
          <li>
            <strong>Pendaftaran &amp; Data Siswa:</strong> Wali murid wajib
            memberikan data nama siswa dan nomor WhatsApp aktif yang benar untuk
            keperluan pengiriman informasi jadwal serta tagihan bulanan.
          </li>
          <li>
            <strong>Biaya &amp; Pembayaran:</strong> Tarif bimbingan belajar
            ditetapkan sesuai paket pilihan (mulai dari Rp 50.000 hingga Rp
            250.000 per bulan) dan dibayarkan secara non-tunai melalui kanal
            resmi QRIS pada halaman tagihan.
          </li>
          <li>
            <strong>Perubahan Jadwal:</strong> Perubahan jadwal sesi belajar
            wajib dikonfirmasi minimal satu hari sebelumnya agar dapat
            dialihkan ke hari pengganti.
          </li>
        </ol>
      </div>
    </InfoPageWrapper>
  );
}