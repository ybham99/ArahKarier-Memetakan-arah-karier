import type { Metadata } from "next";
import Link from "next/link";
import { KartuProfilKreator, TautanSosialNavbar } from "@/components/ProfilSosial";

export const metadata: Metadata = {
  title: "Tentang Kami — ArahKarier",
  description:
    "Mengenal misi, prinsip privasi, sistem pemetaan karier berbasis bukti, serta profil pengembang di balik ArahKarier.",
};

const PILAR_UTAMA = [
  {
    nomor: "01",
    judul: "Berbasis Kutipan Bukti Nyata",
    deskripsi:
      "Setiap rekomendasi posisi wajib merujuk pada kalimat atau frasa yang benar-benar tertulis di dalam CV sehingga hasilnya terukur dan bebas klaim mengada-ada.",
  },
  {
    nomor: "02",
    judul: "Privasi Terjaga Sejak Awal",
    deskripsi:
      "Ekstraksi teks PDF berjalan lokal di peramban dan informasi sensitif seperti email, nomor telepon, maupun tautan kontak disamarkan otomatis sebelum diproses AI.",
  },
  {
    nomor: "03",
    judul: "Terbuka untuk Lintas Bidang",
    deskripsi:
      "Membantu fresh graduate maupun pencari kerja berpengalaman mengenali keterampilan yang dapat dipindahkan (transferable skills) ke peluang profesi baru.",
  },
];

const TEKNOLOGI = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS",
  "Zod Validation",
  "unpdf Local Parser",
  "Google Gemini API",
];

export default function HalamanTentangKami() {
  return (
    <div className="min-h-screen bg-kertas text-tinta latar-kertas-grid">
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-tinta/12 bg-lembar/90 px-4 py-2.5 shadow-xs backdrop-blur-md sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-judul text-lg font-extrabold tracking-tight text-tinta"
          >
            <span>ArahKarier</span>
            <span className="h-2.5 w-2.5 rounded-full bg-stabilo ring-1 ring-tinta/15" />
          </Link>

          <nav
            aria-label="Navigasi Tentang Kami"
            className="hidden items-center gap-6 text-sm font-medium text-tinta/75 md:flex"
          >
            <Link href="/#alur" className="hover:text-kobalt">
              Alur Studio
            </Link>
            <Link href="/#fitur" className="hover:text-kobalt">
              Fitur Utama
            </Link>
            <Link href="/#contoh" className="hover:text-kobalt">
              CV Contoh
            </Link>
            <Link href="/tentang" className="font-semibold text-kobalt">
              Tentang Kami
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <TautanSosialNavbar />
            <Link
              href="/analisis"
              className="tombol-kilau inline-flex items-center gap-2 rounded-full bg-kobalt px-4 py-2 text-xs font-semibold text-white shadow-2xs hover:opacity-95 sm:text-sm dark:text-[#10162a]"
            >
              <span>Pakai CV Saya</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
        <section className="rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-xs sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-kobalt/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-kobalt">
            Tentang ArahKarier
          </div>

          <h1 className="mt-4 max-w-3xl font-judul text-3xl font-extrabold leading-tight tracking-tight text-tinta sm:text-4xl">
            Memetakan arah karier dari{" "}
            <span className="sorotan-stabilo">bukti pengalaman</span> yang sudah
            kamu miliki.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-tinta/80 sm:text-base">
            Banyak pencari kerja kesulitan menerjemahkan riwayat organisasi,
            magang, atau pekerjaan operasional menjadi posisi profesional yang
            relevan. ArahKarier hadir sebagai ruang kerja editorial yang
            membaca isi CV kamu secara objektif, menyorot kutipan bukti asli,
            serta memetakan keterampilan yang siap ditransfer ke bidang baru.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/analisis"
              className="tombol-kilau inline-flex items-center gap-2 rounded-full bg-kobalt px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95 dark:text-[#10162a]"
            >
              <span>Mulai Analisis CV</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-tinta/15 bg-kertas px-5 py-2.5 text-sm font-semibold text-tinta hover:border-kobalt hover:text-kobalt"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </section>

        <section
          aria-label="Prinsip kerja ArahKarier"
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {PILAR_UTAMA.map((item) => (
            <article
              key={item.nomor}
              className="flex flex-col justify-between rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-xs"
            >
              <div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-kobalt/10 font-judul text-xs font-extrabold text-kobalt">
                  {item.nomor}
                </span>
                <h2 className="mt-4 font-judul text-lg font-bold text-tinta">
                  {item.judul}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-tinta/75">
                  {item.deskripsi}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section
          aria-label="Profil pengembang ArahKarier"
          className="rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-xs sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-tinta/10 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-kobalt">
                Kreator & Pengembang
              </p>
              <p className="mt-0.5 text-xs text-tinta/65">
                Klik foto profil untuk terhubung langsung ke akun Instagram
              </p>
            </div>
          </div>

          <KartuProfilKreator />

          <div className="mt-6 border-t border-tinta/10 pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-tinta/60">
              Arsitektur & Teknologi
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {TEKNOLOGI.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-tinta/12 bg-kertas px-3 py-1 text-xs font-semibold text-tinta/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}