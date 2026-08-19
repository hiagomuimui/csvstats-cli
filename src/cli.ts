import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { readTable } from './parse.ts';
import { summarize } from './stats.ts';

function usage(): void {
  console.error('usage: csvstats <file.csv>');
}

function main(argv: string[]): number {
  if (argv.length !== 1 || argv[0] === '-h' || argv[0] === '--help') {
    usage();
    return argv.length === 1 ? 0 : 2;
  }

  try {
    const text = readFileSync(resolve(argv[0]), 'utf8');
    const summary = summarize(readTable(text));

    console.log(`columns: ${summary.columns}`);
    console.log(`rows: ${summary.rows}`);
    console.log('column\tnulls\tmin\tmax\tnumeric');

    for (const stat of summary.stats) {
      const min = stat.min === null ? '' : String(stat.min);
      const max = stat.max === null ? '' : String(stat.max);
      console.log([stat.name, stat.nulls, min, max, stat.numeric].join('\t'));
    }
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`csvstats: ${message}`);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
