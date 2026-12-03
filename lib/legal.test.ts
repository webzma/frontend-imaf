import { describe, expect, it } from "vitest";
import {
  LEGAL_DOCS,
  getLegalDocument,
  parseInlineTokens,
  parseLegalMarkdown,
} from "./legal";

describe("legal parser", () => {
  it("extrae título, metadatos, encabezados, listas y párrafos", () => {
    const doc = parseLegalMarkdown(`# Título de prueba

**Última actualización:** Diciembre de 2026  
**Entidad responsable:** IMAF

---

## 1. Primera sección

Texto con **negrita**, *cursiva* y [enlace](https://example.com).

* Primer punto
* Segundo punto

1. Paso uno
2. Paso dos
`);

    expect(doc.title).toBe("Título de prueba");
    expect(doc.metadata).toEqual([
      { label: "Última actualización", value: "Diciembre de 2026" },
      { label: "Entidad responsable", value: "IMAF" },
    ]);
    expect(doc.blocks).toHaveLength(4);
    expect(doc.blocks[0]).toEqual({
      type: "heading",
      id: "1-primera-seccion",
      text: "1. Primera sección",
    });
    expect(doc.blocks[2]).toMatchObject({ type: "list", ordered: false });
    expect(doc.blocks[3]).toMatchObject({ type: "list", ordered: true });
  });

  it("ignora esquemas de URL inseguros en enlaces inline", () => {
    expect(parseInlineTokens("[click](javascript:alert(1))")).toEqual([
      { type: "text", text: "click" },
    ]);
  });

  it("carga y parsea los 7 documentos legales desde la carpeta legal/", () => {
    expect(LEGAL_DOCS).toHaveLength(7);

    for (const entry of LEGAL_DOCS) {
      const doc = getLegalDocument(entry.slug);
      expect(doc).not.toBeNull();
      expect(doc?.title.length).toBeGreaterThan(0);
      expect(doc?.metadata.length).toBeGreaterThanOrEqual(2);
      expect(doc?.blocks.length).toBeGreaterThan(0);
    }
  });

  it("incluye los datos personales completos en el aviso de privacidad", () => {
    const privacidad = getLegalDocument("privacidad");
    const serialized = JSON.stringify(privacidad?.blocks);

    expect(serialized).toContain("fecha de nacimiento");
    expect(serialized).toContain("género");
    expect(serialized).toContain("municipio");
    expect(serialized).toContain("dirección");
  });

  it("tiene contenido propio de accesibilidad y soporte en accesibilidad-y-soporte", () => {
    const accesibilidad = getLegalDocument("accesibilidad-y-soporte");
    expect(accesibilidad?.title).toBe("Accesibilidad y Soporte Técnico");
  });

  it("devuelve null para un slug inexistente", () => {
    expect(getLegalDocument("no-existe")).toBeNull();
  });
});
