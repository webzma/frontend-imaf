import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { LandingNav } from "@/app/_components/landing-nav";
import { LandingFooter } from "@/app/_components/landing-footer";
import { LEGAL_DOCS } from "@/lib/legal";
import { SITE_NAME, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Avisos Legales",
  description:
    "Consulta los documentos legales, políticas de privacidad, pagos, reglas académicas y soporte de la plataforma educativa del IMAF.",
  alternates: { canonical: "/legal" },
  openGraph: {
    type: "website",
    locale: "es_VE",
    siteName: SITE_NAME,
    title: `Avisos Legales | ${SITE_NAME}`,
    description:
      "Documentos legales, privacidad, cookies, pagos, reglas académicas y accesibilidad del IMAF.",
    url: siteUrl("/legal"),
  },
  robots: { index: true, follow: true },
};

export default function LegalIndexPage() {
  return (
    <div className="min-h-screen bg-surface">
      <LandingNav />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 size-[30rem] rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-14 md:pt-16 md:pb-20 lg:px-16">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 rounded-sm font-sans text-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" />
            Volver al inicio
          </Link>

          <div className="max-w-3xl space-y-4">
            <span className="font-sans text-xs font-semibold tracking-widest text-primary uppercase">
              Transparencia institucional
            </span>
            <h1 className="text-4xl leading-tight font-bold tight-tracking text-on-surface sm:text-5xl lg:text-6xl">
              Avisos <span className="text-primary">Legales</span>
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Información oficial sobre el tratamiento de datos, términos de
              uso, pagos, reglas académicas y canales de soporte de la
              plataforma del IMAF.
            </p>
          </div>
        </div>
      </section>

      <main className="bg-surface-container-low py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEGAL_DOCS.map((doc) => (
              <Link
                key={doc.slug}
                href={`/legal/${doc.slug}`}
                className="group flex flex-col justify-between space-y-5 rounded-lg bg-surface-container-lowest p-7 ambient-shadow transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <div className="space-y-4">
                  <div className="flex size-12 items-center justify-center rounded-md bg-primary-container">
                    <FileText className="size-6 text-on-primary-container" />
                  </div>
                  <h2 className="text-xl leading-snug font-bold text-on-surface transition-colors group-hover:text-primary">
                    {doc.navLabel}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {doc.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-primary">
                  Leer documento
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
