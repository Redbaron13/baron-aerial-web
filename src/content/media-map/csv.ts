import type { ColumnNames } from "./columns.ts";

export type CsvTable = {
  rows: Record<string, string>[];
  ppiIds: Set<string>;
};

/** RFC-style CSV: quoted fields, escaped quotes, header row required. */
export function parseCsv(text: string, columns: ColumnNames): CsvTable {
  const matrix = parseMatrix(text.replace(/^\uFEFF/, ""));
  if (matrix.length === 0) return { rows: [], ppiIds: new Set() };
  const header = matrix[0].map((cell) => cell.trim());
  const rows = matrix
    .slice(1)
    .filter((row) => row.some((cell) => cell.trim() !== ""))
    .map((row) => {
      const record: Record<string, string> = {};
      header.forEach((name, index) => {
        record[name] = (row[index] ?? "").trim();
      });
      return record;
    });
  const ppiIds = new Set<string>();
  for (const row of rows) {
    const id = row[columns.ppi.ppId];
    if (id) ppiIds.add(id);
  }
  return { rows, ppiIds };
}

function parseMatrix(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const source = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
      continue;
    }
    if (char === ",") {
      row.push(cell);
      cell = "";
      continue;
    }
    if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    cell += char;
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((parsed) => parsed.some((value) => value.trim() !== ""));
}
