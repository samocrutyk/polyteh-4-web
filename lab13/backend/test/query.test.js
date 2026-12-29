import test from 'node:test';
import assert from 'node:assert/strict';
import { parseQuery } from '../src/controllers/query.js';

test('значення за замовчуванням', () => {
  const q = parseQuery({});
  assert.equal(q.limit, 10);
  assert.equal(q.skip, 0);
});
test('фільтри та сторінка', () => {
  const q = parseQuery({ status: 'active', isOnline: 'false', page: '2', limit: '5' });
  assert.deepEqual(q.filter, { status: 'active', isOnline: false });
  assert.equal(q.skip, 5);
});
test('некоректні параметри', () => {
  for (const bad of [{ limit: '101' }, { status: 'x' }, { $where: '1' }]) {
    assert.throws(() => parseQuery(bad), { status: 400 });
  }
});
