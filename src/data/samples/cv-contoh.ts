import type { SampelCv } from "@/lib/schema";

export const CV_CONTOH: Record<SampelCv["id"], SampelCv> = {
  "fresh-graduate": {
    id: "fresh-graduate",
    namaPersona: "Rani — Fresh Graduate Manajemen",
    label: "CV Contoh 1: Fresh Graduate",
    ringkasanSingkat: "Pengalaman magang operasional, panitia kampus, dan proyek data.",
    status: "fresh_graduate",
    teksCv: `RANI [NAMA DISEMBUNYIKAN]
Bandung | [email] | [telepon] | [url]

RINGKASAN
Lulusan baru S1 Manajemen dengan pengalaman magang operasional, kepanitiaan kampus, dan proyek analisis data sederhana menggunakan Excel. Terbiasa menyusun laporan rutin dan berkoordinasi lintas divisi.

PENGALAMAN MAGANG
Asisten Operasional & Admin Magang — PT Nusantara Logistik (Feb 2026 – Mei 2026)
- Merekap 120+ data pengiriman harian menggunakan Microsoft Excel (VLOOKUP dan Pivot Table) dengan tingkat akurasi tinggi.
- Berkoordinasi dengan tim gudang dan kurir untuk memastikan jadwal distribusi sesuai tenggat waktu.
- Menyusun laporan evaluasi mingguan keterlambatan paket untuk supervisor operasional.

ORGANISASI & PROYEK KULIAH
Ketua Divisi Acara — Seminar Nasional Kewirausahaan Kampus (2025)
- Memimpin 12 anggota panitia dan mengelola linimasa persiapan acara untuk 250 peserta.
- Menyusun anggaran kegiatan sebesar Rp18.000.000 serta negosiasi dengan 4 vendor konsumsi dan perlengkapan.

Proyek Tugas Akhir: Analisis Kepuasan Pelanggan UMKM Kopi (2026)
- Mengumpulkan dan membersihkan data kuesioner dari 150 responden menggunakan Google Sheets.
- Membuat ringkasan temuan dan rekomendasi perbaikan layanan dalam bentuk presentasi.

KETERAMPILAN
Microsoft Excel (Pivot Table, VLOOKUP), Google Workspace, Administrasi Dokumen, Koordinasi Tim, Komunikasi Publik, Dasar SQL.`,
    hasil: {
      ringkasanProfil:
        "Lulusan baru dengan kombinasi kuat antara ketelitian administrasi berbasis spreadsheet, koordinasi operasional harian, dan pengelolaan proyek skala kampus.",
      skillTransfer: [
        {
          skill: "Pengolahan & Pembersihan Data Spreadsheet",
          asalPengalaman: "Magang logistik dan proyek survei 150 responden",
          bisaDipakaiDi: [
            "Operations Admin",
            "Junior Data Analyst",
            "Marketplace Operations",
          ],
        },
        {
          skill: "Koordinasi Jadwal & Lintas Tim",
          asalPengalaman: "Ketua divisi acara seminar dan koordinasi tim gudang",
          bisaDipakaiDi: ["Project Coordinator", "Event Operations", "Supply Chain Admin"],
        },
      ],
      posisi: [
        {
          nama: "Staff Administrasi Operasional",
          kategori: "siap_dilamar",
          alasan:
            "Sudah terbiasa mengelola ratusan data harian di Excel dan menyusun laporan evaluasi rutin untuk tim operasional.",
          bukti: [
            "Merekap 120+ data pengiriman harian menggunakan Microsoft Excel (VLOOKUP dan Pivot Table) dengan tingkat akurasi tinggi.",
            "Menyusun laporan evaluasi mingguan keterlambatan paket untuk supervisor operasional.",
          ],
          skillKurang: ["Sistem ERP dasar (SAP/Odoo)", "Pembuatan SOP dokumen"],
          kataKunci: [
            "Admin Operasional",
            "Operations Admin",
            "Staff Administrasi",
            "Logistics Admin",
          ],
        },
        {
          nama: "Junior Data & Reporting Analyst",
          kategori: "siap_dilamar",
          alasan:
            "Memiliki dasar pembersihan data survei, penggunaan rumus analisis Excel, dan penyajian temuan dalam bentuk presentasi.",
          bukti: [
            "Mengumpulkan dan membersihkan data kuesioner dari 150 responden menggunakan Google Sheets.",
            "Membuat ringkasan temuan dan rekomendasi perbaikan layanan dalam bentuk presentasi.",
          ],
          skillKurang: ["Query SQL menengah", "Visualisasi dashboard (Looker Studio/Power BI)"],
          kataKunci: [
            "Junior Data Analyst",
            "Reporting Analyst",
            "Data Entry & Analyst",
          ],
        },
        {
          nama: "Project Coordinator (Entry-Level)",
          kategori: "bisa_dicoba",
          alasan:
            "Pengalaman memimpin panitia beranggotakan 12 orang dan menjaga tenggat distribusi sangat relevan untuk koordinasi proyek junior.",
          bukti: [
            "Memimpin 12 anggota panitia dan mengelola linimasa persiapan acara untuk 250 peserta.",
            "Berkoordinasi dengan tim gudang dan kurir untuk memastikan jadwal distribusi sesuai tenggat waktu.",
          ],
          skillKurang: ["Alat manajemen proyek (Trello/Jira/Asana)", "Pelaporan risiko proyek"],
          kataKunci: [
            "Project Coordinator",
            "Project Admin",
            "Management Trainee Operations",
          ],
        },
        {
          nama: "Procurement & Vendor Support",
          kategori: "perlu_skill",
          alasan:
            "Pernah menyusun anggaran acara dan bernegosiasi langsung dengan vendor, namun masih perlu pendalaman proses pengadaan perusahaan.",
          bukti: [
            "Menyusun anggaran kegiatan sebesar Rp18.000.000 serta negosiasi dengan 4 vendor konsumsi dan perlengkapan.",
          ],
          skillKurang: [
            "Administrasi Purchase Order (PO)",
            "Evaluasi SLA vendor",
            "Negosiasi kontrak pengadaan",
          ],
          kataKunci: [
            "Procurement Admin",
            "Purchasing Staff",
            "Vendor Management",
          ],
        },
      ],
    },
  },

  "lintas-bidang": {
    id: "lintas-bidang",
    namaPersona: "Dimas — 3 Tahun Pengalaman Lintas Bidang",
    label: "CV Contoh 2: Lintas Bidang (Kasir, Admin, Desain)",
    ringkasanSingkat: "Pengalaman campur di ritel, admin invoice, dan freelance desain grafis.",
    status: "berpengalaman",
    teksCv: `DIMAS [NAMA DISEMBUNYIKAN]
Jakarta | [email] | [telepon] | [url]

RINGKASAN
Profesional dengan 3 tahun pengalaman kerja di bidang ritel, administrasi penjualan, dan desain grafis lepas. Terbiasa menghadapi pelanggan secara langsung, mengelola stok serta invoice, dan membuat materi promosi digital.

PENGALAMAN KERJA
Staff Administrasi Penjualan — CV Mitra Makmur Distribusi (2024 – 2026)
- Mengelola pencatatan 80+ invoice penjualan mingguan dan memantau status pembayaran piutang pelanggan.
- Menangani keluhan serta pertanyaan pesanan dari toko mitra melalui WhatsApp Business dan telepon.
- Membantu tim sales menyiapkan katalog produk bulanan dan rekap target penjualan.

Desainer Grafis Lepas (Freelance) — Mandiri (2023 – 2026)
- Membuat lebih dari 60 desain konten media sosial, poster promo, dan kemasan untuk 15 klien UMKM.
- Berdiskusi langsung dengan klien untuk menerjemahkan kebutuhan promosi menjadi visual yang siap tayang.

Kasir & Pramuniaga — Swalayan Sejahtera (2023 – 2024)
- Melayani rata-rata 60+ transaksi pelanggan per hari dengan selisih kas nol saat tutup shift.
- Melakukan pengecekan stok rak harian dan membantu penataan display produk promo.

KETERAMPILAN
Administrasi Invoice, Layanan Pelanggan, Microsoft Excel, Canva, Adobe Illustrator, Figma Dasar, Manajemen Stok, Komunikasi Klien.`,
    hasil: {
      ringkasanProfil:
        "Kandidat adaptif dengan rekam jejak 3 tahun menangani pelanggan secara langsung, ketelitian transaksi dan invoice, serta produksi materi visual promosi untuk kebutuhan bisnis.",
      skillTransfer: [
        {
          skill: "Komunikasi Pelanggan & Penanganan Keluhan",
          asalPengalaman: "Kasir ritel harian dan admin pesanan mitra B2B",
          bisaDipakaiDi: [
            "Customer Success",
            "Account Executive Support",
            "Customer Service Specialist",
          ],
        },
        {
          skill: "Penerjemahan Kebutuhan Klien ke Materi Visual",
          asalPengalaman: "Freelance desain untuk 15 klien UMKM dan pembuatan katalog sales",
          bisaDipakaiDi: [
            "Social Media Specialist",
            "Marketing Coordinator",
            "Creative Admin",
          ],
        },
      ],
      posisi: [
        {
          nama: "Sales Admin & Account Coordinator",
          kategori: "siap_dilamar",
          alasan:
            "Memiliki pengalaman langsung mengelola puluhan invoice mingguan, memantau piutang, dan mendukung kebutuhan katalog tim penjualan.",
          bukti: [
            "Mengelola pencatatan 80+ invoice penjualan mingguan dan memantau status pembayaran piutang pelanggan.",
            "Membantu tim sales menyiapkan katalog produk bulanan dan rekap target penjualan.",
          ],
          skillKurang: ["Penggunaan CRM (HubSpot/Salesforce)", "Forecasting penjualan dasar"],
          kataKunci: [
            "Sales Admin",
            "Account Coordinator",
            "Sales Support",
            "Billing Admin",
          ],
        },
        {
          nama: "Customer Service & Client Support",
          kategori: "siap_dilamar",
          alasan:
            "Terbukti teliti melayani puluhan transaksi harian tanpa selisih kas sekaligus menangani komunikasi pesanan mitra secara daring.",
          bukti: [
            "Melayani rata-rata 60+ transaksi pelanggan per hari dengan selisih kas nol saat tutup shift.",
            "Menangani keluhan serta pertanyaan pesanan dari toko mitra melalui WhatsApp Business dan telepon.",
          ],
          skillKurang: ["Sistem ticketing bantuan (Zendesk/Freshdesk)", "Penulisan artikel FAQ"],
          kataKunci: [
            "Customer Service",
            "Customer Support",
            "Client Relations",
            "Customer Experience",
          ],
        },
        {
          nama: "Social Media & Content Officer",
          kategori: "bisa_dicoba",
          alasan:
            "Portofolio 60+ konten promosi UMKM dan komunikasi langsung dengan klien menjadi modal kuat untuk mengelola kanal konten merek.",
          bukti: [
            "Membuat lebih dari 60 desain konten media sosial, poster promo, dan kemasan untuk 15 klien UMKM.",
            "Berdiskusi langsung dengan klien untuk menerjemahkan kebutuhan promosi menjadi visual yang siap tayang.",
          ],
          skillKurang: [
            "Perencanaan kalender editorial bulanan",
            "Analisis metrik engagement (Instagram/TikTok Insights)",
            "Copywriting kampanye",
          ],
          kataKunci: [
            "Social Media Officer",
            "Content Creator",
            "Marketing Support",
            "Creative Content",
          ],
        },
        {
          nama: "Junior UI/UX atau Brand Designer",
          kategori: "perlu_skill",
          alasan:
            "Sudah menguasai ilustrasi promosi dan dasar Figma, tetapi perlu memperdalam riset pengguna dan studi kasus produk digital.",
          bukti: [
            "Membuat lebih dari 60 desain konten media sosial, poster promo, dan kemasan untuk 15 klien UMKM.",
          ],
          skillKurang: [
            "Wireframing & prototyping interaktif di Figma",
            "Design system & komponen UI",
            "Usability testing",
          ],
          kataKunci: [
            "Junior Graphic Designer",
            "Junior UI Designer",
            "Visual Designer",
          ],
        },
      ],
    },
  },
};