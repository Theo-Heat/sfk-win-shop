import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/index.mjs';

test('slugify: spaces become single dashes', () => assert.equal(slugify('hello big  world'), 'hello-big-world'));
test('slugify: lowercases', () => assert.equal(slugify('Hello World'), 'hello-world'));
test('slugify: punctuation is removed', () => assert.equal(slugify('Hello, World! (v2.0)'), 'hello-world-v2-0'));
test('slugify: repeated dashes collapse and edge dashes are trimmed', () => assert.equal(slugify('--a---b--'), 'a-b'));
test('slugify: only punctuation gives an empty slug', () => assert.equal(slugify('?!'), ''));
