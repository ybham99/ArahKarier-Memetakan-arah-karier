import "server-only";

import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { buatPromptAnalisis, INSTRUKSI_SISTEM } from "./prompt";
import {
  HasilAnalisisSchema,
  type AnalyzeRequest,
  type HasilAnalisis,
} from "./schema";
import { verifikasiHasilAnalisis } from "./verify-evidence";

const BATAS_TUNGGU_MS = 45_000;

export class AnalisisError extends Error {
  readonly kode: string;
  readonly status: number;

  constructor(kode: string, pesan: string, status: number) {
    super(pesan);
    this.kode = kode;
    this.status = status;
  }
}

function petakanErrorGemini(err: unknown): AnalisisError {
  if (err instanceof AnalisisError) {
    return err;
  }

  if (err instanceof Error) {
    const pesanKecil = err.message.toLowerCase();
    if (
      err.name === "AbortError" ||
      pesanKecil.includes("abort") ||
      pesanKecil.includes("timeout")
    ) {
      return new AnalisisError(
        "TIMEOUT",
        "Waktu analisis melebihi 45 detik. Silakan coba lagi.",
        504
      );
    }

    if (
      pesanKecil.includes("429") ||
      pesanKecil.includes("quota") ||
      pesanKecil.includes("resource_exhausted") ||
      pesanKecil.includes("rate limit")
    ) {
      return new AnalisisError(
        "KUOTA_HABIS",
        "Kuota gratis sedang habis. Coba lagi nanti, atau lihat hasil contoh.",
        429
      );
    }
  }

  return new AnalisisError(
    "AI_GAGAL",
    "Analisis gagal diproses. Coba lagi.",
    502
  );
}

async function panggilSekali(
  ai: GoogleGenAI,
  model: string,
  input: AnalyzeRequest,
  signal: AbortSignal
): Promise<HasilAnalisis | null> {
  const response = await ai.models.generateContent({
    model,
    contents: buatPromptAnalisis(input),
    config: {
      systemInstruction: INSTRUKSI_SISTEM,
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(HasilAnalisisSchema),
      temperature: 0.2,
      abortSignal: signal,
    },
  });

  const teksJson = response.text?.trim();
  if (!teksJson) {
    return null;
  }

  let dataMentah: unknown;
  try {
    dataMentah = JSON.parse(teksJson);
  } catch {
    return null;
  }

  const tervalidasi = HasilAnalisisSchema.safeParse(dataMentah);
  if (!tervalidasi.success) {
    return null;
  }

  return tervalidasi.data;
}

export async function analisisCv(
  input: AnalyzeRequest
): Promise<HasilAnalisis> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new AnalisisError(
      "AI_GAGAL",
      "Konfigurasi server belum lengkap.",
      502
    );
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const ai = new GoogleGenAI({ apiKey });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), BATAS_TUNGGU_MS);

  try {
    let kandidatTerbaik: HasilAnalisis | null = null;

    for (let percobaan = 0; percobaan < 2; percobaan++) {
      const hasilMentah = await panggilSekali(
        ai,
        model,
        input,
        controller.signal
      );

      if (!hasilMentah) {
        continue;
      }

      const { hasilValid, perluCobaUlang } = verifikasiHasilAnalisis(
        input.teksCv,
        hasilMentah
      );

      if (
        !kandidatTerbaik ||
        hasilValid.posisi.length > kandidatTerbaik.posisi.length
      ) {
        kandidatTerbaik = hasilValid;
      }

      if (!perluCobaUlang) {
        return hasilValid;
      }
    }

    if (kandidatTerbaik && kandidatTerbaik.posisi.length > 0) {
      return kandidatTerbaik;
    }

    throw new AnalisisError(
      "AI_GAGAL",
      "Respons AI tidak memiliki bukti yang cocok dengan isi CV. Coba lagi.",
      502
    );
  } catch (err) {
    throw petakanErrorGemini(err);
  } finally {
    clearTimeout(timer);
  }
}