import { Suspense } from "react";
import { AnalisisFlow } from "@/components/AnalisisFlow";
import { TransitionLink } from "@/components/PageTransition";

export default function AnalisisPage() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6">
      <header className="mb-6 flex items-center justify-between border-b border-tinta/10 pb-4">
        <TransitionLink
          href="/"
          className="font-judul text-xl font-bold tracking-tight text-tinta"
        >
          ArahKarier
        </TransitionLink>
        <TransitionLink
          href="/privasi"
          className="text-xs font-medium text-tinta/70 underline-offset-4 hover:underline"
        >
          Privasi &amp; Ketentuan
        </TransitionLink>
      </header>

      <main>
        <Suspense
          fallback={
            <p className="py-12 text-center text-sm text-tinta/70">
              Memuat ruang analisis...
            </p>
          }
        >
          <AnalisisFlow />
        </Suspense>
      </main>
    </div>
  );
}