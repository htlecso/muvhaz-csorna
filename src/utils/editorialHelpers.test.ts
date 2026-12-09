import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_INFO, FEATURED_PROGRAMS, HERO_IMAGE } from '../data/siteConfig';
import {
  formatMailtoHref,
  formatProgramAriaDate,
  formatTelHref,
  validateEditorialData,
} from './editorialHelpers';

test('formatTelHref strips spaces, slashes, and dashes while preserving leading plus sign', () => {
  assert.equal(formatTelHref('+36 96 261 251'), 'tel:+3696261251');
  assert.equal(formatTelHref('96/261-251'), 'tel:96261251');
  assert.equal(formatTelHref('   '), '');
});

test('formatMailtoHref trims whitespace and validates @ presence', () => {
  assert.equal(formatMailtoHref(' muvhaz@csorna.hu '), 'mailto:muvhaz@csorna.hu');
  assert.equal(formatMailtoHref('invalid-email'), '');
});

test('formatProgramAriaDate composes a readable Hungarian schedule label', () => {
  const formatted = formatProgramAriaDate(FEATURED_PROGRAMS[0]);
  assert.match(formatted, /december 13\./);
  assert.match(formatted, /17:00/);
});

test('default siteConfig passes editorial validation with only real event and Facebook-only social link', () => {
  const result = validateEditorialData(HERO_IMAGE.src, FEATURED_PROGRAMS, CONTACT_INFO);
  assert.equal(result.valid, true, result.errors.join('; '));
  assert.equal(FEATURED_PROGRAMS.length, 1);
  assert.equal(FEATURED_PROGRAMS[0].venue, 'Zenepavilon');
  assert.ok(FEATURED_PROGRAMS[0].posterSrc);
  assert.equal(CONTACT_INFO.address, '9300 Csorna, Szent István tér 36.');
  assert.equal(CONTACT_INFO.phoneDisplay, '96/261-251');
  assert.equal(CONTACT_INFO.email, 'muvhaz@csorna.hu');
  assert.equal(CONTACT_INFO.socials.length, 1);
  assert.equal(CONTACT_INFO.socials[0].name, 'Facebook');
  assert.equal(CONTACT_INFO.socials[0].url, 'https://www.facebook.com/muvhazcsorna');
  assert.equal(CONTACT_INFO.monogram, 'CSVMK');
});
