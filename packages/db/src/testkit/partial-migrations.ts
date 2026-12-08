import { z } from 'zod';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';

const journalSchema = z.looseObject({ entries: z.array(z.looseObject({ tag: z.string() })) });

const readJournal = (folder: string): z.infer<typeof journalSchema> =>
    journalSchema.parse(JSON.parse(readFileSync(join(folder, 'meta', '_journal.json'), 'utf8')));

export const countMigrations = (folder: string): number => readJournal(folder).entries.length;

// a copy of the migrations folder whose journal stops after the first `count` entries,
// standing in for a database that was last migrated at that point.
export const copyFirstMigrations = ({ folder, count }: { folder: string; count: number }): string => {
    const copy = mkdtempSync(join(tmpdir(), 'kasa-migrations-'));
    cpSync(folder, copy, { recursive: true });
    const journal = readJournal(folder);
    writeFileSync(
        join(copy, 'meta', '_journal.json'),
        JSON.stringify({ ...journal, entries: journal.entries.slice(0, count) }),
    );

    return copy;
};
