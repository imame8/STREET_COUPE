const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const pages = ['index.html', 'coupes.html', 'galerie.html'];
const local = (value) => !/^(?:https?:|tel:|mailto:|#)/.test(value);

test('all local links, image views and scripts exist with exact filename case', () => {
  const files = new Set(fs.readdirSync(root));
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    for (const match of html.matchAll(/(?:src|href|data-front|data-back)="([^"]+)"/g)) {
      const target = match[1];
      if (local(target)) assert.ok(files.has(target.split('#')[0].replace(/^\.\//, '')), `${page}: ${target}`);
    }
    for (const match of html.matchAll(/href="([^"]*#[^"]+)"/g)) {
      const [filename, anchor] = match[1].split('#');
      const destination = fs.readFileSync(path.join(root, filename || page), 'utf8');
      assert.ok(destination.includes(`id="${anchor}"`), `${page}: anchor ${match[1]}`);
    }
  }
});

test('every one of the 60 catalogue styles has two available image views', () => {
  const source = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
  const values = vm.runInNewContext(source.slice(source.indexOf('const cutImageByName'), source.indexOf("document.querySelectorAll('[data-cut-category]')")) + '\n({cutImageByName, cutGroups})');
  const names = Object.values(values.cutGroups).flat();
  assert.equal(names.length, 60);
  assert.equal(new Set(names).size, 60);
  const files = new Set(fs.readdirSync(root));
  for (const name of names) {
    assert.equal(values.cutImageByName[name]?.length, 2, name);
    for (const file of values.cutImageByName[name]) assert.ok(files.has(file), `${name}: ${file}`);
  }
});

test('contact is a phone/maps link, with no misleading reservation submission', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /href="tel:\+33983840425"/);
  assert.match(html, /https:\/\/maps.google.com/);
  assert.doesNotMatch(html, /<form|action="|rendez-vous confirmé/i);
});
