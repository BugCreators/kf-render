import assert from 'node:assert/strict';
import process from 'node:process';
import { chromium } from 'playwright';

export async function launchBrowser() {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}),
  });
  const version = browser.version();
  if (process.env.EXPECTED_BROWSER_MAJOR) {
    try {
      assert.equal(
        version.split('.')[0],
        process.env.EXPECTED_BROWSER_MAJOR,
        'Use the real target browser binary, rather than changing its user agent.',
      );
    } catch (error) {
      await browser.close();
      throw error;
    }
  }
  console.log('Browser engine: Chromium ' + version);
  return browser;
}
