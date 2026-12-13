"use client";

import { useEffect, useMemo, useRef } from "react";
import { cariRentangBukti } from "@/lib/verify-evidence";

interface CvViewerProps {
  teksCv: string;
  buktiAktif: string[];
  namaPosisiAktif?: string;
}

interface SegmenTeks {
  teks: string;
  disorot: boolean;
  urutanSorot: number;
}

export function CvViewer({
  teksCv,
  buktiAktif,
  namaPosisiAktif,
}: CvViewerProps) {
  const wadahScrollRef = useRef<HTMLDivElement | null>(null);
  const sorotanPertamaRef = useRef<HTMLElement | null>(null);

  const { segmenList, jumlahCocok } = useMemo(() => {
    const rentangList: Array<{ start: number; end: number }> = [];

    for (const kutipan of buktiAktif) {
      const hasil = cariRentangBukti(teksCv, kutipan);
      if (hasil) {
        rentangList.push({ start: hasil.start, end: hasil.end });
      }
    }

    if (rentangList.length === 0) {
      return {
        segmenList: [{ teks: teksCv, disorot: false, urutanSorot: -1 }],
        jumlahCocok: 0,
      };
    }

    rentangList.sort((a, b) => a.start - b.start);

    const gabungan: Array<{ start: number; end: number }> = [];
    for (const item of rentangList) {
      const terakhir = gabungan[gabungan.length - 1];
      if (!terakhir || item.start > terakhir.end) {
        gabungan.push({ ...item });
      } else {
        terakhir.end = Math.max(terakhir.end, item.end);
      }
    }

    const hasilSegmen: SegmenTeks[] = [];
    let kursor = 0;

    gabungan.forEach((rentang, idx) => {
      if (rentang.start > kursor) {
        hasilSegmen.push({
          teks: teksCv.slice(kursor, rentang.start),
          disorot: false,
          urutanSorot: -1,
        });
      }
      hasilSegmen.push({
        teks: teksCv.slice(rentang.start, rentang.end),
        disorot: true,
        urutanSorot: idx,
      });
      kursor = rentang.end;
    });

    if (kursor < teksCv.length) {
      hasilSegmen.push({
        teks: teksCv.slice(kursor),
        disorot: false,
        urutanSorot: -1,
      });
    }

    return { segmenList: hasilSegmen, jumlahCocok: gabungan.length };
  }, [teksCv, buktiAktif]);

  useEffect(() => {
    const wadah = wadahScrollRef.current;
    const target = sorotanPertamaRef.current;
    if (!wadah || !target) return;

    const posisiRelatif = target.offsetTop - wadah.offsetTop;
    const tujuanScroll = Math.max(0, posisiRelatif - wadah.clientHeight * 0.28);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    wadah.scrollTo({
      top: tujuanScroll,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [buktiAktif, namaPosisiAktif]);

  const kunciAnimasi = `${namaPosisiAktif ?? ""}-${buktiAktif.join("|")}`;

  return (
    <section
      aria-label="Dokumen teks CV dengan sorotan bukti"
      className="flex flex-col overflow-hidden rounded-3xl border border-tinta/12 bg-lembar shadow-sm lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]"
    >
      <div className="border-b border-tinta/10 bg-kertas/75 px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-kobalt/50" />
            </div>
            <h2 className="font-judul text-sm font-bold text-tinta">
              Lembar Dokumen CV
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-stabilo px-3 py-0.5 text-[11px] font-bold text-[#17213a] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#17213a]" />
            {jumlahCocok} bukti disorot
          </span>
        </div>

        <p className="mt-1.5 text-xs text-tinta/70">
          {namaPosisiAktif
            ? `Menampilkan kutipan bukti untuk posisi ${namaPosisiAktif}`
            : "Pilih kartu rekomendasi di samping untuk melihat lokasi bukti di CV"}
        </p>
      </div>

      <div
        ref={wadahScrollRef}
        className="gulir-rapi relative max-h-[58vh] overflow-y-auto px-5 py-5 text-sm leading-[1.8] text-tinta/90 sm:px-6 sm:py-6 lg:max-h-none lg:flex-1"
      >
        <div className="whitespace-pre-wrap break-words font-isi">
          {segmenList.map((segmen, idx) =>
            segmen.disorot ? (
              <mark
                key={`${kunciAnimasi}-${idx}`}
                ref={segmen.urutanSorot === 0 ? sorotanPertamaRef : undefined}
                className="sorotan-stabilo font-semibold ring-2 ring-[#17213a]/15"
              >
                {segmen.teks}
              </mark>
            ) : (
              <span key={idx}>{segmen.teks}</span>
            )
          )}
        </div>
      </div>
    </section>
  );
}