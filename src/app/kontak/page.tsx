// src/app/kontak/page.tsx
import InfoPageWrapper from '@/components/InfoPageWrapper';

export default function KontakPage() {
  return (
    <InfoPageWrapper
      judul="Kontak Kami"
      subjudul="Layanan administrasi, informasi paket belajar, dan bantuan tagihan"
    >
      <div className="space-y-4">
        <p className="opacity-80">
          Untuk informasi pendaftaran paket bimbingan belajar, penjadwalan
          sesi, maupun bantuan pembayaran tagihan, silakan hubungi pengelola{' '}
          <strong>Les Kelas Tambahan</strong>:
        </p>
        <div className="rounded-2xl border border-blue-500/15 bg-blue-500/[0.05] p-5 space-y-3.5">
          <div>
            <span className="text-xs font-bold uppercase opacity-60 block">
              Nama Usaha
            </span>
            <span className="font-semibold">
              Les Kelas Tambahan (Kelas Tambahan Integral)
            </span>
          </div>
          <div>
            <span className="text-xs font-bold uppercase opacity-60 block">
              Pengelola / Penanggung Jawab
            </span>
            <span className="font-semibold">Ahmad Tomi Ikbal</span>
          </div>
          <div>
            <span className="text-xs font-bold uppercase opacity-60 block">
              Alamat Usaha
            </span>
            <span className="font-semibold">
              Jl. Hidayatullah No. 6 Lingk. Dasan Sari Kel. Kebon Sari, Kec.
              Ampenan, Kota Mataram, NTB
            </span>
          </div>
          <div>
            <span className="text-xs font-bold uppercase opacity-60 block">
              Telepon / WhatsApp
            </span>
            <span className="font-semibold">0878-2449-5664</span>
          </div>
          <div>
            <span className="text-xs font-bold uppercase opacity-60 block">
              Email Support
            </span>
            <span className="font-semibold">leskelastambahan@gmail.com</span>
          </div>
          <div>
            <span className="text-xs font-bold uppercase opacity-60 block">
              Jam Operasional Layanan
            </span>
            <span className="font-semibold">
              Senin – Sabtu, Pukul 09.00 – 20.00 WITA
            </span>
          </div>
        </div>
      </div>
    </InfoPageWrapper>
  );
}