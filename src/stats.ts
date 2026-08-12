import type { Table } from './parse.ts';

export interface ColumnStats {
  name: string;
  nulls: number;
  min: number | null;
  max: number | null;
  numeric: number;
}

export interface Summary {
  columns: number;
  rows: number;
  stats: ColumnStats[];
}

const NULL_TOKENS = new Set(['', 'null', 'NULL', 'Null', 'n/a', 'N/A', 'na', 'NA']);

export function isNull(value: string): boolean {
  return NULL_TOKENS.has(value.trim());
}

export function toNumber(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') {
    return null;
  }
  const number = Number(trimmed);
  return Number.isFinite(number) ? number : null;
}

export function summarize(table: Table): Summary {
  const stats = table.header.map((name, index) => {
    let nulls = 0;
    let min: number | null = null;
    let max: number | null = null;
    let numeric = 0;

    for (const row of table.rows) {
      const raw = row[index] ?? '';
      if (isNull(raw)) {
        nulls += 1;
        continue;
      }

      const value = toNumber(raw);
      if (value === null) {
        continue;
      }

      numeric += 1;
      if (min === null || value < min) {
        min = value;
      }
      if (max === null || value > max) {
        max = value;
      }
    }

    return { name, nulls, min, max, numeric };
  });

  return { columns: table.header.length, rows: table.rows.length, stats };
}
