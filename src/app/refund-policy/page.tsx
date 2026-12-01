// src/app/refund-policy/page.tsx
import InfoPageWrapper from '@/components/InfoPageWrapper';

export default function RefundPolicyPage() {
  return (
    <InfoPageWrapper
      judul="Kebijakan Pengembalian Dana (Refund Policy)"
      subjudul="Ketentuan pengembalian dana transaksi pembayaran bimbingan belajar"
    >
      <div className="space-y-4">
        <p className="opacity-80">
          Kebijakan pengembalian dana ini berlaku untuk seluruh transaksi
          pembayaran paket bimbingan belajar pada layanan{' '}
          <strong>Les Kelas Tambahan</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-3 opacity-85">
          <li>
            <strong>Kelebihan atau Kesalahan Pembayaran:</strong> Apabila
            terjadi pembayaran ganda pada nomor ID Tagihan yang sama, dana
            kelebihan akan dikembalikan 100% ke rekening wali murid setelah
            bukti transaksi diverifikasi.
          </li>
          <li>
            <strong>Pembatalan Sebelum Program Berjalan:</strong> Pengajuan
            pembatalan sebelum sesi pertemuan pertama pada periode tagihan
            dimulai berhak mendapatkan pengembalian dana penuh dikurangi biaya
            administrasi transaksi pembayaran.
          </li>
          <li>
            <strong>Program Sedang Berjalan:</strong> Biaya bimbingan belajar
            yang sudah berjalan tidak dapat diuangkan kembali, namun sisa
            kuota pertemuan yang tertunda karena kendala dari pihak pengajar
            akan diganti pada jadwal pengganti.
          </li>
          <li>
            <strong>Proses Pengajuan:</strong> Permohonan pengembalian dana
            dapat diajukan melalui halaman Kontak dengan melampirkan ID
            Tagihan dan bukti pembayaran. Dana diproses maksimal 3–5 hari
            kerja.
          </li>
        </ul>
      </div>
    </InfoPageWrapper>
  );
}