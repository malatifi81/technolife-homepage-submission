const nt = require('node:test'); const assert = require('node:assert/strict');
exports.describe = nt.describe; exports.it = exports.test = nt.it;
const mk = (a, neg = false) => { const t = (c, m) => { if (neg ? c : !c) assert.fail(m); };
  return { toBe: (e) => t(Object.is(a, e), `expected ${JSON.stringify(a)} to be ${JSON.stringify(e)}`),
  toEqual: (e) => { let ok = true; try { assert.deepStrictEqual(a, e); } catch { ok = false; } t(ok, `expected ${JSON.stringify(a)} to equal ${JSON.stringify(e)}`); },
  toBeGreaterThan: (e) => t(a > e, `${a} > ${e}`), toBeLessThan: (e) => t(a < e, `${a} < ${e}`),
  toBeTruthy: () => t(!!a, 'truthy'), toBeNull: () => t(a === null, 'null'), toHaveLength: (n) => t(a.length === n, `length ${a.length} !== ${n}`), toContain: (x) => t(a.includes(x), 'contain') }; };
exports.expect = (a) => ({ ...mk(a), not: mk(a, true) });
