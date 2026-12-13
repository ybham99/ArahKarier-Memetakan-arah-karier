const JUDUL_BAGIAN_CV = [
  "RINGKASAN",
  "TENTANG SAYA",
  "PROFIL",
  "PENGALAMAN KERJA",
  "PENGALAMAN MAGANG",
  "PENGALAMAN ORGANISASI",
  "PENGALAMAN",
  "ORGANISASI",
  "PENDIDIKAN",
  "KEAHLIAN",
  "KETERAMPILAN",
  "SKILL",
  "SKILLS",
  "KONTAK",
  "SERTIFIKASI",
  "PELATIHAN",
  "PROYEK",
  "PRESTASI",
  "HOBI",
  "BAHASA",
  "SUMMARY",
  "EXPERIENCE",
  "EDUCATION",
  "PROJECTS",
];

export function rapikanTeksCv(teksMentah: string): string {
  let teks = teksMentah.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  teks = teks.replace(/[\u00A0\t]+/g, " ");

  teks = teks.replace(/([a-z]{3,})([A-Z]{3,}(?:\s+[A-Z]{2,})+)/g, "$1\n\n$2");

  teks = teks.replace(/([A-Z]{2,})(?=[A-Z][a-z]{2,})/g, "$1\n\n");

  teks = teks.replace(/\s*[•●▪◦‣]\s*/g, "\n• ");

  for (const judul of JUDUL_BAGIAN_CV) {
    const pola = new RegExp(`(^|\\n)\\s*(${judul})\\s*:?\\s*(?=\\n|$)`, "gi");
    teks = teks.replace(pola, (_match, awal, namaBagian) => {
      return `${awal}\n${namaBagian.toUpperCase()}\n`;
    });
  }

  const barisAwal = teks
    .split("\n")
    .map((b) => b.replace(/\s{2,}/g, " ").trim());

  const barisGabung: string[] = [];

  for (let i = 0; i < barisAwal.length; i++) {
    const baris = barisAwal[i];

    if (!baris) {
      if (barisGabung[barisGabung.length - 1] !== "") {
        barisGabung.push("");
      }
      continue;
    }

    const sebelumnya = barisGabung[barisGabung.length - 1];
    const adalahJudul =
      baris === baris.toUpperCase() &&
      /[A-Z]/.test(baris) &&
      baris.length <= 45;
    const adalahPoin = /^([-•*]|\d+[.)])\s+/.test(baris);
    const sebelumnyaJudul =
      Boolean(sebelumnya) &&
      sebelumnya === sebelumnya.toUpperCase() &&
      /[A-Z]/.test(sebelumnya) &&
      sebelumnya.length <= 45;

    const lanjutKalimatTerpotong =
      Boolean(sebelumnya) &&
      sebelumnya !== "" &&
      !sebelumnyaJudul &&
      !adalahJudul &&
      !adalahPoin &&
      !/[.!?:]$/.test(sebelumnya) &&
      /^[a-z]/.test(baris);

    if (lanjutKalimatTerpotong) {
      barisGabung[barisGabung.length - 1] = `${sebelumnya} ${baris}`;
    } else {
      barisGabung.push(baris);
    }
  }

  return barisGabung
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}