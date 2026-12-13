import { rapikanTeksCv } from "./rapikan-teks";

export const BATAS_UKURAN_PDF_BYTE = 5 * 1024 * 1024;
export const BATAS_HALAMAN_PDF = 5;
export const MINIMAL_KARAKTER_CV = 200;

export async function ekstrakTeksPdf(file: File): Promise<string> {
  const adalahPdf =
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf");

  if (!adalahPdf) {
    throw new Error("Format file harus berupa dokumen PDF.");
  }

  if (file.size > BATAS_UKURAN_PDF_BYTE) {
    throw new Error("Ukuran file PDF maksimal 5 MB.");
  }

  const { getDocumentProxy, extractText } = await import("unpdf");

  let teksMentah = "";
  try {
    const buffer = await file.arrayBuffer();
    const pdf = await getDocumentProxy(new Uint8Array(buffer));

    if (pdf.numPages > BATAS_HALAMAN_PDF) {
      throw new Error(
        "PDF melebihi batas maksimal 5 halaman. Potong CV menjadi maksimal 5 halaman."
      );
    }

    const hasil = await extractText(pdf, { mergePages: true });
    teksMentah = Array.isArray(hasil.text)
      ? hasil.text.join("\n")
      : hasil.text;
  } catch (err) {
    if (err instanceof Error && err.message.includes("batas maksimal")) {
      throw err;
    }
    throw new Error(
      "File PDF tidak dapat dibaca. Pastikan file tidak rusak atau terkunci kata sandi."
    );
  }

  const teksBersih = rapikanTeksCv(teksMentah);
  if (teksBersih.length < MINIMAL_KARAKTER_CV) {
    throw new Error(
      "PDF ini sepertinya berupa gambar. Ekspor ulang dari Word atau Canva sebagai PDF teks, atau tempel isi CV di sini."
    );
  }

  return teksBersih;
}