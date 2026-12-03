import fs from "node:fs";
import path from "node:path";

export interface LegalDocEntry {
  slug: string;
  navLabel: string;
  footerLabel: string;
  file: string;
  description: string;
}

export const LEGAL_DOCS: readonly LegalDocEntry[] = [
  {
    slug: "privacidad",
    navLabel: "Aviso de privacidad y protección de datos",
    footerLabel: "Aviso de privacidad",
    file: "aviso_de_privacidad_y_protecci_n_de_datos.md",
    description:
      "Conoce cómo recopilamos, resguardamos y protegemos tus datos personales y documentos de identidad en la plataforma IMAF.",
  },
  {
    slug: "terminos",
    navLabel: "Términos y condiciones de uso",
    footerLabel: "Términos y condiciones",
    file: "t_rminos_y_condiciones_de_uso.md",
    description:
      "Condiciones generales de registro, uso permitido, propiedad intelectual y responsabilidades dentro de la plataforma web del IMAF.",
  },
  {
    slug: "cookies",
    navLabel: "Política de cookies y tecnologías similares",
    footerLabel: "Política de cookies",
    file: "pol_tica_de_cookies_y_tecnolog_as_similares.md",
    description:
      "Información sobre las cookies técnicas y de sesión estrictamente necesarias para mantener tu cuenta segura y operativa.",
  },
  {
    slug: "pagos-y-reembolsos",
    navLabel: "Política de pagos, cancelaciones y reembolsos",
    footerLabel: "Pagos y reembolsos",
    file: "pol_tica_de_pagos_cancelaciones_y_reembolsos.md",
    description:
      "Detalles sobre cursos gratuitos y con costo, modalidades de pago aceptadas, materiales y política de traslado de cupo.",
  },
  {
    slug: "reglas-academicas",
    navLabel: "Reglas académicas y de inscripción",
    footerLabel: "Reglas académicas",
    file: "reglas_acad_micas_y_de_inscripci_n.md",
    description:
      "Normas sobre la modalidad presencial, horarios, asistencia obligatoria para certificación y comunicación por curso.",
  },
  {
    slug: "menores-de-edad",
    navLabel: "Aviso sobre datos de menores",
    footerLabel: "Datos de menores",
    file: "aviso_sobre_datos_y_participaci_n_de_menores_de_edad.md",
    description:
      "Requisitos de notificación administrativa y resguardo especial de datos para participantes menores de 18 años.",
  },
  {
    slug: "accesibilidad-y-soporte",
    navLabel: "Accesibilidad y soporte",
    footerLabel: "Accesibilidad y soporte",
    file: "accesibilidad_y_soporte_t_cnico.md",
    description:
      "Compromiso de accesibilidad digital, requisitos técnicos y canales de atención para soporte en línea o presencial.",
  },
] as const;

export type InlineToken =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "em"; text: string }
  | { type: "link"; text: string; href: string };

export type LegalBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; inlines: InlineToken[] }
  | { type: "list"; ordered: boolean; items: InlineToken[][] };

export interface LegalMetaItem {
  label: string;
  value: string;
}

export interface ParsedLegalDocument {
  title: string;
  metadata: LegalMetaItem[];
  blocks: LegalBlock[];
}

export interface LegalDocument extends LegalDocEntry, ParsedLegalDocument {}

const SAFE_HREF_RE = /^(https?:\/\/|mailto:|\/)/i;
const INLINE_RE =
  /(\[([^\]]+)\]\(([^()\s]+(?:\([^)]*\)[^()\s]*)*)\)|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;

/** Convierte una cadena Markdown simple en tokens en línea seguros. */
export function parseInlineTokens(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(INLINE_RE)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      tokens.push({ type: "text", text: input.slice(lastIndex, index) });
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const href = match[3].trim();
      if (SAFE_HREF_RE.test(href)) {
        tokens.push({ type: "link", text: match[2], href });
      } else {
        tokens.push({ type: "text", text: match[2] });
      }
    } else if (match[4] !== undefined) {
      tokens.push({ type: "strong", text: match[4] });
    } else if (match[5] !== undefined) {
      tokens.push({ type: "em", text: match[5] });
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: "text", text: input.slice(lastIndex) });
  }

  return tokens;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Parsea un documento legal en Markdown a título, metadatos iniciales y bloques
 * estructurados sin recurrir a HTML crudo.
 */
export function parseLegalMarkdown(raw: string): ParsedLegalDocument {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  let title = "";
  const metadata: LegalMetaItem[] = [];
  const blocks: LegalBlock[] = [];

  let inHeader = true;
  let paragraphLines: string[] = [];
  let listState: { ordered: boolean; items: InlineToken[][] } | null = null;

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return;
    blocks.push({
      type: "paragraph",
      inlines: parseInlineTokens(paragraphLines.join(" ").trim()),
    });
    paragraphLines = [];
  };

  const flushList = () => {
    if (!listState) return;
    blocks.push({
      type: "list",
      ordered: listState.ordered,
      items: listState.items,
    });
    listState = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line === "---") {
      flushParagraph();
      flushList();
      inHeader = false;
      continue;
    }

    if (line.startsWith("# ") && !title) {
      title = line.slice(2).trim();
      continue;
    }

    if (line.startsWith("## ")) {
      inHeader = false;
      flushParagraph();
      flushList();
      const text = line.slice(3).trim();
      blocks.push({ type: "heading", id: slugifyHeading(text), text });
      continue;
    }

    if (inHeader) {
      const metaMatch = /^\*\*([^*:]+):\*\*\s*(.+)$/.exec(line);
      if (metaMatch) {
        metadata.push({
          label: metaMatch[1].trim(),
          value: metaMatch[2].trim(),
        });
        continue;
      }
      inHeader = false;
    }

    const unorderedMatch = /^[-*]\s+(.+)$/.exec(line);
    if (unorderedMatch) {
      flushParagraph();
      if (!listState || listState.ordered) {
        flushList();
        listState = { ordered: false, items: [] };
      }
      listState.items.push(parseInlineTokens(unorderedMatch[1].trim()));
      continue;
    }

    const orderedMatch = /^\d+\.\s+(.+)$/.exec(line);
    if (orderedMatch) {
      flushParagraph();
      if (!listState || !listState.ordered) {
        flushList();
        listState = { ordered: true, items: [] };
      }
      listState.items.push(parseInlineTokens(orderedMatch[1].trim()));
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return { title, metadata, blocks };
}

/** Lee y parsea el aviso legal correspondiente a `slug`, o devuelve `null`. */
export function getLegalDocument(slug: string): LegalDocument | null {
  const entry = LEGAL_DOCS.find((doc) => doc.slug === slug);
  if (!entry) return null;

  const filePath = path.join(process.cwd(), "legal", entry.file);
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = parseLegalMarkdown(raw);

  return {
    ...entry,
    ...parsed,
  };
}
