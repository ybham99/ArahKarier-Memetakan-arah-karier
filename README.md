<div align="center">

# ArahKarier

**Pemetaan Karier Berbasis Bukti Nyata dari Isi CV Kamu**

[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-17213a?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-2f4be0?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Editorial%20UI-12805c?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini%20API-6b4fb8?style=flat-square&logo=googlegemini&logoColor=white)](https://ai.google.dev/)

[Demo Langsung](https://arahkarier.vercel.app) · [Coba CV Contoh](https://arahkarier.vercel.app/analisis?contoh=fresh-graduate) · [Tentang Proyek](https://arahkarier.vercel.app/tentang)

</div>

---

## Ringkasan Proyek

**ArahKarier** adalah aplikasi web interaktif yang membantu pencari kerja—baik *fresh graduate* maupun pekerja berpengalaman yang ingin berpindah bidang—menerjemahkan riwayat pengalaman di CV menjadi daftar posisi kerja yang realistis dan terukur.

Berbeda dari pemindai CV konvensional yang hanya memberikan skor generik, ArahKarier menerapkan **verifikasi kutipan bukti (*anti-hallucination*)**: setiap rekomendasi posisi wajib merujuk pada kalimat atau frasa yang benar-benar tertulis di dokumen CV pengguna, lengkap dengan penyorot stabilo otomatis pada lembar CV.

---

## Fitur Utama

* **Ekstraksi PDF 100% di Browser (`unpdf`)** — Pembacaan file CV berformat PDF (maksimal 5 MB & 5 halaman) diproses langsung di perangkat pengguna tanpa mengunggah berkas mentah ke server.
* **Penyamaran Data Pribadi Otomatis (*Client & Server Redaction*)** — Alamat email, nomor telepon, NIK, dan tautan kontak otomatis disamarkan sebelum analisis AI dijalankan untuk menjaga privasi pengguna.
* **Validasi Kutipan Bukti Anti-Halusinasi** — Server mencocokkan ulang setiap kutipan bukti dari AI terhadap teks CV asli; rekomendasi tanpa bukti valid otomatis disaring.
* **Statistik & Visualisasi Kecocokan Karier** — Dilengkapi diagram donat distribusi kesiapan melamar, grafik batang indeks kecocokan per posisi yang terhubung ke sorotan dokumen CV, pemetaan *skill gap*, dan alur *transferable skills*.
* **Eksplorasi CV Contoh Tanpa Unggah** — Tersedia studi kasus bawaan untuk *Fresh Graduate* dan *Lintas Bidang* agar pengunjung dapat langsung mencoba alur pemetaan karier.
* **Ekspor Laporan Markdown (`.md`)** — Hasil analisis, statistik kesiapan, kutipan bukti, dan kata kunci lowongan dapat diunduh sebagai dokumen `.md` siap pakai.
* **Antarmuka Editorial Responsif** — Mendukung mode terang/gelap otomatis, animasi *intro splash screen*, transisi halaman mulus, dan tata letak adaptif untuk desktop maupun perangkat mobile.

---

## Arsitektur & Teknologi

| Lapisan | Teknologi | Peran |
| :--- | :--- | :--- |
| **Framework & Routing** | Next.js (App Router) & React | Rendering halaman, navigasi tertransisi, dan API route backend |
| **Bahasa & Validasi** | TypeScript & Zod | Keamanan tipe end-to-end serta validasi ketat skema request/response AI |
| **Antarmuka & Styling** | Tailwind CSS | Sistem desain editorial (*Kertas, Tinta, Kobalt, Stabilo*) responsif |
| **Pemrosesan Dokumen** | `unpdf` | Ekstraksi teks PDF lokal di sisi peramban |
| **Kecerdasan Buatan** | Google Gemini API | Analisis profil, pemetaan *transferable skills*, dan ekstraksi bukti |

---

## Struktur Direktori

```text
arahkarier/
├── public/
│   └── profil.jpg
├── src/
│   ├── app/
│   │   ├── analisis/
│   │   ├── api/analyze/
│   │   ├── privasi/
│   │   ├── tentang/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── CvViewer.tsx
│   │   ├── HasilAnalisisView.tsx
│   │   ├── IntroSplashScreen.tsx
│   │   ├── IsometricCareerScrollytelling.tsx
│   │   ├── LandingNavbar.tsx
│   │   ├── LandingShowcase.tsx
│   │   ├── PageTransition.tsx
│   │   ├── PositionList.tsx
│   │   ├── ProfilSosial.tsx
│   │   ├── RevealOnScroll.tsx
│   │   └── StatistikKarierPanel.tsx
│   └── lib/
│       ├── redact.ts
│       ├── schema.ts
│       └── verify-evidence.ts
├── .gitignore
├── package.json
└── README.md