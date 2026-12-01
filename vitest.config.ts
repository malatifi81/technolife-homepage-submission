import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  test: {
    include: ['src/tests/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/utils/**', 'src/contexts/cartReducer.ts', 'src/data/index.ts'],
      // آستانه‌ها بر پایه‌ی اندازه‌گیری واقعی (Node test coverage: خط ۹۸٪، شاخه ۹۰٪)؛ vitest ممکن است کمی متفاوت بشمارد
      thresholds: { lines: 90, statements: 90, branches: 80, functions: 75 },
    },
  },
});
