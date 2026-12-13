import { NextResponse } from "next/server";
import { z } from "zod";
import { samarkanDataPribadi } from "@/lib/redact";
import type { HasilAnalisis, StatusPelamar } from "@/lib/schema";
import { cariRentangBukti } from "@/lib/verify-evidence";

const RequestAnalisisSchema = z.object({
  teksCv: z.string().trim().min(200).max(15000),
  status: z.enum(["fresh_graduate", "berpengalaman"]),
  minat: z.string().trim().max(300).optional(),
  dewasa: z.literal(true),
  persetujuan: z.literal(true),
});

const OutputGeminiSchema = z.object({
  ringkasanProfil: z.string().min(10),
  skillTransfer: z
    .array(
      z.object({
        skill: z.string().min(1),
        dariPengalaman: z.string().min(1),
        cocokUntuk: z.array(z.string().min(1)).min(1),
      })
    )
    .default([]),
  posisi: z
    .array(
      z.object({
        nama: z.string().min(2),
        kategori: z.enum(["siap_dilamar", "bisa_dicoba", "perlu_skill"]),
        alasan: z.string().min(10),
        bukti: z.array(z.string().min(5)).min(1).max(3),
        skillKurang: z.array(z.string()).default([]),
        kataKunci: z.array(z.string().min(1)).min(1).max(6),
      })
    )
    .min(1)
    .max(5),
});

