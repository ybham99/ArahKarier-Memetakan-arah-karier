"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface PageTransitionContextValue {
  navigasiHalus: (href: string, labelTujuan?: string) => void;
  sedangTransisi: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigasiHalus: () => {},
  sedangTransisi: false,
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

function tentukanLabelHalaman(href: string, labelKustom?: string): string {
  if (labelKustom) return labelKustom;
  if (href.includes("contoh=fresh-graduate")) {
    return "Menyiapkan contoh Fresh Graduate";
  }
  if (href.includes("contoh=lintas-bidang")) {
    return "Menyiapkan contoh Lintas Bidang";
  }
  if (href.startsWith("/analisis")) {
    return "Membuka ruang analisis CV";
  }
  if (href.startsWith("/privasi")) {
    return "Membuka halaman privasi";
  }
  return "Kembali ke beranda";
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const kunciRute = `${pathname}?${searchParams?.toString() ?? ""}`;

  const [sedangTransisi, setSedangTransisi] = useState(false);
  const [labelAktif, setLabelAktif] = useState("Memuat halaman");
  const timerDorongRef = useRef<number | null>(null);
  const timerTutupRef = useRef<number | null>(null);
  const ruteSebelumnyaRef = useRef(kunciRute);

  const bersihkanTimer = useCallback(() => {
    if (timerDorongRef.current !== null) {
      window.clearTimeout(timerDorongRef.current);
      timerDorongRef.current = null;
    }
    if (timerTutupRef.current !== null) {
      window.clearTimeout(timerTutupRef.current);
      timerTutupRef.current = null;
    }
  }, []);

  const navigasiHalus = useCallback(
    (href: string, labelTujuan?: string) => {
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      const targetUrl = new URL(href, window.location.origin);
      const kunciTujuan = `${targetUrl.pathname}?${targetUrl.searchParams.toString()}`;
      if (kunciTujuan === kunciRute) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) {
        router.push(href);
        return;
      }

      bersihkanTimer();
      setLabelAktif(tentukanLabelHalaman(href, labelTujuan));
      setSedangTransisi(true);

      timerDorongRef.current = window.setTimeout(() => {
        router.push(href);
      }, 160);

      timerTutupRef.current = window.setTimeout(() => {
        setSedangTransisi(false);
      }, 950);
    },
    [bersihkanTimer, kunciRute, router]
  );

  useEffect(() => {
    if (ruteSebelumnyaRef.current === kunciRute) return;
    ruteSebelumnyaRef.current = kunciRute;

    window.scrollTo({ top: 0, behavior: "instant" });

    const selesaiTimer = window.setTimeout(() => {
      setSedangTransisi(false);
    }, 180);

    return () => window.clearTimeout(selesaiTimer);
  }, [kunciRute]);

  useEffect(() => {
    return () => bersihkanTimer();
  }, [bersihkanTimer]);

  return (
    <PageTransitionContext.Provider value={{ navigasiHalus, sedangTransisi }}>
      <div
        className={`transition-all duration-300 ease-out ${
          sedangTransisi
            ? "translate-y-1 opacity-75 blur-[1px]"
            : "translate-y-0 opacity-100 blur-none"
        }`}
      >
        {children}
      </div>

      <div
        aria-hidden={!sedangTransisi}
        className={`pointer-events-none fixed inset-x-0 top-0 z-[100] transition-opacity duration-250 ${
          sedangTransisi ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="h-[3px] w-full overflow-hidden bg-kobalt/15">
          <div className="animasi-pita-transisi h-full w-2/3 rounded-full bg-gradient-to-r from-kobalt via-stabilo to-kobalt" />
        </div>

        <div className="mt-4 flex justify-center px-4">
          <div
            className={`inline-flex items-center gap-2.5 rounded-full border border-tinta/12 bg-lembar/95 px-4 py-1.5 text-xs font-semibold text-tinta shadow-md backdrop-blur-md transition-all duration-300 ${
              sedangTransisi
                ? "translate-y-0 scale-100"
                : "-translate-y-3 scale-95"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-kobalt opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-stabilo ring-1 ring-tinta/25" />
            </span>
            <span>{labelAktif}</span>
          </div>
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}

interface TransitionLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    LinkProps {
  children: React.ReactNode;
  labelTransisi?: string;
}

export function TransitionLink({
  href,
  onClick,
  children,
  labelTransisi,
  ...props
}: TransitionLinkProps) {
  const { navigasiHalus } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    const alamat = typeof href === "string" ? href : href.pathname ?? "/";
    e.preventDefault();
    navigasiHalus(alamat, labelTransisi);
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}