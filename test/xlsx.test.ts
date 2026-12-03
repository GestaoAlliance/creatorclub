import { describe, expect, it } from "vitest";
import { buildXlsx, buildXlsxBook } from "@/lib/xlsx";

/** O .xlsx sai sem compressão: os XMLs aparecem no arquivo como texto. */
const text = (b: Buffer) => b.toString("utf8");

describe("planilha .xlsx (D-REPORTS)", () => {
  it("várias abas, nomes válidos e sem repetir", () => {
    const f = text(buildXlsxBook([{ name: "Lista", rows: [["a"]] }, { name: "Conta: linha/linha", rows: [["b"]] }, { name: "lista", rows: [["c"]] }]));
    expect(f).toContain('<sheet name="Lista" sheetId="1" r:id="rId1"/>');
    expect(f).toContain('<sheet name="Conta  linha linha" sheetId="2" r:id="rId2"/>');
    expect(f).toContain('<sheet name="lista 2" sheetId="3" r:id="rId3"/>');
    expect(f).toContain("xl/worksheets/sheet3.xml");
    expect(f).toContain('Target="styles.xml"');
  });

  it("valor em reais sai dos centavos inteiros, com formato R$; negativo e zero", () => {
    const f = text(buildXlsx("Aba", [["Valor"], [{ brl: 123456 }], [{ brl: -5 }], [{ brl: 0 }]]));
    expect(f).toContain('<c r="A2" s="2"><v>1234.56</v></c>');
    expect(f).toContain('<c r="A3" s="2"><v>-0.05</v></c>');
    expect(f).toContain('<c r="A4" s="2"><v>0.00</v></c>');
    expect(f).toContain('formatCode="&quot;R$&quot; #,##0.00"');
  });

  it("sem abas é erro", () => {
    expect(() => buildXlsxBook([])).toThrow();
  });
});
