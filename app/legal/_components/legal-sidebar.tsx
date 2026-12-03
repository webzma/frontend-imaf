import Link from "next/link";
import { FileText, MessageCircle } from "lucide-react";
import { LEGAL_DOCS } from "@/lib/legal";

export function LegalSidebar({ currentSlug }: { currentSlug: string }) {
  return (
    <aside
      aria-label="Documentos legales"
      className="space-y-6 lg:sticky lg:top-28 lg:self-start"
    >
      <div className="rounded-xl bg-surface-container-lowest p-5 ambient-shadow">
        <p className="mb-3 px-2 font-sans text-xs font-semibold tracking-widest text-primary uppercase">
          Documentos legales
        </p>
        <nav aria-label="Navegación de avisos legales">
          <ul className="space-y-1">
            {LEGAL_DOCS.map((doc) => {
              const active = doc.slug === currentSlug;
              return (
                <li key={doc.slug}>
                  <Link
                    href={`/legal/${doc.slug}`}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-start gap-2.5 rounded-md px-3 py-2.5 text-sm leading-snug transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
                      active
                        ? "bg-primary-container font-semibold text-on-primary-container"
                        : "text-muted-foreground hover:bg-surface-container hover:text-on-surface"
                    }`}
                  >
                    <FileText
                      aria-hidden="true"
                      className={`mt-0.5 size-4 shrink-0 ${
                        active ? "text-on-primary-container" : "text-primary"
                      }`}
                    />
                    <span>{doc.navLabel}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="rounded-xl bg-surface-container-lowest p-5 ambient-shadow">
        <p className="font-sans text-sm font-semibold text-on-surface">
          ¿Tienes alguna consulta?
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Escríbenos y nuestro equipo administrativo te orientará sobre estos
          lineamientos.
        </p>
        <a
          href="https://wa.me/584121512141"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-sm font-sans text-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <MessageCircle className="size-4" />
          Escribir por WhatsApp
        </a>
      </div>
    </aside>
  );
}
