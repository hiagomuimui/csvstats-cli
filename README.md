# csvstats-cli

Small CLI for a fast read on a CSV file. It prints column count, row count, null counts, and numeric min/max per column.

## Behavior

- First row is the header; missing or blank header cells become `col_1`, `col_2`, and so on.
- Null values are empty fields plus `null`, `NULL`, `n/a`, `N/A`, `na`, and `NA`.
- Min/max are numeric only. A column with no numeric values shows blank min/max.
- Quoted fields support commas, escaped double quotes, and line breaks inside quotes.
- Blank lines are skipped. Short rows count missing trailing cells as null.
- Duplicate header names are printed as-is.

## Usage

```sh
node --experimental-strip-types src/cli.ts table.csv
```

Sample output:

```text
columns: 3
rows: 4
column  nulls  min  max  numeric
name    0             0
score   1      2.5  10   3
note    2             0
```

## Caveats

- The whole file is read into memory.
- Numbers use JavaScript `Number`, so hex and exponent forms are accepted.
- No type inference beyond numeric min/max.
- Exit code is 1 for missing files or parse errors, 2 for bad arguments.

## Tests

```sh
node --experimental-strip-types --test tests/*.test.ts
```
