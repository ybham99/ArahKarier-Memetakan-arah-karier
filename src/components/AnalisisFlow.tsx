"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CV_CONTOH } from "@/data/samples/cv-contoh";
import type { HasilAnalisis, StatusPelamar } from "@/lib/schema";
import { HasilAnalisisView } from "./HasilAnalisisView";
import { ReviewForm } from "./ReviewForm";
import { UploadCv } from "./UploadCv";

type LangkahAnalisis = "upload" | "tinjau" | "hasil";
type IdContoh = "fresh-graduate" | "lintas-bidang";

function validasiIdContoh(nilai: string | null): IdContoh | null {
  if (nilai === "fresh-graduate" || nilai === "lintas-bidang") {
    return nilai;
  }
  return null;
}

function ambilTeksSampel(sampel: (typeof CV_CONTOH)[IdContoh]): string {
  const data = sampel as unknown as Record<string, unknown>;
  if (typeof data.teksCv === "string") return data.teksCv;
  if (typeof data.teks === "string") return data.teks;
  return "";
}

function AnalisisFlowIsi({
  contohDariUrl,
}: {
  contohDariUrl: IdContoh | null;
}) {
  const router = useRouter();

  const [langkah, setLangkah] = useState<LangkahAnalisis>(() =>
    contohDariUrl ? "hasil" : "upload"
  );
  const [contohAktifId, setContohAktifId] = useState<IdContoh | null>(
    () => contohDariUrl
  );
  const [teksCv, setTeksCv] = useState<string>(() =>
    contohDariUrl ? ambilTeksSampel(CV_CONTOH[contohDariUrl]) : ""
  );
  const [hasil, setHasil] = useState<HasilAnalisis | null>(() =>
    contohDariUrl ? CV_CONTOH[contohDariUrl].hasil : null
  );

  const [sedangMenganalisis, setSedangMenganalisis] = useState(false);
  const [pesanErrorApi, setPesanErrorApi] = useState<string | null>(null);
  const [kuotaHabis, setKuotaHabis] = useState(false);
  const [sisaJedaDetik, setSisaJedaDetik] = useState(0);

  useEffect(() => {
    try {
      window.sessionStorage.removeItem("arahkarier_sesi");
      window.sessionStorage.removeItem("arahkarier_contoh");
      window.sessionStorage.removeItem("arahkarier_hasil");
    } catch {}
  }, []);

  useEffect(() => {
    if (sisaJedaDetik <= 0) return;
    const timer = window.setInterval(() => {
      setSisaJedaDetik((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sisaJedaDetik]);

  const handleSelesaiEkstrak = (teksTersamarkan: string) => {
    setContohAktifId(null);
    setHasil(null);
    setPesanErrorApi(null);
    setKuotaHabis(false);
    setTeksCv(teksTersamarkan);
    setLangkah("tinjau");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePilihContoh = (id: IdContoh) => {
    const sampel = CV_CONTOH[id];
    setContohAktifId(id);
    setTeksCv(ambilTeksSampel(sampel));
    setHasil(sampel.hasil);
    setPesanErrorApi(null);
    setKuotaHabis(false);
    setLangkah("hasil");
    router.replace(`/analisis?contoh=${id}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setContohAktifId(null);
    setTeksCv("");
    setHasil(null);
    setPesanErrorApi(null);
    setKuotaHabis(false);
    setLangkah("upload");
    if (contohDariUrl) {
      router.replace("/analisis", { scroll: false });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleKirimAnalisis = async (data: {
    teksCv: string;
    status: StatusPelamar;
    minat?: string;
    dewasa: true;
    persetujuan: true;
  }) => {
    setSedangMenganalisis(true);
    setPesanErrorApi(null);
    setKuotaHabis(false);

    try {
      const respons = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const teksMentahRespons = await respons.text();
      let payload: {
        hasil?: HasilAnalisis;
        error?: string;
        pesan?: string;
        message?: string;
        kode?: string;
      } = {};

      try {
        payload = JSON.parse(teksMentahRespons) as typeof payload;
      } catch {}

      if (!respons.ok || !payload.hasil) {
        if (respons.status === 429 || payload.kode === "RATE_LIMIT") {
          setKuotaHabis(true);
          setSisaJedaDetik(30);
        }
        const pesanDariServer =
          payload.error ?? payload.pesan ?? payload.message;
        throw new Error(
          pesanDariServer ??
            `Server mengembalikan status ${respons.status}. Periksa terminal atau konfigurasi API Gemini.`
        );
      }

      setContohAktifId(null);
      setHasil(payload.hasil);
      setLangkah("hasil");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      const pesan =
        err instanceof Error
          ? err.message
          : "Gagal menghubungi server analisis.";
      setPesanErrorApi(pesan);
    } finally {
      setSedangMenganalisis(false);
    }
  };

  if (langkah === "hasil" && hasil) {
    const sampelAktif = contohAktifId ? CV_CONTOH[contohAktifId] : null;
    return (
      <div className="animasi-masuk-halus">
        <HasilAnalisisView
          teksCv={teksCv}
          hasil={hasil}
          isContoh={Boolean(sampelAktif)}
          labelContoh={sampelAktif?.namaPersona}
          onReset={handleReset}
          onGantiContoh={handlePilihContoh}
          contohAktifId={contohAktifId ?? undefined}
        />
      </div>
    );
  }

  if (langkah === "tinjau") {
    return (
      <div className="animasi-masuk-halus">
        <ReviewForm
          teksCv={teksCv}
          onUbahTeksCv={setTeksCv}
          onKembali={() => {
            setPesanErrorApi(null);
            setLangkah("upload");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onKirimAnalisis={handleKirimAnalisis}
          sedangMenganalisis={sedangMenganalisis}
          pesanErrorApi={pesanErrorApi}
          kuotaHabis={kuotaHabis}
          onLihatContoh={() => handlePilihContoh("lintas-bidang")}
          sisaJedaDetik={sisaJedaDetik}
        />
      </div>
    );
  }

  return (
    <div className="animasi-masuk-halus">
      <UploadCv
        onSelesaiEkstrak={handleSelesaiEkstrak}
        onPilihContoh={handlePilihContoh}
      />
    </div>
  );
}

export function AnalisisFlow() {
  const searchParams = useSearchParams();
  const contohDariUrl = validasiIdContoh(searchParams.get("contoh"));

  return (
    <AnalisisFlowIsi
      key={contohDariUrl ?? "upload"}
      contohDariUrl={contohDariUrl}
    />
  );
}