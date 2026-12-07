import assert from 'node:assert/strict';
import process from 'node:process';
import { spawnSync } from 'node:child_process';

assert.ok(process.env.BROWSER_EXECUTABLE, 'Set BROWSER_EXECUTABLE to a Chromium 86 executable.');
const env = { ...process.env, EXPECTED_BROWSER_MAJOR: '86', COMPARE_EDITOR_REFERENCE: '1' };
for (const script of ['scripts/check-browser.mjs', 'scripts/check-editor.mjs']) {
  const result = spawnSync(process.execPath, [script], { env, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
