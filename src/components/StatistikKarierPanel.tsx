"use client";

import { useMemo, useState } from "react";
import type { HasilAnalisis } from "@/lib/schema";

type SkillTransferItem = HasilAnalisis["skillTransfer"][number];
type PosisiItem = HasilAnalisis["posisi"][number];

interface StatistikKarierPanelProps {
  hasil: HasilAnalisis;
  indeksAktif: number;
  onPilihPosisi: (indeks: number) => void;
}

interface DetailTransfer {
  skill: string;
  asal: string;
  tujuan: string[];
}

function ambilDetailSkillTransfer(item: SkillTransferItem): DetailTransfer {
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

function hitungSkorPosisi(pos: PosisiItem): number {
  const basisKategori: Record<string, number> = {
    siap_dilamar: 78,
    bisa_dicoba: 62,
    perlu_skill: 46,
  };
  const basis = basisKategori[pos.kategori] ?? 60;
  const bonusBukti = Math.min(pos.bukti.length, 3) * 6;
  const penaltiSkill = Math.min(pos.skillKurang.length, 4) * 3;
  return Math.max(35, Math.min(98, basis + bonusBukti - penaltiSkill));
}

export function StatistikKarierPanel({
  hasil,
  indeksAktif,
  onPilihPosisi,
}: StatistikKarierPanelProps) {
  const [terbuka, setTerbuka] = useState(true);
  const [kataTersalin, setKataTersalin] = useState<string | null>(null);

  const analitik = useMemo(() => {
    const jumlahSiap = hasil.posisi.filter(
      (p) => p.kategori === "siap_dilamar"
    ).length;
    const jumlahCoba = hasil.posisi.filter(
      (p) => p.kategori === "bisa_dicoba"
    ).length;
    const jumlahPerlu = hasil.posisi.filter(
      (p) => p.kategori === "perlu_skill"
    ).length;

    const totalPosisi = hasil.posisi.length;
    const daftarSkor = hasil.posisi.map((pos, idx) => ({
      indeks: idx,
      nama: pos.nama,
      kategori: pos.kategori,
      jumlahBukti: pos.bukti.length,
      jumlahKurang: pos.skillKurang.length,
      skor: hitungSkorPosisi(pos),
    }));

    const rataRataSkor =
      daftarSkor.length > 0
        ? Math.round(
            daftarSkor.reduce((acc, item) => acc + item.skor, 0) /
              daftarSkor.length
          )
        : 0;

    const petaSkillKurang = new Map<string, { label: string; jumlah: number }>();
    for (const pos of hasil.posisi) {
      for (const s of pos.skillKurang) {
        const bersih = s.trim();
        if (!bersih) continue;
        const kunci = bersih.toLowerCase();
        const saatIni = petaSkillKurang.get(kunci);
        if (saatIni) {
          saatIni.jumlah += 1;
        } else {
          petaSkillKurang.set(kunci, { label: bersih, jumlah: 1 });
        }
      }
    }
    const prioritasSkill = Array.from(petaSkillKurang.values())
      .sort((a, b) => b.jumlah - a.jumlah)
      .slice(0, 6);

    const petaKataKunci = new Map<string, string>();
    for (const pos of hasil.posisi) {
      for (const k of pos.kataKunci) {
        const bersih = k.trim();
        if (!bersih) continue;
        const kunci = bersih.toLowerCase();
        if (!petaKataKunci.has(kunci)) {
          petaKataKunci.set(kunci, bersih);
        }
      }
    }
    const kataKunciUnggulan = Array.from(petaKataKunci.values()).slice(0, 8);

    const alurTransfer = hasil.skillTransfer.map(ambilDetailSkillTransfer);

    return {
      jumlahSiap,
      jumlahCoba,
      jumlahPerlu,
      totalPosisi,
      daftarSkor,
      rataRataSkor,
      prioritasSkill,
      kataKunciUnggulan,
      alurTransfer,
    };
  }, [hasil]);

  const segmenDonut = useMemo(() => {
    const total = analitik.totalPosisi;
    const radius = 50;
    const keliling = 2 * Math.PI * radius;
    const dataMentah = [
      {
        id: "siap",
        label: "Siap dilamar",
        jumlah: analitik.jumlahSiap,
        warna: "#10b981",
        titikClass: "bg-emerald-500",
      },
      {
        id: "coba",
        label: "Bisa dicoba",
        jumlah: analitik.jumlahCoba,
        warna: "#2f4be0",
        titikClass: "bg-kobalt",
      },
      {
        id: "perlu",
        label: "Perlu tambah skill",
        jumlah: analitik.jumlahPerlu,
        warna: "#f59e0b",
        titikClass: "bg-amber-500",
      },
    ];

    let akumulasi = 0;
    return dataMentah.map((item) => {
      const panjang = total > 0 ? (item.jumlah / total) * keliling : 0;
      const offset = -akumulasi;
      akumulasi += panjang;
      const persen = total > 0 ? Math.round((item.jumlah / total) * 100) : 0;
      return {
        ...item,
        keliling,
        panjang,
        offset,
        persen,
      };
    });
  }, [analitik]);

  const handleSalinKata = async (kata: string) => {
    try {
      await navigator.clipboard.writeText(kata);
      setKataTersalin(kata);
      window.setTimeout(() => setKataTersalin(null), 1600);
    } catch {}
  };

  const labelKategoriSingkat: Record<string, string> = {
    siap_dilamar: "Siap dilamar",
    bisa_dicoba: "Bisa dicoba",
    perlu_skill: "Perlu skill",
  };

  const warnaBatangKategori: Record<string, string> = {
    siap_dilamar: "bg-emerald-500",
    bisa_dicoba: "bg-kobalt",
    perlu_skill: "bg-amber-500",
  };

  return (
    <section
      aria-label="Statistik dan visualisasi pemetaan karier"
      className="overflow-hidden rounded-3xl border border-tinta/12 bg-lembar shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-tinta/10 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-kobalt/10 text-kobalt">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3v18h18M7 16v-5m5 5V7m5 9v-3"
              />
            </svg>
          </span>
          <div>
            <h2 className="font-judul text-sm font-bold text-tinta sm:text-base">
              Statistik & Visualisasi Kecocokan Karier
            </h2>
            <p className="text-xs text-tinta/65">
              Ringkasan distribusi kesiapan, skor bukti per posisi, dan peta
              pengembangan skill
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setTerbuka((prev) => !prev)}
          className="rounded-full border border-tinta/15 bg-kertas px-3.5 py-1.5 text-xs font-semibold text-tinta hover:border-kobalt hover:text-kobalt"
        >
          {terbuka ? "Sembunyikan diagram" : "Tampilkan diagram"}
        </button>
      </div>

      {terbuka && (
        <div className="space-y-6 p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-tinta/10 bg-kertas/55 p-5 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-tinta/65">
                  Distribusi Kesiapan Melamar
                </p>
                <p className="mt-1 text-xs text-tinta/65">
                  Proporsi posisi berdasarkan kekuatan bukti CV saat ini
                </p>
              </div>

              <div className="my-5 flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
                <div className="relative h-36 w-36 shrink-0">
                  <svg
                    viewBox="0 0 140 140"
                    className="h-full w-full -rotate-90"
                    role="img"
                    aria-label={`Diagram donat kesiapan karier dengan skor rata-rata ${analitik.rataRataSkor} persen`}
                  >
                    <circle
                      cx="70"
                      cy="70"
                      r="50"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="16"
                      className="text-tinta/10"
                    />
                    {segmenDonut.map((seg) =>
                      seg.jumlah > 0 ? (
                        <circle
                          key={seg.id}
                          cx="70"
                          cy="70"
                          r="50"
                          fill="transparent"
                          stroke={seg.warna}
                          strokeWidth="16"
                          strokeDasharray={`${seg.panjang} ${seg.keliling}`}
                          strokeDashoffset={seg.offset}
                          strokeLinecap="butt"
                        />
                      ) : null
                    )}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-judul text-2xl font-extrabold text-tinta">
                      {analitik.rataRataSkor}%
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-tinta/60">
                      Indeks Siap
                    </span>
                  </div>
                </div>

                <div className="w-full space-y-2.5">
                  {segmenDonut.map((seg) => (
                    <div
                      key={seg.id}
                      className="flex items-center justify-between rounded-xl border border-tinta/8 bg-lembar px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${seg.titikClass}`}
                        />
                        <span className="font-medium text-tinta/85">
                          {seg.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 font-semibold text-tinta">
                        <span>{seg.jumlah}</span>
                        <span className="text-[11px] font-normal text-tinta/55">
                          ({seg.persen}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-lembar/80 px-3.5 py-2.5 text-[11px] leading-relaxed text-tinta/70">
                Indeks dihitung dari rasio posisi siap dilamar, jumlah kutipan
                bukti valid di CV, dan kebutuhan skill tambahan.
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-tinta/10 bg-kertas/55 p-5 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-tinta/65">
                    Grafik Indeks Kecocokan & Bukti per Posisi
                  </p>
                  <span className="text-[11px] text-tinta/60">
                    Klik batang untuk sorot bukti CV
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {analitik.daftarSkor.map((item) => {
                    const aktif = item.indeks === indeksAktif;
                    return (
                      <button
                        key={item.indeks}
                        type="button"
                        onClick={() => onPilihPosisi(item.indeks)}
                        className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                          aktif
                            ? "border-kobalt bg-lembar shadow-xs"
                            : "border-tinta/8 bg-lembar/80 hover:border-kobalt/50"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-kobalt/10 font-judul text-[11px] font-bold text-kobalt">
                              0{item.indeks + 1}
                            </span>
                            <span className="font-judul text-xs font-bold text-tinta sm:text-sm">
                              {item.nama}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-kertas px-2 py-0.5 text-[11px] font-medium text-tinta/75">
                              {labelKategoriSingkat[item.kategori] ??
                                item.kategori}
                            </span>
                            <span className="font-judul text-xs font-extrabold text-kobalt sm:text-sm">
                              {item.skor}%
                            </span>
                          </div>
                        </div>

                        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-tinta/10">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              warnaBatangKategori[item.kategori] ?? "bg-kobalt"
                            }`}
                            style={{ width: `${item.skor}%` }}
                          />
                        </div>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-tinta/65">
                          <span>
                            {item.jumlahBukti} bukti terverifikasi di CV
                          </span>
                          <span>
                            {item.jumlahKurang > 0
                              ? `${item.jumlahKurang} skill tambahan disarankan`
                              : "Kompetensi inti sudah terpenuhi"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-tinta/10 bg-kertas/55 p-5 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-tinta/65">
                Prioritas Pengembangan Skill (Skill Gap)
              </p>
              <p className="mt-1 text-xs text-tinta/65">
                Keterampilan tambahan yang paling sering muncul di target
                posisi
              </p>

              {analitik.prioritasSkill.length > 0 ? (
                <div className="mt-3.5 space-y-2">
                  {analitik.prioritasSkill.map((item) => {
                    const lebarPersen = Math.min(
                      100,
                      Math.round((item.jumlah / analitik.totalPosisi) * 100)
                    );
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-tinta/8 bg-lembar p-3"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-tinta">
                            {item.label}
                          </span>
                          <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                            Muncul di {item.jumlah} posisi
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-tinta/10">
                          <div
                            className="h-full rounded-full bg-amber-500"
                            style={{ width: `${Math.max(25, lebarPersen)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs text-tinta/85">
                  Seluruh rekomendasi posisi sudah sesuai dengan keterampilan
                  yang tercantum di CV kamu tanpa gap skill mendesak.
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-tinta/10 bg-kertas/55 p-5 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-tinta/65">
                  Kata Kunci Pencarian Lowongan Teratas
                </p>
                <p className="mt-1 text-xs text-tinta/65">
                  Klik kata kunci untuk menyalin dan langsung pakai di portal
                  kerja
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {analitik.kataKunciUnggulan.map((kata) => {
                    const tersalin = kataTersalin === kata;
                    return (
                      <button
                        key={kata}
                        type="button"
                        onClick={() => handleSalinKata(kata)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          tersalin
                            ? "border-siap bg-siap text-white dark:text-[#10162a]"
                            : "border-tinta/15 bg-lembar text-tinta hover:border-kobalt hover:text-kobalt"
                        }`}
                      >
                        <span>{tersalin ? "✓ Tersalin" : kata}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {analitik.alurTransfer.length > 0 && (
                <div className="mt-5 border-t border-tinta/10 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-tinta/65">
                    Diagram Alur Transfer Kompetensi
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {analitik.alurTransfer.slice(0, 3).map((alur, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-tinta/8 bg-lembar px-3 py-2 text-[11px]"
                      >
                        <span className="rounded-md bg-kertas px-2 py-0.5 font-medium text-tinta/75">
                          {alur.asal || "Pengalaman CV"}
                        </span>
                        <span className="font-bold text-kobalt">→</span>
                        <span className="rounded-md bg-kobalt/10 px-2 py-0.5 font-bold text-kobalt">
                          {alur.skill}
                        </span>
                        {alur.tujuan.length > 0 && (
                          <>
                            <span className="font-bold text-kobalt">→</span>
                            <span className="font-semibold text-tinta">
                              {alur.tujuan.slice(0, 2).join(", ")}
                            </span>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}