import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, Calendar, ChevronRight } from "lucide-react";
import { LandingNav } from "@/app/_components/landing-nav";
import { LandingFooter } from "@/app/_components/landing-footer";
import { LegalArticle } from "../_components/legal-article";
import { LegalSidebar } from "../_components/legal-sidebar";
import { LEGAL_DOCS, getLegalDocument } from "@/lib/legal";
import { SITE_NAME, siteUrl } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) return {};

  return {
    title: doc.navLabel,
    description: doc.description,
    alternates: { canonical: `/legal/${doc.slug}` },
    openGraph: {
      type: "article",
      locale: "es_VE",
      siteName: SITE_NAME,
      title: `${doc.title} | ${SITE_NAME}`,
      description: doc.description,
      url: siteUrl(`/legal/${doc.slug}`),
    },
    robots: { index: true, follow: true },
  };
}

export default async function LegalDocumentPage({ params }: Props) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-surface">
      <LandingNav />

      <header className="relative overflow-hidden border-b border-outline-variant/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-12 md:pt-14 md:pb-16 lg:px-16">
          <nav
            aria-label="Ruta de navegación"
            className="mb-6 flex flex-wrap items-center gap-1.5 font-sans text-sm text-muted-foreground"
          >
            <Link
              href="/"
              className="rounded-sm transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Inicio
            </Link>
            <ChevronRight aria-hidden="true" className="size-4" />
            <Link
              href="/legal"
              className="rounded-sm transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Avisos Legales
            </Link>
            <ChevronRight aria-hidden="true" className="size-4" />
            <span className="font-medium text-on-surface">{doc.navLabel}</span>
          </nav>

          <div className="max-w-4xl space-y-5">
            <span className="font-sans text-xs font-semibold tracking-widest text-primary uppercase">
              Avisos legales
            </span>
            <h1 className="text-3xl leading-tight font-bold tight-tracking text-on-surface sm:text-5xl">
              {doc.title}
            </h1>

            {doc.metadata.length > 0 && (
              <div className="flex flex-col gap-3 pt-1 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
                {doc.metadata.map((item, idx) => {
                  const Icon = idx === 0 ? Calendar : Building2;
                  return (
                    <div key={item.label} className="flex items-start gap-2">
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      <span>
                        <strong className="font-semibold text-on-surface">
                          {item.label}:
                        </strong>{" "}
                        {item.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="bg-surface-container-low py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-4">
              <LegalSidebar currentSlug={doc.slug} />
            </div>

            <article className="order-1 rounded-xl bg-surface-container-lowest p-6 ambient-shadow sm:p-10 md:p-12 lg:order-2 lg:col-span-8">
              <LegalArticle blocks={doc.blocks} />

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-6">
                <Link
                  href="/legal"
                  className="inline-flex items-center gap-2 rounded-sm font-sans text-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <ArrowLeft className="size-4" />
                  Ver todos los avisos legales
                </Link>
                <Link
                  href="/"
                  className="rounded-sm font-sans text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Ir a la página principal
                </Link>
              </div>
            </article>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
