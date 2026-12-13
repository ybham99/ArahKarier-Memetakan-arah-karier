"use client";

import { useRef, useState } from "react";
import { ekstrakTeksPdf, MINIMAL_KARAKTER_CV } from "@/lib/extract-pdf";
import { rapikanTeksCv } from "@/lib/rapikan-teks";
import { samarkanDataPribadi } from "@/lib/redact";

interface UploadCvProps {
  onSelesaiEkstrak: (teksTersamarkan: string) => void;
  onPilihContoh: (id: "fresh-graduate" | "lintas-bidang") => void;
}

export function UploadCv({
  onSelesaiEkstrak,
  onPilihContoh,
}: UploadCvProps) {
  const inputFileRef = useRef<HTMLInputElement | null>(null);
  const [sedangMembaca, setSedangMembaca] = useState(false);
  const [modeTempel, setModeTempel] = useState(false);
  const [teksManual, setTeksManual] = useState("");
  const [pesanError, setPesanError] = useState<string | null>(null);

  const prosesFilePdf = async (file: File) => {
    setPesanError(null);
    setSedangMembaca(true);

    try {
      const teksEkstrak = await ekstrakTeksPdf(file);
      const teksTersamarkan = samarkanDataPribadi(teksEkstrak);
      onSelesaiEkstrak(teksTersamarkan);
    } catch (err) {
      const pesan =
        err instanceof Error
          ? err.message
          : "Gagal membaca file PDF. Coba tempel isi CV secara manual.";
      setPesanError(pesan);
    } finally {
      setSedangMembaca(false);
    }
  };

  const handleUbahFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    await prosesFilePdf(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (sedangMembaca) return;
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await prosesFilePdf(file);
  };

  const handleLanjutTeksManual = (e: React.FormEvent) => {
    e.preventDefault();
    setPesanError(null);

    const bersih = rapikanTeksCv(teksManual);
    if (bersih.length < MINIMAL_KARAKTER_CV) {
      setPesanError(
        `Teks CV terlalu singkat (${bersih.length}/${MINIMAL_KARAKTER_CV} karakter minimal).`
      );
      return;
    }

    onSelesaiEkstrak(samarkanDataPribadi(bersih));
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-sm sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-kobalt/20 bg-kobalt/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-kobalt">
          Langkah 1 dari 2
        </div>
        <h1 className="mt-3 font-judul text-2xl font-bold text-tinta sm:text-3xl">
          Masukkan Isi CV Kamu
        </h1>
        <p className="mt-1.5 text-sm text-tinta/75">
          Pilih CV PDF, atau coba dulu dengan CV contoh. File PDF dibaca langsung
          di browser dan tidak pernah dikirim ke server.
        </p>

        {!modeTempel ? (
          <div className="mt-6 space-y-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-tinta/20 bg-kertas px-6 py-10 text-center transition hover:border-kobalt/60"
            >
              <input
                ref={inputFileRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleUbahFile}
                disabled={sedangMembaca}
                className="sr-only"
                id="input-cv-pdf"
              />

              {sedangMembaca ? (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm font-semibold text-kobalt"
                >
                  Membaca &amp; merapikan teks CV kamu...
                </p>
              ) : (
                <>
                  <p className="text-sm font-medium text-tinta">
                    Tarik file PDF ke sini atau pilih dari perangkat
                  </p>
                  <p className="mt-1 text-xs text-tinta/65">
                    Format PDF teks, maksimal 5 MB dan 5 halaman
                  </p>
                  <label
                    htmlFor="input-cv-pdf"
                    className="tombol-kilau mt-4 inline-flex cursor-pointer items-center rounded-full bg-kobalt px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition active:scale-95 hover:opacity-95 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-kobalt dark:text-[#10162a]"
                  >
                    Pilih File PDF
                  </label>
                </>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setPesanError(null);
                  setModeTempel(true);
                }}
                className="rounded-full px-3 py-1 text-xs font-semibold text-kobalt underline-offset-4 hover:bg-kobalt/8 hover:underline"
              >
                Atau tempel teks CV secara manual di sini
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLanjutTeksManual} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="kotak-tempel-cv"
                className="block text-sm font-semibold text-tinta"
              >
                Tempel isi teks CV kamu
              </label>
              <textarea
                id="kotak-tempel-cv"
                rows={9}
                value={teksManual}
                onChange={(e) => setTeksManual(e.target.value)}
                placeholder="Salin dan tempel ringkasan, pengalaman kerja/magang, organisasi, serta keterampilan dari CV kamu di sini..."
                className="gulir-rapi mt-2 w-full rounded-2xl border border-tinta/20 bg-kertas p-4 text-sm leading-relaxed text-tinta focus:border-kobalt focus:outline-none"
              />
              <p className="mt-1 text-xs text-tinta/65">
                {teksManual.trim().length} karakter (minimal {MINIMAL_KARAKTER_CV}{" "}
                karakter)
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setPesanError(null);
                  setModeTempel(false);
                }}
                className="rounded-full px-3 py-1.5 text-xs font-semibold text-tinta/75 hover:bg-kertas hover:text-tinta"
              >
                ← Kembali ke upload PDF
              </button>

              <button
                type="submit"
                className="tombol-kilau rounded-full bg-kobalt px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95 dark:text-[#10162a]"
              >
                Lanjut ke Tinjau Teks →
              </button>
            </div>
          </form>
        )}

        {pesanError && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-coba/40 bg-coba/12 p-4 text-xs leading-relaxed text-tinta"
          >
            <p className="font-semibold text-coba">Perhatian</p>
            <p className="mt-0.5">{pesanError}</p>
            {!modeTempel && (
              <button
                type="button"
                onClick={() => setModeTempel(true)}
                className="mt-2 inline-block font-semibold text-kobalt underline"
              >
                Buka kotak tempel teks CV
              </button>
            )}
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-tinta/12 bg-lembar p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-tinta/65">
          Belum siap upload CV? Coba langsung dengan contoh
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onPilihContoh("fresh-graduate")}
            className="rounded-2xl border border-tinta/15 bg-kertas p-4 text-left hover:border-kobalt hover:bg-lembar"
          >
            <p className="text-sm font-bold text-tinta">
              Rani — Fresh Graduate
            </p>
            <p className="mt-1 text-xs text-tinta/70">
              Magang logistik, panitia seminar, dan proyek survei data.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onPilihContoh("lintas-bidang")}
            className="rounded-2xl border border-tinta/15 bg-kertas p-4 text-left hover:border-kobalt hover:bg-lembar"
          >
            <p className="text-sm font-bold text-tinta">
              Dimas — Lintas Bidang
            </p>
            <p className="mt-1 text-xs text-tinta/70">
              Pengalaman campur kasir ritel, admin invoice, dan freelance desain.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}