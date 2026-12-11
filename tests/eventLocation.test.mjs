import assert from 'node:assert/strict';
import { test } from 'node:test';

import { findWebLink, locationLink } from '../src/utils/eventLocation.ts';

test('findWebLink finds a meeting link inside other text and drops trailing punctuation', () => {
  assert.equal(findWebLink('https://meet.google.com/abc-defg-hij'), 'https://meet.google.com/abc-defg-hij');
  assert.equal(findWebLink('Room 4 or (https://zoom.us/j/123?pwd=x).'), 'https://zoom.us/j/123?pwd=x');
  assert.equal(findWebLink('Václavské náměstí 1, Praha'), null);
});

test('locationLink opens a web link as it is', () => {
  assert.deepEqual(locationLink('  https://f1tv.formula1.com/ '), {
    url: 'https://f1tv.formula1.com/',
    isWebLink: true,
  });
});

test('locationLink searches anything else on Google Maps', () => {
  assert.deepEqual(locationLink('Václavské náměstí 1, Praha'), {
    url: 'https://www.google.com/maps/search/?api=1&query=V%C3%A1clavsk%C3%A9%20n%C3%A1m%C4%9Bst%C3%AD%201%2C%20Praha',
    isWebLink: false,
  });
});

test('locationLink gives nothing for a blank location, and never a non-web link', () => {
  assert.equal(locationLink('   '), null);
  assert.equal(locationLink('javascript:alert(1)').isWebLink, false);
});
