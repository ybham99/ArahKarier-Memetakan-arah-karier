"use client";

import { useState } from "react";
import { rapikanTeksCv } from "@/lib/rapikan-teks";
import { samarkanDataPribadi } from "@/lib/redact";
import type { StatusPelamar } from "@/lib/schema";

interface ReviewFormProps {
  teksCv: string;
  onUbahTeksCv: (nilaiBaru: string) => void;
  onKembali: () => void;
  onKirimAnalisis: (data: {
    teksCv: string;
    status: StatusPelamar;
    minat?: string;
    dewasa: true;
    persetujuan: true;
  }) => Promise<void>;
  sedangMenganalisis: boolean;
  pesanErrorApi: string | null;
  kuotaHabis: boolean;
  onLihatContoh: () => void;
  sisaJedaDetik: number;
}

export function ReviewForm({
  teksCv,
  onUbahTeksCv,
  onKembali,
  onKirimAnalisis,
  sedangMenganalisis,
  pesanErrorApi,
  kuotaHabis,
  onLihatContoh,
  sisaJedaDetik,
}: ReviewFormProps) {
  const [status, setStatus] = useState<StatusPelamar | null>(null);
  const [minat, setMinat] = useState("");
  const [dewasa, setDewasa] = useState(false);
  const [persetujuan, setPersetujuan] = useState(false);
  const [statusRapikan, setStatusRapikan] = useState(false);

  const panjangTeks = teksCv.trim().length;
  const teksValid = panjangTeks >= 200 && panjangTeks <= 15000;
  const minatValid = minat.length <= 300;
  const bolehKirim =
    teksValid &&
    minatValid &&
    status !== null &&
    dewasa &&
    persetujuan &&
    !sedangMenganalisis &&
    sisaJedaDetik === 0;

  const handleRapikanManual = () => {
    const rapi = samarkanDataPribadi(rapikanTeksCv(teksCv));
    onUbahTeksCv(rapi);
    setStatusRapikan(true);
    window.setTimeout(() => setStatusRapikan(false), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bolehKirim || !status) return;

    await onKirimAnalisis({
      teksCv: teksCv.trim(),
      status,
      minat: minat.trim() ? minat.trim() : undefined,
      dewasa: true,
      persetujuan: true,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-tinta/12 bg-lembar p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-tinta/10 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-kobalt/20 bg-kobalt/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-kobalt">
            Langkah 2 dari 2
          </div>
          <h1 className="mt-2.5 font-judul text-2xl font-bold text-tinta sm:text-3xl">
            Tinjau Teks CV Sebelum Dianalisis
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-tinta/75 sm:text-sm">
            Email, nomor HP, NIK, dan URL sudah disamarkan otomatis. Hapus nama
            lengkap dan alamat rumah secara manual sebelum lanjut.
          </p>
        </div>

        <button
          type="button"
          onClick={onKembali}
          disabled={sedangMenganalisis}
          className="rounded-full border border-tinta/15 bg-kertas px-3.5 py-1.5 text-xs font-semibold text-tinta hover:border-kobalt hover:text-kobalt disabled:opacity-50"
        >
          ← Ganti file CV
        </button>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="editor-teks-cv"
            className="text-sm font-semibold text-tinta"
          >
            Isi Teks CV (dapat diedit)
          </label>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleRapikanManual}
              disabled={sedangMenganalisis}
              className="rounded-full border border-kobalt/30 bg-kobalt/10 px-3 py-1 text-xs font-semibold text-kobalt hover:bg-kobalt/18 disabled:opacity-50"
            >
              {statusRapikan ? "✓ Teks Dirapikan" : "✨ Rapikan Format Teks"}
            </button>

            <span
              className={`text-xs ${
                teksValid ? "text-tinta/65" : "font-semibold text-coba"
              }`}
            >
              {panjangTeks.toLocaleString("id-ID")} / 15.000 karakter
            </span>
          </div>
        </div>

        <textarea
          id="editor-teks-cv"
          rows={13}
          value={teksCv}
          onChange={(e) => onUbahTeksCv(e.target.value)}
          disabled={sedangMenganalisis}
          className="gulir-rapi mt-2.5 w-full rounded-2xl border border-tinta/20 bg-kertas p-4 font-isi text-sm leading-[1.75] text-tinta focus:border-kobalt focus:bg-lembar focus:outline-none disabled:opacity-60"
        />
        {!teksValid && (
          <p className="mt-1 text-xs text-coba">
            Panjang teks CV harus antara 200 hingga 15.000 karakter.
          </p>
        )}
      </div>

      <fieldset className="space-y-2.5">
        <legend className="text-sm font-semibold text-tinta">
          Status pengalaman saat ini <span className="text-coba">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition active:scale-[0.99] ${
              status === "fresh_graduate"
                ? "border-kobalt bg-kobalt/8 shadow-2xs"
                : "border-tinta/15 bg-kertas hover:border-tinta/35"
            }`}
          >
            <input
              type="radio"
              name="status-pelamar"
              value="fresh_graduate"
              checked={status === "fresh_graduate"}
              onChange={() => setStatus("fresh_graduate")}
              disabled={sedangMenganalisis}
              className="mt-1 accent-kobalt"
            />
            <div>
              <span className="block text-sm font-semibold text-tinta">
                Fresh graduate
              </span>
              <span className="block text-xs text-tinta/70">
                Baru lulus, fokus magang, organisasi, atau proyek kuliah.
              </span>
            </div>
          </label>

          <label
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition active:scale-[0.99] ${
              status === "berpengalaman"
                ? "border-kobalt bg-kobalt/8 shadow-2xs"
                : "border-tinta/15 bg-kertas hover:border-tinta/35"
            }`}
          >
            <input
              type="radio"
              name="status-pelamar"
              value="berpengalaman"
              checked={status === "berpengalaman"}
              onChange={() => setStatus("berpengalaman")}
              disabled={sedangMenganalisis}
              className="mt-1 accent-kobalt"
            />
            <div>
              <span className="block text-sm font-semibold text-tinta">
                Sudah pernah bekerja
              </span>
              <span className="block text-xs text-tinta/70">
                Punya pengalaman kerja penuh waktu, kontrak, atau freelance.
              </span>
            </div>
          </label>
        </div>
      </fieldset>

      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="input-minat"
            className="text-sm font-semibold text-tinta"
          >
            Minat atau bidang tujuan (opsional)
          </label>
          <span className="text-xs text-tinta/65">{minat.length} / 300</span>
        </div>

        <input
          id="input-minat"
          type="text"
          maxLength={300}
          value={minat}
          onChange={(e) => setMinat(e.target.value)}
          disabled={sedangMenganalisis}
          placeholder="Contoh: ingin pindah ke bidang operasional atau customer support"
          className="mt-1.5 w-full rounded-2xl border border-tinta/20 bg-kertas px-4 py-2.5 text-sm text-tinta focus:border-kobalt focus:bg-lembar focus:outline-none disabled:opacity-60"
        />
      </div>

      <div className="space-y-3 rounded-2xl border border-tinta/12 bg-kertas p-4">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-tinta">
          <input
            type="checkbox"
            checked={dewasa}
            onChange={(e) => setDewasa(e.target.checked)}
            disabled={sedangMenganalisis}
            className="mt-0.5 h-4 w-4 shrink-0 accent-kobalt"
          />
          <span>Saya berusia 18 tahun ke atas</span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-tinta">
          <input
            type="checkbox"
            checked={persetujuan}
            onChange={(e) => setPersetujuan(e.target.checked)}
            disabled={sedangMenganalisis}
            className="mt-0.5 h-4 w-4 shrink-0 accent-kobalt"
          />
          <span>
            Saya sudah menghapus data pribadi, dan paham teks ini diproses
            Google Gemini paket gratis
          </span>
        </label>
      </div>

      {pesanErrorApi && (
        <div
          role="alert"
          className="rounded-2xl border border-coba/45 bg-coba/12 p-4 text-xs leading-relaxed text-tinta"
        >
          <p className="font-semibold text-coba">Analisis belum berhasil</p>
          <p className="mt-0.5">{pesanErrorApi}</p>
          {kuotaHabis && (
            <button
              type="button"
              onClick={onLihatContoh}
              className="mt-2.5 rounded-full bg-kobalt px-4 py-1.5 font-semibold text-white dark:text-[#10162a]"
            >
              Lihat hasil dengan CV contoh
            </button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <span aria-live="polite" className="text-xs font-medium text-kobalt">
          {sedangMenganalisis
            ? "Mencocokkan pengalaman dengan posisi..."
            : sisaJedaDetik > 0
              ? `Tunggu ${sisaJedaDetik} detik sebelum mengirim analisis berikutnya.`
              : ""}
        </span>

        <button
          type="submit"
          disabled={!bolehKirim}
          className="tombol-kilau rounded-full bg-kobalt px-7 py-3 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kobalt disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#10162a]"
        >
          {sedangMenganalisis
            ? "Menganalisis..."
            : pesanErrorApi
              ? "Coba lagi"
              : "Analisis CV →"}
        </button>
      </div>
    </form>
  );
}