import type { Metadata } from "next";
import { TransitionLink } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Privasi & Ketentuan — ArahKarier",
  description:
    "Penjelasan cara kerja pemrosesan CV di browser, penyamaran data, dan ketentuan penggunaan Google Gemini paket gratis.",
};

export default function PrivasiPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-between px-4 py-6 sm:px-6">
      <header className="flex items-center justify-between border-b border-tinta/10 pb-4">
        <TransitionLink
          href="/"
          className="font-judul text-xl font-bold tracking-tight text-tinta"
        >
          ArahKarier
        </TransitionLink>
        <TransitionLink
          href="/analisis"
          className="text-sm font-semibold text-kobalt underline-offset-4 hover:underline"
        >
          Mulai Analisis
        </TransitionLink>
      </header>

      <main className="my-8 space-y-6 rounded-2xl border border-tinta/12 bg-lembar p-6 shadow-sm sm:p-8">
        <div>
          <h1 className="font-judul text-2xl font-bold text-tinta sm:text-3xl">
            Privasi &amp; Ketentuan Penggunaan
          </h1>
          <p className="mt-1.5 text-sm text-tinta/75">
            ArahKarier adalah proyek portofolio non-komersial yang dirancang
            dengan prinsip minim pengumpulan data.
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="font-judul text-lg font-bold text-tinta">
            1. Pemrosesan PDF di Browser &amp; Tanpa Penyimpanan
          </h2>
          <p className="max-w-[72ch] text-sm leading-relaxed text-tinta/85">
            File PDF yang kamu pilih dibaca langsung di dalam browser
            menggunakan pustaka lokal. File PDF tidak pernah diunggah ke
            server, dan aplikasi ini tidak memiliki database untuk menyimpan
            riwayat CV maupun hasil analisis kamu.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-judul text-lg font-bold text-tinta">
            2. Penyamaran Data Sebelum Dikirim
          </h2>
          <p className="max-w-[72ch] text-sm leading-relaxed text-tinta/85">
            Sebelum memasuki layar tinjau, sistem otomatis mengganti pola
            email, nomor telepon, NIK, dan tautan URL menjadi penanda anonim.
            Karena nama lengkap dan alamat rumah sulit dideteksi secara
            otomatis, kamu wajib menghapusnya sendiri di kotak editor sebelum
            menekan tombol analisis.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-judul text-lg font-bold text-tinta">
            3. Ketentuan Layanan Google Gemini Paket Gratis
          </h2>
          <ul className="max-w-[72ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-tinta/85">
            <li>
              Teks yang sudah kamu setujui dikirim ke Google Gemini API paket
              gratis untuk diproses.
            </li>
            <li>
              Sesuai ketentuan paket gratis Google, konten yang dikirim dapat
              digunakan untuk meningkatkan produk Google dan dapat ditinjau oleh
              peninjau manusia. Jangan kirimkan data pribadi, rahasia, atau
              sensitif.
            </li>
            <li>
              Layanan ini hanya ditujukan bagi pengguna berusia 18 tahun ke
              atas.
            </li>
            <li>
              Demo paket gratis tidak tersedia untuk pengguna yang mengakses
              dari wilayah Eropa (EEA), Swiss, dan Inggris.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-judul text-lg font-bold text-tinta">
            4. Batasan Rekomendasi AI
          </h2>
          <p className="max-w-[72ch] text-sm leading-relaxed text-tinta/85">
            Rekomendasi dibuat oleh AI dan bisa keliru. Gunakan seluruh hasil
            analisis sebagai bahan pertimbangan awal dalam menyusun strategi
            lamaran kerja.
          </p>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-tinta/10 pt-4 text-xs text-tinta/65">
        <span>ArahKarier</span>
        <TransitionLink href="/" className="underline-offset-4 hover:underline">
          Kembali ke Beranda
        </TransitionLink>
      </footer>
    </div>
  );
}