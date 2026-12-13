"use client";

import { useState } from "react";
import type { HasilAnalisis, KategoriPosisi } from "@/lib/schema";

type PosisiItem = HasilAnalisis["posisi"][number];

interface PositionListProps {
  posisiList: PosisiItem[];
  indeksAktif: number;
  onPilihPosisi: (indeks: number) => void;
}

type FilterKategori = "semua" | KategoriPosisi;

const LABEL_KATEGORI: Record<
  KategoriPosisi,
  { teks: string; warnaBadge: string; titik: string }
> = {
  siap_dilamar: {
    teks: "Siap dilamar",
    warnaBadge: "border-siap/35 bg-siap/12 text-siap",
    titik: "bg-siap",
  },
  bisa_dicoba: {
    teks: "Bisa dicoba",
    warnaBadge: "border-coba/35 bg-coba/12 text-coba",
    titik: "bg-coba",
  },
  perlu_skill: {
    teks: "Perlu tambah skill",
    warnaBadge: "border-skill/35 bg-skill/12 text-skill",
    titik: "bg-skill",
  },
};

export function PositionList({
  posisiList,
  indeksAktif,
  onPilihPosisi,
}: PositionListProps) {
  const [filterAktif, setFilterAktif] = useState<FilterKategori>("semua");
  const [kataDisalin, setKataDisalin] = useState<string | null>(null);

  const jumlahPerKategori = {
    semua: posisiList.length,
    siap_dilamar: posisiList.filter((p) => p.kategori === "siap_dilamar")
      .length,
    bisa_dicoba: posisiList.filter((p) => p.kategori === "bisa_dicoba").length,
    perlu_skill: posisiList.filter((p) => p.kategori === "perlu_skill").length,
  };

  const posisiTersaring = posisiList
    .map((item, indeksAsli) => ({ item, indeksAsli }))
    .filter(({ item }) =>
      filterAktif === "semua" ? true : item.kategori === filterAktif
    );

  const salinKataKunci = async (e: React.MouseEvent, kata: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(kata);
    } catch {}
    setKataDisalin(kata);
    window.setTimeout(() => {
      setKataDisalin((prev) => (prev === kata ? null : prev));
    }, 1800);
  };

  const tabFilter: Array<{ id: FilterKategori; label: string }> = [
    { id: "semua", label: "Semua" },
    { id: "siap_dilamar", label: "Siap dilamar" },
    { id: "bisa_dicoba", label: "Bisa dicoba" },
    { id: "perlu_skill", label: "Perlu tambah skill" },
  ];

  return (
    <section aria-label="Daftar rekomendasi posisi kerja" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-tinta/10 bg-lembar p-2 shadow-2xs">
        <div
          role="group"
          aria-label="Filter kategori posisi"
          className="flex flex-wrap gap-1.5"
        >
          {tabFilter.map((tab) => {
            const aktif = filterAktif === tab.id;
            const jumlah = jumlahPerKategori[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={aktif}
                onClick={() => setFilterAktif(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                  aktif
                    ? "bg-kobalt text-white shadow-2xs dark:text-[#10162a]"
                    : "bg-transparent text-tinta/75 hover:bg-kertas hover:text-tinta"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    aktif
                      ? "bg-white/20 text-white dark:bg-[#10162a]/20 dark:text-[#10162a]"
                      : "bg-tinta/8 text-tinta/75"
                  }`}
                >
                  {jumlah}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {kataDisalin ? `Kata kunci ${kataDisalin} berhasil disalin` : ""}
      </div>

      {posisiTersaring.length === 0 ? (
        <div className="rounded-3xl border border-tinta/12 bg-lembar p-8 text-center">
          <p className="text-sm font-medium text-tinta/75">
            Belum ada rekomendasi posisi pada kategori ini.
          </p>
          <button
            type="button"
            onClick={() => setFilterAktif("semua")}
            className="mt-3 rounded-full bg-kobalt/10 px-4 py-1.5 text-xs font-semibold text-kobalt hover:bg-kobalt/18"
          >
            Tampilkan semua posisi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {posisiTersaring.map(({ item, indeksAsli }, urutanTampil) => {
            const terpilih = indeksAsli === indeksAktif;
            const infoKategori = LABEL_KATEGORI[item.kategori];
            const nomorKartu = String(urutanTampil + 1).padStart(2, "0");

            return (
              <article
                key={`${item.nama}-${indeksAsli}`}
                onClick={() => onPilihPosisi(indeksAsli)}
                className={`group cursor-pointer rounded-3xl border p-5 transition-all duration-300 sm:p-6 ${
                  terpilih
                    ? "border-kobalt bg-lembar shadow-md ring-2 ring-kobalt/20"
                    : "border-tinta/12 bg-lembar hover:-translate-y-0.5 hover:border-kobalt/40 hover:shadow-sm"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl font-judul text-xs font-bold ${
                        terpilih
                          ? "bg-kobalt text-white dark:text-[#10162a]"
                          : "bg-kertas text-tinta/70"
                      }`}
                    >
                      {nomorKartu}
                    </span>
                    <div>
                      <h3 className="font-judul text-lg font-bold text-tinta sm:text-xl">
                        {item.nama}
                      </h3>
                      <p className="mt-1.5 max-w-[72ch] text-sm leading-relaxed text-tinta/80">
                        {item.alasan}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${infoKategori.warnaBadge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${infoKategori.titik}`}
                      aria-hidden="true"
                    />
                    {infoKategori.teks}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-tinta/60">
                    Bukti Terverifikasi di CV ({item.bukti.length})
                  </p>
                  <ul className="space-y-2">
                    {item.bukti.map((kutipan, idxKutipan) => (
                      <li
                        key={idxKutipan}
                        className="rounded-2xl border-l-4 border-stabilo bg-kertas px-4 py-2.5 text-xs leading-relaxed text-tinta sm:text-[13px]"
                      >
                        &ldquo;{kutipan}&rdquo;
                      </li>
                    ))}
                  </ul>
                </div>

                {item.skillKurang.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-tinta/60">
                      Skill yang Perlu Ditambah
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.skillKurang.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-tinta/15 bg-kertas px-3 py-1 text-xs font-medium text-tinta/85"
                        >
                          + {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-tinta/10 pt-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-tinta/60">
                      Kata Kunci Lowongan (Klik untuk Salin)
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.kataKunci.map((kata) => {
                        const baruDisalin = kataDisalin === kata;
                        return (
                          <button
                            key={kata}
                            type="button"
                            onClick={(e) => salinKataKunci(e, kata)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                              baruDisalin
                                ? "border-siap bg-siap text-white dark:text-[#10162a]"
                                : "border-kobalt/25 bg-kobalt/8 text-kobalt hover:border-kobalt hover:bg-kobalt/15"
                            }`}
                          >
                            <span>{kata}</span>
                            <span aria-hidden="true" className="text-[11px]">
                              {baruDisalin ? "✓ Tersalin" : "⧉"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-pressed={terpilih}
                    onClick={(e) => {
                      e.stopPropagation();
                      onPilihPosisi(indeksAsli);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      terpilih
                        ? "bg-stabilo text-[#17213a] shadow-2xs"
                        : "border border-tinta/15 bg-kertas text-tinta hover:border-kobalt hover:text-kobalt"
                    }`}
                  >
                    {terpilih ? "● Sedang disorot di CV" : "Sorot bukti di CV →"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}