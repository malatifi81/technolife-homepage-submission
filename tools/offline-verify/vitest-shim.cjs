// شیم محلی فقط برای اجرای تست‌ها بدون vitest واقعی (در ZIP/Git قرار نمی‌گیرد)
const assert = require('node:assert/strict');
const tests = []; let prefix = [];
exports.describe = (n, f) => { prefix.push(n); f(); prefix.pop(); };
exports.it = exports.test = (n, f) => tests.push([[...prefix, n].join(' › '), f]);
const mk = (a, neg = false) => { const t = (c, m) => { if (neg ? c : !c) assert.fail(m); };
  return { toBe: (e) => t(Object.is(a, e), `expected ${JSON.stringify(a)} ${neg?'not ':''}to be ${JSON.stringify(e)}`),
  toEqual: (e) => { let ok = true; try { assert.deepStrictEqual(a, e); } catch { ok = false; } t(ok, `expected ${JSON.stringify(a)} ${neg?'not ':''}to equal ${JSON.stringify(e)}`); },
  toBeGreaterThan: (e) => t(a > e, `${a} > ${e}`), toBeLessThan: (e) => t(a < e, `${a} < ${e}`),
  toBeTruthy: () => t(!!a, `expected truthy, got ${JSON.stringify(a)}`), toBeNull: () => t(a === null, `expected null, got ${a}`),
  toHaveLength: (n) => t(a.length === n, `length ${a.length} !== ${n}`), toContain: (x) => t(a.includes(x), `missing ${x}`) }; };
exports.expect = (a) => ({ ...mk(a), not: mk(a, true) });
process.on('beforeExit', async () => { if (global.__ran) return; global.__ran = true; let pass = 0, fail = 0;
  for (const [n, f] of tests) { try { await f(); pass++; console.log('  ✓', n); } catch (e) { fail++; console.log('  ✗', n, '\n     ', e.message); } }
  console.log(`\n${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0; });
