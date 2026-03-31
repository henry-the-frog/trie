// trie.js — Prefix tree

class TrieNode {
  constructor() { this.children = new Map(); this.isEnd = false; this.count = 0; }
}

export class Trie {
  constructor() { this.root = new TrieNode(); this._size = 0; }
  get size() { return this._size; }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
      node.count++;
    }
    if (!node.isEnd) { node.isEnd = true; this._size++; }
    return this;
  }

  search(word) {
    const node = this._findNode(word);
    return node?.isEnd === true;
  }

  startsWith(prefix) {
    return this._findNode(prefix) !== null;
  }

  delete(word) {
    const path = [];
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) return false;
      path.push({ node, ch });
      node = node.children.get(ch);
    }
    if (!node.isEnd) return false;
    node.isEnd = false;
    this._size--;

    // Decrement counts and prune
    for (let i = path.length - 1; i >= 0; i--) {
      const { node: parent, ch } = path[i];
      const child = parent.children.get(ch);
      child.count--;
      if (child.count === 0) parent.children.delete(ch);
    }
    return true;
  }

  // Find all words with given prefix
  autocomplete(prefix, limit = 10) {
    const node = this._findNode(prefix);
    if (!node) return [];
    const results = [];
    this._collect(node, prefix, results, limit);
    return results;
  }

  // Count words with given prefix
  prefixCount(prefix) {
    const node = this._findNode(prefix);
    return node?.count || 0;
  }

  // Longest common prefix of all words
  longestCommonPrefix() {
    let node = this.root;
    let prefix = '';
    while (node.children.size === 1 && !node.isEnd) {
      const [ch, child] = [...node.children][0];
      prefix += ch;
      node = child;
    }
    return prefix;
  }

  // Get all words
  words() {
    const results = [];
    this._collect(this.root, '', results, Infinity);
    return results;
  }

  _findNode(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return null;
      node = node.children.get(ch);
    }
    return node;
  }

  _collect(node, prefix, results, limit) {
    if (results.length >= limit) return;
    if (node.isEnd) results.push(prefix);
    for (const [ch, child] of node.children) {
      this._collect(child, prefix + ch, results, limit);
    }
  }
}
