import { describe, expect, it } from "vitest";
import type { HasilAnalisis } from "../schema";
import {
  cariRentangBukti,
  verifikasiHasilAnalisis,
} from "../verify-evidence";

const CONTOH_CV = `PENGALAMAN
Staff Admin Penjualan
Mengelola pencatatan 80+ invoice penjualan mingguan
dan memantau status pembayaran piutang pelanggan.`;

describe("verifikasi bukti CV", () => {
  it("menemukan kutipan persis di dalam teks CV", () => {
    const rentang = cariRentangBukti(CONTOH_CV, "Staff Admin Penjualan");
    expect(rentang).not.toBeNull();
    expect(rentang?.teksAsli).toBe("Staff Admin Penjualan");
  });

  it("tetap menemukan kutipan meski terpotong baris baru atau spasi ganda", () => {
    const kutipanSatuBaris =
      "Mengelola pencatatan 80+ invoice penjualan mingguan dan memantau status pembayaran piutang pelanggan.";
    const rentang = cariRentangBukti(CONTOH_CV, kutipanSatuBaris);

    expect(rentang).not.toBeNull();
    expect(rentang?.teksAsli).toContain("80+ invoice");
    expect(rentang?.teksAsli).toContain("piutang pelanggan.");
  });

  it("membuang kutipan karangan dan menghapus posisi tanpa bukti valid", () => {
    const hasilMentah: HasilAnalisis = {
      ringkasanProfil: "Ringkasan uji.",
      skillTransfer: [],
      posisi: [
        {
          nama: "Sales Admin",
          kategori: "siap_dilamar",
          alasan: "Cocok dengan pengalaman invoice.",
          bukti: [
            "Mengelola pencatatan 80+ invoice penjualan mingguan",
            "Kalimat karangan AI yang tidak ada di CV",
          ],
          skillKurang: [],
          kataKunci: ["Sales Admin", "Billing Admin"],
        },
        {
          nama: "Software Engineer",
          kategori: "perlu_skill",
          alasan: "Karangan AI.",
          bukti: ["Mengembangkan aplikasi mobile dengan Flutter"],
          skillKurang: ["React"],
          kataKunci: ["Frontend Developer", "Software Engineer"],
        },
        {
          nama: "Admin Piutang",
          kategori: "siap_dilamar",
          alasan: "Terbiasa memantau piutang.",
          bukti: ["memantau status pembayaran piutang pelanggan."],
          skillKurang: [],
          kataKunci: ["AR Admin", "Finance Admin"],
        },
      ],
    };

    const { hasilValid, perluCobaUlang } = verifikasiHasilAnalisis(
      CONTOH_CV,
      hasilMentah
    );

    expect(hasilValid.posisi).toHaveLength(2);
    expect(hasilValid.posisi[0].bukti).toEqual([
      "Mengelola pencatatan 80+ invoice penjualan mingguan",
    ]);
    expect(perluCobaUlang).toBe(true);
  });
});