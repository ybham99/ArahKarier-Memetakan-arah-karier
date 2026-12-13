import { z } from "zod";

export const StatusPelamarSchema = z.enum(["fresh_graduate", "berpengalaman"]);
export type StatusPelamar = z.infer<typeof StatusPelamarSchema>;

export const KategoriPosisiSchema = z.enum([
  "siap_dilamar",
  "bisa_dicoba",
  "perlu_skill",
]);
export type KategoriPosisi = z.infer<typeof KategoriPosisiSchema>;

export const AnalyzeRequestSchema = z.object({
  teksCv: z
    .string()
    .min(200, "Teks CV minimal 200 karakter.")
    .max(15000, "Teks CV maksimal 15.000 karakter."),
  status: StatusPelamarSchema,
  minat: z.string().max(300, "Minat maksimal 300 karakter.").optional(),
  dewasa: z.literal(true),
  persetujuan: z.literal(true),
});
export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;

export const PosisiSchema = z.object({
  nama: z.string().min(1),
  kategori: KategoriPosisiSchema,
  alasan: z.string().min(1),
  bukti: z.array(z.string().min(1)).min(1).max(3),
  skillKurang: z.array(z.string()).max(5),
  kataKunci: z.array(z.string().min(1)).min(2).max(5),
});
export type Posisi = z.infer<typeof PosisiSchema>;

export const SkillTransferSchema = z.object({
  skill: z.string().min(1),
  asalPengalaman: z.string().min(1),
  bisaDipakaiDi: z.array(z.string().min(1)).min(1),
});
export type SkillTransfer = z.infer<typeof SkillTransferSchema>;

export const HasilAnalisisSchema = z.object({
  ringkasanProfil: z.string().min(1),
  skillTransfer: z.array(SkillTransferSchema),
  posisi: z.array(PosisiSchema).min(3).max(5),
});
export type HasilAnalisis = z.infer<typeof HasilAnalisisSchema>;

export interface SampelCv {
  id: "fresh-graduate" | "lintas-bidang";
  namaPersona: string;
  label: string;
  ringkasanSingkat: string;
  status: StatusPelamar;
  teksCv: string;
  hasil: HasilAnalisis;
}