import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../src/index.mjs';

test('titleCase: one word', () => assert.equal(titleCase('hello'), 'Hello'));
test('titleCase: many words, mixed case', () => assert.equal(titleCase('the qUICK brown FOX'), 'The Quick Brown Fox'));
test('titleCase: extra spaces are collapsed and trimmed', () => assert.equal(titleCase('  hello   big \t world  '), 'Hello Big World'));
test('titleCase: empty string', () => assert.equal(titleCase(''), ''));
test('titleCase: only spaces gives an empty string', () => assert.equal(titleCase('   '), ''));
