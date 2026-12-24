const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto(pathToFileURL(join(__dirname, '..', 'index.html')).href);
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    for (const mode of ['light', 'dark']) {
      if (mode === 'dark') await page.click('#theme');
      assert.equal(await page.getAttribute('html', 'data-bs-theme'), mode);
      for (const width of [360, 1300]) {
        await page.setViewportSize({ width, height: 850 });
        await page.mouse.move(0, 0);
        const issues = await page.evaluate(async () => {
          const result = await axe.run({
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }
          });
          return result.violations.map(rule => ({
            rule: rule.id, selectors: rule.nodes.map(node => node.target)
          }));
        });
        assert.deepEqual(issues, [], mode + ' ' + width + ': ' + JSON.stringify(issues));
      }
    }
    console.log('Accessibility checks passed');
  } finally {
    await browser.close();
  }
})();
