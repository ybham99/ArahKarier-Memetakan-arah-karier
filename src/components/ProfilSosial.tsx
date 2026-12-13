"use client";

import { useState } from "react";

export const URL_INSTAGRAM = "https://www.instagram.com/_ybham/";
export const URL_GITHUB = "https://github.com/ybham99";
const FOTO_LOKAL = "/profil.jpg";
const FOTO_CADANGAN = "https://github.com/ybham99.png";

export function IkonInstagram({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function IkonGitHub({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function TautanSosialNavbar() {
  return (
    <div className="flex items-center gap-1.5">
      <a
        href={URL_INSTAGRAM}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram Moch Ilham"
        title="Instagram (@_ybham)"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-tinta/12 bg-kertas/80 text-tinta/80 hover:border-kobalt hover:bg-kobalt/10 hover:text-kobalt"
      >
        <IkonInstagram className="h-4 w-4" />
      </a>
      <a
        href={URL_GITHUB}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Moch Ilham"
        title="GitHub (ybham99)"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-tinta/12 bg-kertas/80 text-tinta/80 hover:border-kobalt hover:bg-kobalt/10 hover:text-kobalt"
      >
        <IkonGitHub className="h-4 w-4" />
      </a>
    </div>
  );
}

export function KartuProfilKreator() {
  const [sumberFoto, setSumberFoto] = useState(FOTO_LOKAL);

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4 sm:gap-5">
        <a
          href={URL_INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buka profil Instagram @_ybham"
          title="Kunjungi Instagram @_ybham"
          className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-tinta/15 bg-kertas shadow-md ring-2 ring-transparent transition-all hover:scale-[1.03] hover:border-kobalt hover:ring-kobalt/25 sm:h-24 sm:w-24"
        >
          <img
            src={sumberFoto}
            alt="Foto profil Moch Ilham"
            onError={() => {
              if (sumberFoto !== FOTO_CADANGAN) {
                setSumberFoto(FOTO_CADANGAN);
              }
            }}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#17213a]/90 text-white shadow-xs backdrop-blur-xs">
            <IkonInstagram className="h-3.5 w-3.5" />
          </span>
        </a>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={URL_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="font-judul text-lg font-extrabold text-tinta hover:text-kobalt sm:text-xl"
            >
              Moch Ilham Elsauma Putra Pratama
            </a>
            <a
              href={URL_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-stabilo px-2.5 py-0.5 text-xs font-bold text-[#17213a] hover:opacity-90"
            >
              @_ybham
            </a>
          </div>
          <p className="mt-1 text-xs font-medium text-tinta/70 sm:text-sm">
            Perancang & Pengembang ArahKarier · Bandung
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={URL_INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-tinta/15 bg-kertas px-4 py-2 text-xs font-semibold text-tinta hover:border-kobalt hover:text-kobalt"
        >
          <IkonInstagram className="h-4 w-4" />
          <span>Instagram</span>
        </a>

        <a
          href={URL_GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-tinta/15 bg-kertas px-4 py-2 text-xs font-semibold text-tinta hover:border-kobalt hover:text-kobalt"
        >
          <IkonGitHub className="h-4 w-4" />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  );
}