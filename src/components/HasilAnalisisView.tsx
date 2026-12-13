"use client";

import { useState } from "react";
import type { HasilAnalisis } from "@/lib/schema";
import { CvViewer } from "./CvViewer";
import { PositionList } from "./PositionList";
import { StatistikKarierPanel } from "./StatistikKarierPanel";

type SkillTransferItem = HasilAnalisis["skillTransfer"][number];

function ambilDetailSkillTransfer(item: SkillTransferItem): {
  skill: string;
  asal: string;
  tujuan: string[];
} {
  const data = item as unknown as Record<string, unknown>;
  const skill = typeof data.skill === "string" ? data.skill : "";
  let asal = "";
  let tujuan: string[] = [];

  for (const [kunci, nilai] of Object.entries(data)) {
    if (kunci === "skill") continue;
    if (typeof nilai === "string" && !asal) {
      asal = nilai;
    } else if (Array.isArray(nilai) && tujuan.length === 0) {
      tujuan = nilai.filter((v): v is string => typeof v === "string");
    }
  }

  return { skill, asal, tujuan };
}

interface HasilAnalisisViewProps {
  teksCv: string;
  hasil: HasilAnalisis;
  isContoh?: boolean;
  labelContoh?: string;
  onReset: () => void;
  onGantiContoh?: (id: "fresh-graduate" | "lintas-bidang") => void;
  contohAktifId?: "fresh-graduate" | "lintas-bidang";
}

function susunMarkdownHasil(hasil: HasilAnalisis, isContoh: boolean): string {
  const jumlahSiap = hasil.posisi.filter(
    (p) => p.kategori === "siap_dilamar"
  ).length;
  const jumlahCoba = hasil.posisi.filter(
    (p) => p.kategori === "bisa_dicoba"
  ).length;
  const jumlahPerlu = hasil.posisi.filter(
    (p) => p.kategori === "perlu_skill"
  ).length;
  const totalBukti = hasil.posisi.reduce((acc, p) => acc + p.bukti.length, 0);

  const baris: string[] = [
    `# Hasil Analisis ArahKarier${isContoh ? " (Contoh)" : ""}`,
    "",
    "## Ringkasan Statistik",
    `- Total posisi direkomendasikan: ${hasil.posisi.length}`,
    `- Siap dilamar: ${jumlahSiap} | Bisa dicoba: ${jumlahCoba} | Perlu tambah skill: ${jumlahPerlu}`,
    `- Total kutipan bukti terverifikasi: ${totalBukti}`,
    "",
    "## Ringkasan Profil",
    hasil.ringkasanProfil,
    "",
  ];

  if (hasil.skillTransfer.length > 0) {
    baris.push("## Skill yang Bisa Dipindahkan ke Bidang Lain");
    for (const item of hasil.skillTransfer) {
      const detail = ambilDetailSkillTransfer(item);
      baris.push(
        `- **${detail.skill}** (dari: ${detail.asal}) → Cocok untuk: ${detail.tujuan.join(", ")}`
      );
    }
    baris.push("");
  }

  baris.push("## Rekomendasi Posisi");
  const labelKategori: Record<string, string> = {
    siap_dilamar: "Siap dilamar",
    bisa_dicoba: "Bisa dicoba",
    perlu_skill: "Perlu tambah skill",
  };

  hasil.posisi.forEach((pos, idx) => {
    baris.push(
      `### ${idx + 1}. ${pos.nama} (${labelKategori[pos.kategori] ?? pos.kategori})`
    );
    baris.push(pos.alasan);
    baris.push("");
    baris.push("**Bukti dari CV:**");
    for (const b of pos.bukti) {
      baris.push(`- "${b}"`);
    }
    if (pos.skillKurang.length > 0) {
      baris.push("");
      baris.push(`**Skill yang perlu ditambah:** ${pos.skillKurang.join(", ")}`);
    }
    baris.push("");
    baris.push(`**Kata kunci lowongan:** ${pos.kataKunci.join(", ")}`);
    baris.push("");
  });

  baris.push("---");
  baris.push(
    "_Rekomendasi dibuat oleh AI dan bisa keliru. Gunakan sebagai bahan pertimbangan._"
  );

  return baris.join("\n");
}

