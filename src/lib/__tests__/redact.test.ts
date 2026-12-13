import { describe, expect, it } from "vitest";
import { samarkanDataPribadi } from "../redact";

describe("samarkanDataPribadi", () => {
  it("menyamarkan format nomor HP 08xx dan +62 menjadi [telepon]", () => {
    const input =
      "Hubungi 081234567890 atau 0812-3456-7890 dan WA +62 813-9876-5432 atau 6285711223344.";
    const output = samarkanDataPribadi(input);

    expect(output).toBe(
      "Hubungi [telepon] atau [telepon] dan WA [telepon] atau [telepon]."
    );
  });

  it("menyamarkan alamat email menjadi [email]", () => {
    const input = "Email: rani.putri2026@gmail.com | cadangan: admin@kampus.ac.id";
    const output = samarkanDataPribadi(input);

    expect(output).toBe("Email: [email] | cadangan: [email]");
  });

  it("menyamarkan NIK 16 digit menjadi [nik]", () => {
    const input = "NIK KTP: 3273012610040001 terdaftar di Bandung.";
    const output = samarkanDataPribadi(input);

    expect(output).toBe("NIK KTP: [nik] terdaftar di Bandung.");
  });

  it("menyamarkan URL portofolio dan profil menjadi [url]", () => {
    const input =
      "Portofolio: https://dimas-karya.vercel.app dan linkedin.com/in/dimas-pratama atau www.behance.net/dimas";
    const output = samarkanDataPribadi(input);

    expect(output).toBe(
      "Portofolio: [url] dan [url] atau [url]"
    );
  });

  it("mempertahankan rentang tahun tetap utuh", () => {
    const input =
      "Kasir (2019 2023), Admin Penjualan (2023 - 2026), Kuliah 2015–2019.";
    const output = samarkanDataPribadi(input);

    expect(output).toBe(input);
  });
});