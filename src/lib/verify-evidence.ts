import type { HasilAnalisis, Posisi } from "./schema";

export interface RentangBukti {
  start: number;
  end: number;
  teksAsli: string;
}

/**
 * Mencari posisi indeks awal dan akhir dari kutipan di dalam teksCv.
 * Toleran terhadap perbedaan spasi ganda atau baris baru (\n) hasil ekstraksi PDF,
 * namun tetap memetakan indeks tepat pada teksCv asli.
 */
export function cariRentangBukti(
  teksCv: string,
  kutipan: string
): RentangBukti | null {
  const normQuote = kutipan.trim().replace(/\s+/g, " ").toLowerCase();
  if (normQuote.length < 4) return null;

  const normChars: string[] = [];
  const origIndices: number[] = [];
  let inWhitespace = true;

  for (let i = 0; i < teksCv.length; i++) {
    const ch = teksCv[i];
    if (/\s/.test(ch)) {
      if (!inWhitespace) {
        normChars.push(" ");
        origIndices.push(i);
        inWhitespace = true;
      }
    } else {
      normChars.push(ch.toLowerCase());
      origIndices.push(i);
      inWhitespace = false;
    }
  }

  if (normChars[normChars.length - 1] === " ") {
    normChars.pop();
    origIndices.pop();
  }

  const normText = normChars.join("");
  const foundIdx = normText.indexOf(normQuote);
  if (foundIdx === -1) return null;

  const start = origIndices[foundIdx];
  const lastNormIdx = foundIdx + normQuote.length - 1;
  const end = origIndices[lastNormIdx] + 1;

  return {
    start,
    end,
    teksAsli: teksCv.slice(start, end),
  };
}

/**
 * Mengumpulkan semua rentang sorotan dari daftar kutipan dan menggabungkan
 * rentang yang saling tumpang tindih agar aman dirender di React.
 */
export function cariSemuaRentangBukti(
  teksCv: string,
  daftarBukti: string[]
): RentangBukti[] {
  const mentah = daftarBukti
    .map((b) => cariRentangBukti(teksCv, b))
    .filter((item): item is RentangBukti => item !== null)
    .sort((a, b) => a.start - b.start);

  if (mentah.length === 0) return [];

  const gabungan: RentangBukti[] = [mentah[0]];
  for (let i = 1; i < mentah.length; i++) {
    const prev = gabungan[gabungan.length - 1];
    const curr = mentah[i];
    if (curr.start <= prev.end) {
      prev.end = Math.max(prev.end, curr.end);
      prev.teksAsli = teksCv.slice(prev.start, prev.end);
    } else {
      gabungan.push({ ...curr });
    }
  }

  return gabungan;
}

/**
 * Memvalidasi hasil AI di server: membuang kutipan karangan dan menghapus
 * rekomendasi posisi yang tidak memiliki satu pun bukti valid di teks CV.
 */
export function verifikasiHasilAnalisis(
  teksCv: string,
  hasil: HasilAnalisis
): { hasilValid: HasilAnalisis; perluCobaUlang: boolean } {
  const posisiValid: Posisi[] = [];

  for (const item of hasil.posisi) {
    const buktiValid = item.bukti.filter(
      (kutipan) => cariRentangBukti(teksCv, kutipan) !== null
    );

    if (buktiValid.length > 0) {
      posisiValid.push({
        ...item,
        bukti: buktiValid,
      });
    }
  }

  return {
    hasilValid: {
      ...hasil,
      posisi: posisiValid,
    },
    perluCobaUlang: posisiValid.length < 3,
  };
}