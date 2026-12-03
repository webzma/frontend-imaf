import Link from "next/link";
import Image from "next/image";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import LogoImafH from "@/public/logo-imaf-horizontal.webp";
import LogoImafV from "@/public/logo-imaf-vertical.webp";
import { SEDE } from "@/lib/modalidad";
import { LEGAL_DOCS } from "@/lib/legal";

const FOOTER_COLUMNS = [
  {
    title: "Estudiantes",
    links: [
      { href: "/#cursos", label: "Cursos abiertos" },
      { href: "/register", label: "Crear cuenta" },
      { href: "/login", label: "Iniciar sesión" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { href: "/#beneficios", label: "Beneficios" },
      { href: "/#como-funciona", label: "Cómo funciona" },
      { href: "/#faq", label: "Preguntas frecuentes" },
    ],
  },
  {
    title: "Avisos Legales",
    links: LEGAL_DOCS.map((doc) => ({
      href: `/legal/${doc.slug}`,
      label: doc.footerLabel,
    })),
  },
];

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "WhatsApp",
    text: "+58 412-151 21 41",
    href: "https://wa.me/584121512141",
  },
  {
    icon: Instagram,
    label: "Instagram",
    text: "@imaf_independencia",
    href: "https://www.instagram.com/imaf_independencia?igsh=MXBoMnJrOHJ5aHk2aw==",
  },
  { icon: MapPin, label: "Dirección", text: `${SEDE}.` },
];

const linkClass =
  "inline-block rounded-sm transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none";

const socialClass =
  "flex size-9 items-center justify-center rounded-full bg-surface-container-high text-on-surface transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none";

export function LandingFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.9fr_1.1fr_1.25fr] lg:gap-8">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Ir al inicio de IMAF"
              className="inline-flex items-center rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <Image
                src={LogoImafH}
                alt="IMAF"
                width={96}
                height={46}
                className="hidden h-auto w-26 md:block"
              />
              <Image
                src={LogoImafV}
                alt="IMAF"
                width={44}
                height={45}
                className="h-auto w-11 md:hidden"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Instituto público dedicado a la formación práctica de la mujer, la
              familia y el desarrollo laboral. Cursos presenciales, accesibles y
              con certificación oficial.
            </p>
            <div className="flex gap-2 pt-1">
              <a
                href="https://wa.me/584121512141"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp del IMAF"
                className={socialClass}
              >
                <MessageCircle className="size-4" />
              </a>
              <a
                href="https://www.instagram.com/imaf_independencia?igsh=MXBoMnJrOHJ5aHk2aw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram del IMAF"
                className={socialClass}
              >
                <Instagram className="size-4" />
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="space-y-4">
              <h4 className="text-xs font-semibold tracking-widest text-on-surface uppercase">
                {column.title}
              </h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-widest text-on-surface uppercase">
              Contacto
            </h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              {CONTACT_ITEMS.map(({ icon: Icon, label, text, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {text}
                      </a>
                    ) : (
                      <p>{text}</p>
                    )}
                    <p className="mt-1 text-xs">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-outline-variant pt-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Alcaldía de Independencia. Todos los
            derechos reservados. · Instituto de la Mujer, Atención a la Familia
            y Formación para el Trabajo (IMAF)
          </p>
        </div>
      </div>
    </footer>
  );
}