function bersihkanJsonMentah(teks: string): string {
  return teks
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function bersihkanToken(nilai: string | undefined): string {
  if (!nilai) return "";
  return nilai.replace(/[^a-zA-Z0-9._-]/g, "");
}

function buatUrlGemini(modelId: string): string {
  const host = "generativelanguage.googleapis.com";
  const jalur = ["v1beta", "models", modelId + ":generateContent"].join("/");
  return ("https://" + host + "/" + jalur).replace(/[^\x21-\x7E]/g, "");
}

export async function GET() {
  return NextResponse.json({
    status: "aktif",
    endpoint: "/api/analyze",
    apiKeyTerpasang: Boolean(bersihkanToken(process.env.GEMINI_API_KEY)),
  });
}

export async function POST(request: Request) {
  try {
    const apiKey = bersihkanToken(process.env.GEMINI_API_KEY);
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY belum terpasang di .env.local. Tambahkan API key lalu restart server.",
        },
        { status: 500 }
      );
    }

    const bodyMentah: unknown = await request.json().catch(() => null);
    const validasiInput = RequestAnalisisSchema.safeParse(bodyMentah);

    if (!validasiInput.success) {
      return NextResponse.json(
        {
          error:
            "Data CV atau persetujuan tidak valid. Pastikan panjang teks CV 200–15.000 karakter.",
        },
        { status: 400 }
      );
    }

    const { teksCv, status, minat } = validasiInput.data;
    const teksCvBersih = samarkanDataPribadi(teksCv);

    const labelStatus: Record<StatusPelamar, string> = {
      fresh_graduate: "Fresh Graduate (baru lulus / magang / organisasi)",
      berpengalaman: "Sudah pernah bekerja (penuh waktu / kontrak / freelance)",
    };

    const modelEnv = bersihkanToken(
      process.env.GEMINI_MODEL?.replace(/^models\//i, "")
    );
    const daftarModel = Array.from(
      new Set(
        [modelEnv, "gemini-3.5-flash-lite", "gemini-3.8-flash"].filter(Boolean)
      )
    );

    const promptSistem = [
      "Kamu adalah konsultan pemetaan karier berbasis bukti untuk pencari kerja di Indonesia.",
      "Analisis teks CV berikut secara objektif dan keluarkan HANYA JSON valid tanpa markdown.",
      "Aturan ketat anti-halusinasi:",
      "1. Rekomendasikan 3 sampai 5 posisi kerja yang realistis sesuai isi CV.",
      "2. Setiap posisi WAJIB menyertakan 1 sampai 3 kutipan kalimat/frasa PERSIS seperti tertulis di dalam teks CV pada field 'bukti'. Jangan mengubah kata atau tanda baca kutipan.",
      "3. Kategorikan setiap posisi menjadi salah satu dari: 'siap_dilamar', 'bisa_dicoba', atau 'perlu_skill'.",
      "4. Sertakan juga 'skillTransfer' untuk keterampilan dari pengalaman yang bisa dipakai lintas bidang.",
      "5. Gunakan bahasa Indonesia yang natural dan profesional.",
      'Format JSON wajib: {"ringkasanProfil":"string","skillTransfer":[{"skill":"string","dariPengalaman":"string","cocokUntuk":["string"]}],"posisi":[{"nama":"string","kategori":"siap_dilamar|bisa_dicoba|perlu_skill","alasan":"string","bukti":["kutipan persis dari CV"],"skillKurang":["string"],"kataKunci":["string"]}]}',
    ].join("\n");

    const promptPengguna = [
      "Status pelamar: " + labelStatus[status],
      minat ? "Minat atau bidang tujuan: " + minat : "",
      "Teks CV:",
      teksCvBersih,
    ]
      .filter(Boolean)
      .join("\n\n");

    let teksOutput = "";
    let statusTerakhir = 502;
    let detailTerakhir = "";

    for (const modelId of daftarModel) {
      const urlEndpoint = buatUrlGemini(modelId);

      const responsGemini = await fetch(urlEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: promptSistem }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: promptPengguna }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
          },
        }),
      });

      if (responsGemini.ok) {
        const dataGemini = (await responsGemini.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{ text?: string }>;
            };
          }>;
        };
        teksOutput = dataGemini.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        if (teksOutput) break;
      } else {
        statusTerakhir = responsGemini.status;
        detailTerakhir = await responsGemini.text().catch(() => "");
        console.error(
          "Gemini API Error (" + modelId + "):",
          statusTerakhir,
          detailTerakhir
        );
        if (statusTerakhir === 429) {
          return NextResponse.json(
            {
              kode: "RATE_LIMIT",
              error:
                "Batas permintaan paket gratis Google Gemini tercapai. Tunggu 30 detik lalu coba lagi.",
            },
            { status: 429 }
          );
        }
      }
    }

    if (!teksOutput) {
      return NextResponse.json(
        {
          error:
            "Gagal memanggil Gemini API (status " +
            statusTerakhir +
            "): " +
            (detailTerakhir || "Periksa API key dan kuota di Google AI Studio."),
        },
        { status: 502 }
      );
    }

    const jsonTerurai: unknown = JSON.parse(bersihkanJsonMentah(teksOutput));
    const hasilParsed = OutputGeminiSchema.safeParse(jsonTerurai);

    if (!hasilParsed.success) {
      return NextResponse.json(
        {
          error:
            "Format jawaban AI belum sesuai struktur yang dibutuhkan. Klik Coba lagi.",
        },
        { status: 502 }
      );
    }

    const posisiTerverifikasi = hasilParsed.data.posisi
      .map((pos) => {
        const buktiValid = pos.bukti.filter(
          (kutipan) => cariRentangBukti(teksCvBersih, kutipan) !== null
        );
        return {
          ...pos,
          bukti: buktiValid,
        };
      })
      .filter((pos) => pos.bukti.length > 0);

    if (posisiTerverifikasi.length === 0) {
      return NextResponse.json(
        {
          error:
            "Kutipan bukti dari AI belum cocok persis dengan teks CV. Klik Coba lagi untuk memindai ulang.",
        },
        { status: 422 }
      );
    }

    const hasilAkhir = {
      ringkasanProfil: hasilParsed.data.ringkasanProfil,
      skillTransfer: hasilParsed.data.skillTransfer,
      posisi: posisiTerverifikasi,
    } as unknown as HasilAnalisis;

    return NextResponse.json({ hasil: hasilAkhir });
  } catch (err) {
    console.error("Detail error /api/analyze:", err);
    const detailPesan =
      err instanceof Error
        ? err.message
        : "Terjadi kesalahan internal saat memproses analisis CV.";
    return NextResponse.json({ error: detailPesan }, { status: 500 });
  }
}