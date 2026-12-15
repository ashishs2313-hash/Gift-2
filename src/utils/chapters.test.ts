import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAPTERS,
  getAdjacentChapter,
  getChapterMeta,
  parseViewFromSearch,
} from './chapters';

test('CHAPTERS exposes all four experiences in curated order', () => {
  assert.deepEqual(
    CHAPTERS.map((c) => c.id),
    ['lovelanguage', 'eyes', 'together', 'souls'],
  );
  assert.equal(getChapterMeta('together').viewportLocked, false);
  assert.equal(getChapterMeta('lovelanguage').viewportLocked, true);
  assert.equal(getChapterMeta('eyes').viewportLocked, true);
  assert.equal(getChapterMeta('souls').viewportLocked, true);
});

test('parseViewFromSearch resolves cover, aliases, numeric indices, and autostart', () => {
  assert.equal(parseViewFromSearch(''), 'cover');
  assert.equal(parseViewFromSearch('?chapter=unknown'), 'cover');
  assert.equal(parseViewFromSearch('?autostart=1'), 'lovelanguage');
  assert.equal(parseViewFromSearch('?chapter=eyes'), 'eyes');
  assert.equal(parseViewFromSearch('?chapter=togetherr'), 'together');
  assert.equal(parseViewFromSearch('?chapter=Soullss'), 'souls');
  assert.equal(parseViewFromSearch('?chapter=1'), 'lovelanguage');
  assert.equal(parseViewFromSearch('?chapter=4&autostart=1'), 'souls');
});

test('getAdjacentChapter steps cleanly within bounds', () => {
  assert.equal(getAdjacentChapter('lovelanguage', -1), null);
  assert.equal(getAdjacentChapter('lovelanguage', 1), 'eyes');
  assert.equal(getAdjacentChapter('eyes', 1), 'together');
  assert.equal(getAdjacentChapter('together', 1), 'souls');
  assert.equal(getAdjacentChapter('souls', 1), null);
  assert.equal(getAdjacentChapter('souls', -1), 'together');
});
