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
  assert.match(formatted, /december 12\./);
  assert.match(formatted, /19:00/);
});

test('default siteConfig passes editorial validation with 10 real events, no ice rink, and updated opening hours', () => {
  const result = validateEditorialData(HERO_IMAGE.src, FEATURED_PROGRAMS, CONTACT_INFO);
  assert.equal(result.valid, true, result.errors.join('; '));
  assert.equal(FEATURED_PROGRAMS.length, 10);
  assert.equal(
    FEATURED_PROGRAMS.some((item) => item.id.includes('jegpalya')),
    false
  );

  const expectedFacebookUrls = [
    'https://www.facebook.com/events/1464850315733858',
    'https://www.facebook.com/photo/?fbid=1806117294853601&set=a.501609855304358',
    'https://www.facebook.com/events/1131186673218579',
    'https://www.facebook.com/events/2301015817141447',
    'https://www.facebook.com/events/1719145786495946',
    'https://www.facebook.com/events/1123066330625786',
    'https://www.facebook.com/events/1186175503985407',
    'https://www.facebook.com/events/1545812467371563',
  ];
  const actualFacebookUrls = FEATURED_PROGRAMS.map((p) => p.facebookEventUrl).filter(Boolean);
  for (const url of expectedFacebookUrls) {
    assert.ok(actualFacebookUrls.includes(url), `Missing Facebook event URL: ${url}`);
  }

  for (const item of FEATURED_PROGRAMS) {
    assert.ok(item.posterSrc, `Missing posterSrc for ${item.id}`);
  }

  assert.equal(CONTACT_INFO.address, '9300 Csorna, Szent István tér 36.');
  assert.equal(CONTACT_INFO.phoneDisplay, '96/261-251');
  assert.equal(CONTACT_INFO.email, 'muvhaz@csorna.hu');
  assert.equal(CONTACT_INFO.openingNote, 'Ügyfélszolgálat és jegypénztár: H–P 08:00–15:30');
  assert.equal(CONTACT_INFO.socials.length, 1);
  assert.equal(CONTACT_INFO.socials[0].name, 'Facebook');
  assert.equal(CONTACT_INFO.socials[0].url, 'https://www.facebook.com/muvhazcsorna');
  assert.equal(CONTACT_INFO.monogram, 'CSVMK');
});
