const NEGARA_DIBATASI = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "CH",
  "GB",
  "UK",
]);

const JENDELA_WAKTU_MS = 10 * 60 * 1000;
const MAKSIMAL_PERMINTAAN = 5;

const riwayatIp = new Map<string, number[]>();

export function apakahWilayahDibatasi(kodeNegara: string | null): boolean {
  if (!kodeNegara) return false;
  return NEGARA_DIBATASI.has(kodeNegara.trim().toUpperCase());
}

export function cekBatasPermintaan(ip: string): boolean {
  const sekarang = Date.now();
  const batasAwal = sekarang - JENDELA_WAKTU_MS;

  if (riwayatIp.size > 1000) {
    for (const [kunci, daftarWaktu] of riwayatIp.entries()) {
      const aktif = daftarWaktu.filter((t) => t > batasAwal);
      if (aktif.length === 0) {
        riwayatIp.delete(kunci);
      } else {
        riwayatIp.set(kunci, aktif);
      }
    }
  }

  const catatanLama = riwayatIp.get(ip) ?? [];
  const catatanValid = catatanLama.filter((t) => t > batasAwal);

  if (catatanValid.length >= MAKSIMAL_PERMINTAAN) {
    riwayatIp.set(ip, catatanValid);
    return false;
  }

  catatanValid.push(sekarang);
  riwayatIp.set(ip, catatanValid);
  return true;
}