export function HasilAnalisisView({
  teksCv,
  hasil,
  isContoh = false,
  labelContoh,
  onReset,
  onGantiContoh,
  contohAktifId,
}: HasilAnalisisViewProps) {
  const [indeksPosisiAktif, setIndeksPosisiAktif] = useState(0);
  const [sudahUnduh, setSudahUnduh] = useState(false);

  const posisiAktif = hasil.posisi[indeksPosisiAktif] ?? hasil.posisi[0];
  const totalBukti = hasil.posisi.reduce(
    (acc, item) => acc + item.bukti.length,
    0
  );

  const handleUnduhMarkdown = () => {
    const konten = susunMarkdownHasil(hasil, isContoh);
    const blob = new Blob([konten], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const tautan = document.createElement("a");
    tautan.href = url;
    tautan.download = isContoh
      ? `hasil-contoh-${contohAktifId ?? "arahkarier"}.md`
      : "hasil-arahkarier.md";
    document.body.appendChild(tautan);
    tautan.click();
    document.body.removeChild(tautan);
    URL.revokeObjectURL(url);

    setSudahUnduh(true);
    window.setTimeout(() => setSudahUnduh(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-tinta/12 bg-lembar px-5 py-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          {isContoh && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stabilo px-3 py-1 text-xs font-bold text-[#17213a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#17213a]" />
              Contoh
            </span>
          )}
          <span className="text-sm font-bold text-tinta">
            {isContoh
              ? (labelContoh ?? "CV Contoh")
              : "Hasil Pemetaan Karier CV Kamu"}
          </span>

          {isContoh && onGantiContoh && (
            <div className="flex flex-wrap gap-1.5 pl-0 sm:pl-2">
              <button
                type="button"
                onClick={() => {
                  setIndeksPosisiAktif(0);
                  onGantiContoh("fresh-graduate");
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  contohAktifId === "fresh-graduate"
                    ? "bg-kobalt text-white shadow-2xs dark:text-[#10162a]"
                    : "border border-tinta/15 bg-kertas text-tinta hover:border-kobalt"
                }`}
              >
                Rani (Fresh Graduate)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIndeksPosisiAktif(0);
                  onGantiContoh("lintas-bidang");
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  contohAktifId === "lintas-bidang"
                    ? "bg-kobalt text-white shadow-2xs dark:text-[#10162a]"
                    : "border border-tinta/15 bg-kertas text-tinta hover:border-kobalt"
                }`}
              >
                Dimas (Lintas Bidang)
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUnduhMarkdown}
            className={`rounded-full border px-4 py-2 text-xs font-semibold ${
              sudahUnduh
                ? "border-siap bg-siap text-white dark:text-[#10162a]"
                : "border-tinta/20 bg-kertas text-tinta hover:border-kobalt hover:text-kobalt"
            }`}
          >
            {sudahUnduh ? "✓ File .md Terunduh" : "Unduh hasil (.md)"}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="tombol-kilau rounded-full bg-kobalt px-4 py-2 text-xs font-semibold text-white shadow-2xs hover:opacity-95 dark:text-[#10162a]"
          >
            Analisis CV lain
          </button>
        </div>
      </div>

      <section
        aria-label="Ringkasan profil pelamar"
        className="overflow-hidden rounded-3xl border border-tinta/12 bg-lembar shadow-xs"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-tinta/10 p-6 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-kobalt/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-kobalt">
                Ringkasan Profil
              </span>
              <p className="mt-3.5 max-w-[72ch] text-sm leading-relaxed text-tinta/90 sm:text-base">
                {hasil.ringkasanProfil}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-tinta/10 pt-4">
              <div className="rounded-2xl bg-kertas px-3 py-2.5">
                <p className="font-judul text-lg font-bold text-kobalt">
                  {hasil.posisi.length}
                </p>
                <p className="text-[11px] text-tinta/70">Posisi cocok</p>
              </div>
              <div className="rounded-2xl bg-kertas px-3 py-2.5">
                <p className="font-judul text-lg font-bold text-siap">
                  {totalBukti}
                </p>
                <p className="text-[11px] text-tinta/70">Bukti valid</p>
              </div>
              <div className="rounded-2xl bg-kertas px-3 py-2.5">
                <p className="font-judul text-lg font-bold text-tinta">
                  {hasil.skillTransfer.length}
                </p>
                <p className="text-[11px] text-tinta/70">Skill transfer</p>
              </div>
            </div>
          </div>

          <div className="bg-kertas/45 p-6 sm:p-7 lg:col-span-7">
            <h2 className="text-xs font-bold uppercase tracking-wider text-tinta/65">
              Skill yang Bisa Dipindahkan ke Bidang Lain
            </h2>

            {hasil.skillTransfer.length > 0 ? (
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                {hasil.skillTransfer.map((item, idx) => {
                  const detail = ambilDetailSkillTransfer(item);
                  return (
                    <div
                      key={idx}
                      className="flex flex-col justify-between rounded-2xl border border-tinta/10 bg-lembar p-4 shadow-2xs"
                    >
                      <div>
                        <p className="font-judul text-sm font-bold text-tinta">
                          {detail.skill}
                        </p>
                        {detail.asal && (
                          <p className="mt-1 text-xs text-tinta/70">
                            Asal: {detail.asal}
                          </p>
                        )}
                      </div>

                      {detail.tujuan.length > 0 && (
                        <div className="mt-3 border-t border-tinta/8 pt-2.5">
                          <p className="text-[11px] font-semibold text-kobalt">
                            Bisa dipakai di:
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {detail.tujuan.map((peran) => (
                              <span
                                key={peran}
                                className="rounded-lg bg-kobalt/8 px-2 py-0.5 text-[11px] font-medium text-tinta/85"
                              >
                                {peran}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-xs text-tinta/70">
                Keterampilan utama kamu langsung selaras dengan posisi di bawah.
              </p>
            )}
          </div>
        </div>
      </section>

      <StatistikKarierPanel
        hasil={hasil}
        indeksAktif={indeksPosisiAktif}
        onPilihPosisi={setIndeksPosisiAktif}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <CvViewer
            teksCv={teksCv}
            buktiAktif={posisiAktif ? posisiAktif.bukti : []}
            namaPosisiAktif={posisiAktif?.nama}
          />
        </div>

        <div className="lg:col-span-7">
          <PositionList
            posisiList={hasil.posisi}
            indeksAktif={indeksPosisiAktif}
            onPilihPosisi={setIndeksPosisiAktif}
          />
        </div>
      </div>

      <p className="pt-2 text-center text-xs text-tinta/65">
        Rekomendasi dibuat oleh AI dan bisa keliru. Gunakan sebagai bahan
        pertimbangan.
      </p>
    </div>
  );
}