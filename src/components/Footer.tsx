import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-gray-700 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {/* Kolom 1: Identitas Usaha */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-gray-900">
            Kelas Tambahan Integral
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Layanan bimbingan belajar (les tambahan) non-formal untuk mendampingi
            siswa tingkat dasar hingga menengah dalam memahami materi pelajaran
            dan tugas harian.
          </p>
        </div>

        {/* Kolom 2: 4 Tautan Wajib Verifikasi iPaymu */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-gray-900">
            Informasi &amp; Kebijakan
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/faq"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
              >
                FAQ (Pertanyaan Umum)
              </Link>
            </li>
            <li>
              <Link
                href="/terms-and-conditions"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
              >
                Syarat &amp; Ketentuan
              </Link>
            </li>
            <li>
              <Link
                href="/refund-policy"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
              >
                Kebijakan Pengembalian Dana (Refund Policy)
              </Link>
            </li>
            <li>
              <Link
                href="/kontak"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
              >
                Hubungi Kami (Kontak)
              </Link>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Kontak & Alamat Usaha (Wajib Sama dengan Data iPaymu) */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-gray-900">
            Kontak &amp; Alamat Usaha
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <span className="font-medium text-gray-800">Alamat:</span>{' '}
              {/* ISI SAMA PERSIS DENGAN ALAMAT DI FORM IPAYMU */}
              Jl. ..., Kec. ..., Mataram / Lombok Barat, NTB
            </li>
            <li>
              <span className="font-medium text-gray-800">Telepon / WA:</span>{' '}
              {/* ISI SAMA PERSIS DENGAN NOMOR HP/WA DI FORM IPAYMU */}
              08xx-xxxx-xxxx
            </li>
            <li>
              <span className="font-medium text-gray-800">Email:</span>{' '}
              {/* ISI SAMA PERSIS DENGAN EMAIL DI FORM IPAYMU */}
              admin@kelastambahanintegral.web.id
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Kelas Tambahan Integral. Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}