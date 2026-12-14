import type { ProgramItem } from '../data/siteConfig';

export const HUNGARIAN_MONTHS: Record<string, number> = {
  január: 1,
  február: 2,
  március: 3,
  április: 4,
  május: 5,
  június: 6,
  július: 7,
  augusztus: 8,
  szeptember: 9,
  október: 10,
  november: 11,
  december: 12,
};

export interface ParsedProgramDate {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  /** YYYY-MM-DD (helyi budapesti naptári nap) */
  dateKey: string;
  /** Rendezéshez használható időbélyeg (UTC-független összehasonlításra) */
  sortKey: number;
}

export interface PartitionedPrograms {
  upcoming: ProgramItem[];
  archived: ProgramItem[];
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Visszaadja a jelenlegi naptári napot `YYYY-MM-DD` formátumban
 * magyarországi (Europe/Budapest) időzóna szerint.
 */
export function getTodayDateKey(now: Date = new Date(), timeZone = 'Europe/Budapest'): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);

    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;

    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback helyi időzónára, ha a környezet nem támogatja az időzóna nevet
  }

  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

/**
 * Kiolvassa egy program dátumát és kezdési időpontját (előnyben részesítve az
 * opcionális `isoDate` mezőt, egyébként a magyar `day` / `month` / `yearAndWeekday` / `time` mezőkből).
 */
export function parseProgramDate(
  program: Pick<ProgramItem, 'day' | 'month' | 'yearAndWeekday' | 'time' | 'isoDate'>
): ParsedProgramDate | null {
  if (program.isoDate) {
    const isoMatch = program.isoDate
      .trim()
      .match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2}))?/);
    if (isoMatch) {
      const year = Number(isoMatch[1]);
      const month = Number(isoMatch[2]);
      const day = Number(isoMatch[3]);
      const hour = isoMatch[4] ? Number(isoMatch[4]) : 0;
      const minute = isoMatch[5] ? Number(isoMatch[5]) : 0;
      return {
        year,
        month,
        day,
        hour,
        minute,
        dateKey: `${year}-${pad2(month)}-${pad2(day)}`,
        sortKey: Date.UTC(year, month - 1, day, hour, minute),
      };
    }
  }

  const yearMatch = program.yearAndWeekday.match(/\b(20\d{2})\b/);
  const monthKey = program.month.trim().toLowerCase();
  const month = HUNGARIAN_MONTHS[monthKey];
  const day = Number(program.day.trim());

  if (!yearMatch || !month || !Number.isInteger(day) || day < 1 || day > 31) {
    return null;
  }

  const year = Number(yearMatch[1]);
  const timeMatch = program.time.trim().match(/^(\d{1,2})[:.](\d{2})/);
  const hour = timeMatch ? Number(timeMatch[1]) : 0;
  const minute = timeMatch ? Number(timeMatch[2]) : 0;

  return {
    year,
    month,
    day,
    hour,
    minute,
    dateKey: `${year}-${pad2(month)}-${pad2(day)}`,
    sortKey: Date.UTC(year, month - 1, day, hour, minute),
  };
}

/**
 * Eldönti, hogy egy esemény már lezajlott-e.
 * Az adott napon zajló programok még az aktuális programok között maradnak,
 * és másnap 00:00-tól (magyar idő szerint) automatikusan az Archívumba kerülnek.
 */
export function isProgramArchived(
  program: Pick<ProgramItem, 'day' | 'month' | 'yearAndWeekday' | 'time' | 'isoDate'>,
  now: Date = new Date(),
  timeZone = 'Europe/Budapest'
): boolean {
  const parsed = parseProgramDate(program);
  if (!parsed) {
    return false;
  }
  const todayKey = getTodayDateKey(now, timeZone);
  return parsed.dateKey < todayKey;
}

/**
 * Szétválasztja a programokat aktuális (időrendben növekvő) és
 * archivált (legutóbbi elöl, időrendben csökkenő) listákra.
 */
export function partitionPrograms(
  programs: ProgramItem[],
  now: Date = new Date(),
  timeZone = 'Europe/Budapest'
): PartitionedPrograms {
  const todayKey = getTodayDateKey(now, timeZone);
  const upcomingWithKey: Array<{ item: ProgramItem; sortKey: number; idx: number }> = [];
  const archivedWithKey: Array<{ item: ProgramItem; sortKey: number; idx: number }> = [];

  programs.forEach((item, idx) => {
    const parsed = parseProgramDate(item);
    const sortKey = parsed ? parsed.sortKey : Number.MAX_SAFE_INTEGER;
    if (parsed && parsed.dateKey < todayKey) {
      archivedWithKey.push({ item, sortKey, idx });
    } else {
      upcomingWithKey.push({ item, sortKey, idx });
    }
  });

  upcomingWithKey.sort((a, b) => a.sortKey - b.sortKey || a.idx - b.idx);
  archivedWithKey.sort((a, b) => b.sortKey - a.sortKey || b.idx - a.idx);

  return {
    upcoming: upcomingWithKey.map((entry) => entry.item),
    archived: archivedWithKey.map((entry) => entry.item),
  };
}
