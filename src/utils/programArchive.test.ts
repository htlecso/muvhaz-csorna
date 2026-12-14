import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURED_PROGRAMS } from '../data/siteConfig';
import {
  getTodayDateKey,
  isProgramArchived,
  parseProgramDate,
  partitionPrograms,
} from './programArchive';

test('parseProgramDate parses Hungarian month names, year, day, and time accurately', () => {
  const parsed = parseProgramDate({
    day: '05',
    month: 'február',
    yearAndWeekday: '2027 · péntek',
    time: '17:00',
  });
  assert.ok(parsed);
  assert.equal(parsed.dateKey, '2027-02-05');
  assert.equal(parsed.hour, 17);
  assert.equal(parsed.minute, 0);
});

test('parseProgramDate respects explicit isoDate when provided', () => {
  const parsed = parseProgramDate({
    day: '12',
    month: 'december',
    yearAndWeekday: '2026 · szombat',
    time: '19:00',
    isoDate: '2026-12-12T19:00',
  });
  assert.ok(parsed);
  assert.equal(parsed.dateKey, '2026-12-12');
  assert.equal(parsed.hour, 19);
});

test('getTodayDateKey formats Europe/Budapest local calendar day accurately', () => {
  // 2026-12-13T23:30:00Z is already 2026-12-14 00:30 in Europe/Budapest (CET = UTC+1)
  const dateAtBudapestMidnightPlus = new Date('2026-12-13T23:30:00Z');
  assert.equal(getTodayDateKey(dateAtBudapestMidnightPlus, 'Europe/Budapest'), '2026-12-14');
});

test('isProgramArchived keeps same-day events active and archives them the following day', () => {
  const advent3 = FEATURED_PROGRAMS.find((p) => p.id === 'iii-adventi-gyertyagyujtas-2026');
  assert.ok(advent3);

  // On Dec 13 evening Budapest time (22:00 CET = 21:00Z) -> still active
  assert.equal(isProgramArchived(advent3, new Date('2026-12-13T21:00:00Z')), false);

  // On Dec 14 just past midnight Budapest time (00:05 CET = Dec 13 23:05Z) -> archived
  assert.equal(isProgramArchived(advent3, new Date('2026-12-13T23:05:00Z')), true);
});

test('partitionPrograms splits FEATURED_PROGRAMS at 2026-12-14 into 8 upcoming and 2 archived in proper order', () => {
  const referenceNow = new Date('2026-12-14T10:00:00Z');
  const { upcoming, archived } = partitionPrograms(FEATURED_PROGRAMS, referenceNow);

  assert.equal(archived.length, 2);
  assert.equal(upcoming.length, 8);

  // Archived sorted reverse-chronologically (most recent past event first)
  assert.equal(archived[0].id, 'iii-adventi-gyertyagyujtas-2026');
  assert.equal(archived[1].id, 'meteorock-unnepi-jotekonysagi-koncert-2026');

  // Upcoming sorted chronologically (soonest first)
  assert.equal(upcoming[0].id, 'iv-adventi-gyertyagyujtas-2026');
  assert.equal(upcoming[upcoming.length - 1].id, 'apostol-55-jubileumi-koncert-2027');
});

test('partitionPrograms archives all events after the final scheduled event passes', () => {
  const futureDate = new Date('2027-04-01T12:00:00Z');
  const { upcoming, archived } = partitionPrograms(FEATURED_PROGRAMS, futureDate);
  assert.equal(upcoming.length, 0);
  assert.equal(archived.length, FEATURED_PROGRAMS.length);
});
