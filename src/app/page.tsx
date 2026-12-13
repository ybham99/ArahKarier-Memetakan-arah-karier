import { LandingNavbar } from "@/components/LandingNavbar";
import { IsometricCareerScrollytelling } from "@/components/IsometricCareerScrollytelling";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { LandingShowcase } from "@/components/LandingShowcase";
import { TransitionLink } from "@/components/PageTransition";
import { KartuProfilKreator } from "@/components/ProfilSosial";

const FITUR_UTAMA = [
  {
    nomor: "01",
    judul: "Ekstraksi PDF di Browser",
    deskripsi:
      "File PDF dibaca langsung di perangkatmu memakai unpdf. Ukuran maksimal 5 MB dan 5 halaman tanpa unggah ke server.",
  },
  {
    nomor: "02",
    judul: "Penyamaran Data Otomatis",
    deskripsi:
      "Email, nomor telepon, NIK, dan tautan URL otomatis disamarkan sebelum masuk layar tinjau agar privasimu lebih terjaga.",
  },
  {
    nomor: "03",
    judul: "Validasi Kutipan Bukti",
    deskripsi:
      "Server mencocokkan ulang setiap kutipan dari AI terhadap teks CV asli dan membuang rekomendasi yang tidak punya bukti valid.",
  },
  {
    nomor: "04",
    judul: "Skill Lintas Bidang",
    deskripsi:
      "Mengenali keterampilan yang bisa dipindahkan dari pengalaman ritel, admin, organisasi, maupun proyek kuliah ke posisi baru.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-kertas text-tinta">
      <LandingNavbar />

      <IsometricCareerScrollytelling />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section
          id="fitur"
          aria-label="Fitur utama ArahKarier"
          className="scroll-mt-24 py-14 sm:py-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <RevealOnScroll className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-kobalt">
                KEUNGGULAN TEKNIS
              </p>
              <h2 className="font-judul text-3xl font-bold leading-tight text-tinta sm:text-4xl">
                Dirancang untuk{" "}
                <span className="block text-kobalt">Kejelasan &amp; Privasi.</span>
              </h2>
              <p className="text-sm leading-relaxed text-tinta/75">
                Setiap tahapan dipisahkan secara jelas antara pemrosesan lokal
                di browser dan validasi ketat di server agar hasil tetap akurat.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <TransitionLink
                  href="/tentang"
                  className="inline-flex items-center gap-2 rounded-full bg-kobalt px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 dark:text-[#10162a]"
                >
                  <span>Tentang Kami</span>
                  <span aria-hidden="true">→</span>
                </TransitionLink>
                <TransitionLink
                  href="/privasi"
                  className="inline-flex items-center gap-2 rounded-full border border-tinta/20 bg-lembar px-5 py-2.5 text-xs font-semibold text-tinta transition-all duration-300 hover:-translate-y-0.5 hover:border-kobalt hover:text-kobalt"
                >
                  <span>Kebijakan Privasi</span>
                </TransitionLink>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {FITUR_UTAMA.map((fitur, idx) => (
                <RevealOnScroll key={fitur.nomor} delayMs={idx * 80}>
                  <article className="group flex h-full flex-col justify-between rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-kobalt/45">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-judul text-xs font-bold tracking-wider text-kobalt">
                          {fitur.nomor}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-tinta/12 bg-kertas text-xs font-bold text-tinta transition duration-300 group-hover:rotate-45 group-hover:border-kobalt group-hover:bg-kobalt group-hover:text-white dark:group-hover:text-[#10162a]"
                        >
                          ↗
                        </span>
                      </div>

                      <h3 className="mt-5 font-judul text-lg font-bold text-tinta">
                        {fitur.judul}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-tinta/75 sm:text-sm">
                        {fitur.deskripsi}
                      </p>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        <LandingShowcase />

        <RevealOnScroll className="py-10 sm:py-16">
          <section
            aria-label="Ajakan mulai analisis CV"
            className="relative overflow-hidden rounded-3xl bg-[#10162a] p-8 text-[#e8ecf8] shadow-lg sm:p-12"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-stabilo">
                  SIAP MENENTUKAN LANGKAH BERIKUTNYA?
                </p>
                <h2 className="font-judul text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Temukan Posisi yang Layak Dilamar Hari Ini.
                </h2>
                <p className="max-w-[72ch] text-sm leading-relaxed text-[#e8ecf8]/80">
                  Cek kecocokan pengalamanmu dengan bukti kalimat nyata di CV,
                  atau jelajahi contoh kasus terlebih dahulu tanpa perlu
                  mengunggah dokumen apa pun.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <TransitionLink
                    href="/analisis"
                    className="rounded-full bg-stabilo px-6 py-3 text-xs font-bold text-[#17213a] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:text-sm"
                  >
                    Pakai CV Saya Sekarang →
                  </TransitionLink>
                  <TransitionLink
                    href="/analisis?contoh=fresh-graduate"
                    className="rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 sm:text-sm"
                  >
                    Lihat Contoh Fresh Graduate
                  </TransitionLink>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-[#182039] p-5">
                  <div className="flex items-center justify-between text-xs text-[#e8ecf8]/70">
                    <span>Ringkasan Sesi</span>
                    <span className="rounded-full bg-[#5fd3a8]/20 px-2.5 py-0.5 font-semibold text-[#5fd3a8]">
                      Siap Digunakan
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between rounded-xl bg-[#10162a]/70 px-3.5 py-2.5">
                      <span className="text-[#e8ecf8]/75">Ekstraksi PDF</span>
                      <span className="font-semibold text-white">
                        100% di Browser
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#10162a]/70 px-3.5 py-2.5">
                      <span className="text-[#e8ecf8]/75">Ekspor Hasil</span>
                      <span className="font-semibold text-white">
                        File Markdown (.md)
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#10162a]/70 px-3.5 py-2.5">
                      <span className="text-[#e8ecf8]/75">Biaya Akses</span>
                      <span className="font-semibold text-stabilo">
                        Gratis (Portofolio)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      </main>

      <footer className="mt-12 border-t border-tinta/10 bg-lembar">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-10 rounded-3xl border border-tinta/10 bg-kertas/60 p-5 sm:p-6">
            <KartuProfilKreator />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <span className="font-judul text-xl font-bold text-tinta">
                ArahKarier
              </span>
              <p className="max-w-sm text-xs leading-relaxed text-tinta/70">
                Alat bantu pemetaan rekomendasi posisi kerja berbasis kutipan
                bukti nyata dari isi CV. Dibangun dengan Next.js, React,
                TypeScript, dan Tailwind CSS.
              </p>
            </div>

            <div className="space-y-2 text-xs lg:col-span-2">
              <p className="font-bold uppercase tracking-wider text-tinta">
                Navigasi
              </p>
              <ul className="space-y-1.5 text-tinta/75">
                <li>
                  <TransitionLink
                    href="#alur-studio"
                    className="hover:text-tinta"
                  >
                    Alur Studio
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href="#fitur" className="hover:text-tinta">
                    Fitur Utama
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink
                    href="#perbandingan"
                    className="hover:text-tinta"
                  >
                    Perbandingan
                  </TransitionLink>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-xs lg:col-span-3">
              <p className="font-bold uppercase tracking-wider text-tinta">
                Contoh Analisis
              </p>
              <ul className="space-y-1.5 text-tinta/75">
                <li>
                  <TransitionLink
                    href="/analisis?contoh=fresh-graduate"
                    className="hover:text-tinta"
                  >
                    Rani — Fresh Graduate
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink
                    href="/analisis?contoh=lintas-bidang"
                    className="hover:text-tinta"
                  >
                    Dimas — Lintas Bidang
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href="/analisis" className="hover:text-tinta">
                    Upload CV PDF Sendiri
                  </TransitionLink>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-xs lg:col-span-2">
              <p className="font-bold uppercase tracking-wider text-tinta">
                Informasi
              </p>
              <ul className="space-y-1.5 text-tinta/75">
                <li>
                  <TransitionLink href="/tentang" className="hover:text-tinta">
                    Tentang Kami
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href="/privasi" className="hover:text-tinta">
                    Privasi &amp; Ketentuan
                  </TransitionLink>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-tinta/10 pt-6 text-xs text-tinta/65">
            <span>© 2026 ArahKarier — Proyek Portofolio Non-Komersial</span>
            <span>
              Rekomendasi dibuat oleh AI dan bisa keliru. Gunakan sebagai bahan
              pertimbangan.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}