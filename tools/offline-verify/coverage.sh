#!/bin/bash
# پوشش کد بدون vitest: Node test runner + tsx + شیم node:test. ENV: TSX_LOADER (مسیر tsx/dist/loader.mjs)
set -e
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
cp -r src package.json tsconfig.json "$work"/
mkdir -p "$work/node_modules/vitest"
cat > "$work/node_modules/vitest/package.json" <<'J'
{"name":"vitest","main":"index.js"}
J
cp tools/offline-verify/vitest-node-test-shim.cjs "$work/node_modules/vitest/index.js"
cd "$work"
node --import "${TSX_LOADER:-tsx}" --test --experimental-test-coverage --enable-source-maps \
  --test-coverage-include='src/utils/**' --test-coverage-include='src/contexts/cartReducer.ts' \
  --test-coverage-include='src/data/index.ts' src/tests/*.test.ts 2>&1 | grep -E "^# (tests|pass|fail)|all files|\.ts +\|"
