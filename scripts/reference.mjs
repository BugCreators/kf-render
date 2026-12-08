import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import process from 'node:process';

export async function loadReference(editorRoot, fixture) {
  const reference = process.env.EDITOR_REFERENCE
    ? await readFile(process.env.EDITOR_REFERENCE)
    : execFileSync('git', ['show', 'db9b826:public/lib/kity-formula-render.all.js'], {
        cwd: editorRoot,
      });
  assert.equal(
    createHash('sha256').update(reference).digest('hex'),
    fixture.sha256,
    'Editor reference changed',
  );
  return reference.toString();
}

// Adapt the immutable legacy package only inside the regression harness.
export function referenceScript(reference) {
  return (
    '(function () { const kity = Kity.default; let legacyRenderer;\n' +
    reference.replaceAll('window.kity', 'kity').replaceAll('window.kf', 'legacyRenderer') +
    '\ndocument.renderExports = legacyRenderer; })();'
  );
}
