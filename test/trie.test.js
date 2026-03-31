import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Trie } from '../src/index.js';

describe('Insert and search', () => {
  it('should find inserted words', () => {
    const t = new Trie();
    t.insert('hello').insert('world');
    assert.equal(t.search('hello'), true);
    assert.equal(t.search('world'), true);
    assert.equal(t.search('hell'), false);
  });
  it('should track size', () => {
    const t = new Trie();
    t.insert('a').insert('b').insert('c');
    assert.equal(t.size, 3);
  });
  it('should not double-count duplicates', () => {
    const t = new Trie();
    t.insert('hello').insert('hello');
    assert.equal(t.size, 1);
  });
});

describe('startsWith', () => {
  it('should check prefixes', () => {
    const t = new Trie();
    t.insert('hello').insert('help');
    assert.equal(t.startsWith('hel'), true);
    assert.equal(t.startsWith('hex'), false);
  });
});

describe('Delete', () => {
  it('should delete words', () => {
    const t = new Trie();
    t.insert('hello').insert('help');
    assert.equal(t.delete('hello'), true);
    assert.equal(t.search('hello'), false);
    assert.equal(t.search('help'), true);
    assert.equal(t.size, 1);
  });
  it('should return false for non-existent', () => {
    const t = new Trie();
    assert.equal(t.delete('nope'), false);
  });
});

describe('Autocomplete', () => {
  it('should suggest completions', () => {
    const t = new Trie();
    ['apple', 'app', 'application', 'banana'].forEach(w => t.insert(w));
    const results = t.autocomplete('app');
    assert.deepEqual(results.sort(), ['app', 'apple', 'application']);
  });
  it('should respect limit', () => {
    const t = new Trie();
    ['a', 'ab', 'abc', 'abcd'].forEach(w => t.insert(w));
    assert.equal(t.autocomplete('a', 2).length, 2);
  });
});

describe('Prefix count', () => {
  it('should count words with prefix', () => {
    const t = new Trie();
    ['car', 'card', 'care', 'cart', 'cat'].forEach(w => t.insert(w));
    assert.equal(t.prefixCount('car'), 4);
    assert.equal(t.prefixCount('cat'), 1);
  });
});

describe('Longest common prefix', () => {
  it('should find LCP', () => {
    const t = new Trie();
    ['flower', 'flow', 'flight'].forEach(w => t.insert(w));
    assert.equal(t.longestCommonPrefix(), 'fl');
  });
  it('should return empty for divergent words', () => {
    const t = new Trie();
    ['abc', 'xyz'].forEach(w => t.insert(w));
    assert.equal(t.longestCommonPrefix(), '');
  });
});

describe('Words', () => {
  it('should list all words', () => {
    const t = new Trie();
    ['cat', 'car', 'card'].forEach(w => t.insert(w));
    assert.deepEqual(t.words().sort(), ['car', 'card', 'cat']);
  });
});
