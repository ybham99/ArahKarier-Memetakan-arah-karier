"use client";

import { useState } from "react";
import { CV_CONTOH } from "@/data/samples/cv-contoh";
import { TransitionLink } from "./PageTransition";
import { RevealOnScroll } from "./RevealOnScroll";

type FilterPersona = "semua" | "fresh_graduate" | "berpengalaman";

export function LandingShowcase() {
  const [filterPersona, setFilterPersona] = useState<FilterPersona>("semua");

  const daftarSampel = Object.values(CV_CONTOH).filter((item) =>
    filterPersona === "semua" ? true : item.status === filterPersona
  );

  return (
    <>
      <section
        id="contoh-cv"
        aria-label="Eksplorasi CV contoh"
        className="scroll-mt-24 py-14 sm:py-20"
      >
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-kobalt">
                COBA TANPA UPLOAD FILE
              </p>
              <h2 className="mt-1 font-judul text-3xl font-bold text-tinta sm:text-4xl">
                Lihat Contoh Hasil{" "}
                <span className="text-kobalt">Dari Berbagai Latar.</span>
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter persona CV contoh"
              className="flex flex-wrap gap-2"
            >
              {[
                { id: "semua" as const, label: "Semua Persona" },
                { id: "fresh_graduate" as const, label: "Fresh Graduate" },
                { id: "berpengalaman" as const, label: "Lintas Bidang" },
              ].map((tab) => {
                const aktif = filterPersona === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={aktif}
                    onClick={() => setFilterPersona(tab.id)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                      aktif
                        ? "border-kobalt bg-kobalt text-white dark:text-[#10162a]"
                        : "border-tinta/15 bg-lembar text-tinta hover:border-tinta/35"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {daftarSampel.map((sampel, index) => (
            <RevealOnScroll key={sampel.id} delayMs={index * 100}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-kobalt/50 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-stabilo px-3 py-0.5 text-xs font-bold text-[#17213a]">
                      {sampel.status === "fresh_graduate"
                        ? "Fresh Graduate"
                        : "3 Tahun Pengalaman"}
                    </span>
                    <span className="text-xs font-medium text-tinta/65">
                      {sampel.hasil.posisi.length} rekomendasi posisi
                    </span>
                  </div>

                  <h3 className="mt-4 font-judul text-xl font-bold text-tinta">
                    {sampel.namaPersona}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-tinta/75">
                    {sampel.ringkasanSingkat}
                  </p>

                  <div className="mt-4 rounded-2xl border border-tinta/10 bg-kertas p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-tinta/60">
                      Contoh Kutipan Bukti di CV
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-tinta">
                      &ldquo;
                      <mark className="sorotan-stabilo font-medium">
                        {sampel.hasil.posisi[0].bukti[0]}
                      </mark>
                      &rdquo;
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sampel.hasil.posisi.slice(0, 3).map((pos) => (
                      <span
                        key={pos.nama}
                        className="rounded-lg border border-tinta/12 bg-kertas px-2.5 py-1 text-xs font-medium text-tinta/85"
                      >
                        {pos.nama}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-tinta/10 pt-4">
                  <span className="text-xs text-tinta/65">
                    Langsung buka tanpa kuota AI
                  </span>
                  <TransitionLink
                    href={`/analisis?contoh=${sampel.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-kobalt px-4 py-2 text-xs font-semibold text-white transition-all duration-300 group-hover:translate-x-0.5 dark:text-[#10162a]"
                  >
                    <span>Buka Hasil Analisis</span>
                    <span aria-hidden="true">→</span>
                  </TransitionLink>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section
        id="perbandingan"
        aria-label="Perbandingan pendekatan ArahKarier"
        className="scroll-mt-24 py-14 sm:py-20"
      >
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-kobalt">
              PENDEKATAN TRANSPARAN
            </p>
            <h2 className="mt-1 font-judul text-3xl font-bold text-tinta sm:text-4xl">
              Fokus pada Bukti Nyata,{" "}
              <span className="text-kobalt">Bukan Skor Angka Semu.</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-tinta/75 sm:text-base">
              Banyak alat ulasan CV memberi skor persentase acak tanpa dasar.
              ArahKarier dirancang untuk menunjukkan kalimat bukti langsung dari
              pengalamanmu.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <RevealOnScroll delayMs={0}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-tinta/12 bg-lembar p-6">
              <div>
                <p className="text-sm font-bold text-tinta">Ulasan CV Umum</p>
                <p className="mt-1 text-xs text-tinta/65">
                  Cocok jika kamu sudah tahu satu posisi target tertentu.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-tinta/80">
                  <li>• Menjawab kecocokan untuk 1 jabatan spesifik</li>
                  <li>• Memberi skor persentase tanpa acuan baku</li>
                  <li>• Sering menyarankan kata kunci di luar pengalaman</li>
                </ul>
              </div>
              <p className="mt-6 border-t border-tinta/10 pt-3 text-xs text-tinta/60">
                Kurang membantu saat pengalaman kerja masih campur.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="relative flex h-full flex-col justify-between rounded-3xl border-2 border-kobalt bg-lembar p-6 shadow-md">
              <span className="absolute -top-3 right-6 rounded-full bg-kobalt px-3 py-0.5 text-[11px] font-bold text-white dark:text-[#10162a]">
                ArahKarier v1
              </span>
              <div>
                <p className="text-sm font-bold text-tinta">
                  Pemetaan Arah &amp; Bukti CV
                </p>
                <p className="mt-1 font-judul text-2xl font-bold text-kobalt">
                  Rp 0{" "}
                  <span className="font-isi text-xs font-normal text-tinta/65">
                    / non-komersial
                  </span>
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-tinta">
                  <li>✓ Merekomendasikan 3–5 posisi paling realistis</li>
                  <li>✓ Menyorot 1–3 kutipan persis dari isi CV kamu</li>
                  <li>✓ Memetakan skill yang bisa dipindahkan lintas bidang</li>
                  <li>✓ Ekstraksi PDF lokal tanpa login dan tanpa database</li>
                </ul>
              </div>
              <div className="mt-6 pt-3">
                <TransitionLink
                  href="/analisis"
                  className="block w-full rounded-xl bg-kobalt py-2.5 text-center text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:text-[#10162a]"
                >
                  Mulai Analisis Gratis
                </TransitionLink>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={200}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-tinta/12 bg-lembar p-6">
              <div>
                <p className="text-sm font-bold text-tinta">
                  Pengembangan Versi 2
                </p>
                <p className="mt-1 text-xs text-tinta/65">
                  Rencana fitur lanjutan setelah fondasi v1 teruji.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-tinta/80">
                  <li>• Cek kesesuaian CV per deskripsi lowongan</li>
                  <li>• Daftar kata kunci lowongan yang belum tercantum</li>
                  <li>• Saran penyesuaian poin pengalaman tanpa janji palsu</li>
                </ul>
              </div>
              <p className="mt-6 border-t border-tinta/10 pt-3 text-xs text-tinta/60">
                Dalam tahap perencanaan berikutnya.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}