import { spawnSync } from 'node:child_process';

const steps = ['format:check', 'lint', 'typecheck', 'test:coverage', 'build'];

for (const step of steps) {
  console.log(`\n▶ npm run ${step}`);
  const r = spawnSync('npm', ['run', step], { stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error(`✖ ${step} failed`);
    process.exit(r.status ?? 1);
  }
}
console.log('\n✔ validate passed (E2E جداگانه: npm run test:e2e)');
