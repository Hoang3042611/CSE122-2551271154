const { chromium } = require('playwright-core');
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const errors = [];
    const p = await browser.newPage({ viewport: { width: 1300, height: 850 } });
    p.setDefaultTimeout(4000);
    p.on('pageerror', (e) => errors.push(String(e)));
    p.on('requestfailed', (r) => errors.push(r.url()));
    await p.goto(pathToFileURL(require('node:path').join(__dirname, '..', 'index.html')).href);
    await p.waitForURL('**/index.html');
    await p.waitForLoadState('load');
    await p.evaluate(() => Promise.all([...document.images].map(img => img.decode())));
    for (const width of [1300, 768, 320, 360]) {
      await p.setViewportSize({ width, height: 800 });
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            [...document.images].every((el) => el.naturalWidth > 0) &&
            typeof bootstrap === 'object',
        ),
        ' width ' + width,
      );
    }

    assert.equal(await p.locator('h1:visible').count(), 1);
    assert.deepEqual(
      await p.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
        const broken = ids.filter((id, index) => ids.indexOf(id) !== index);
        for (const node of document.querySelectorAll(
          'a[href^="#"],[data-bs-target],[aria-controls],[aria-describedby],[aria-labelledby],label[for]',
        )) {
          for (const key of [
            'href',
            'data-bs-target',
            'aria-controls',
            'aria-describedby',
            'aria-labelledby',
            'for',
          ]) {
            const ref = node.getAttribute(key);
            if (ref && !document.getElementById(ref.replace(/^#/, ''))) broken.push(ref);
          }
        }
        for (const img of document.images)
          if (
            !img.alt ||
            img.naturalWidth !== Number(img.getAttribute('width')) ||
            img.naturalHeight !== Number(img.getAttribute('height'))
          )
            broken.push(img.src);
        return broken;
      }),
      [],
    );
    await p.emulateMedia({ colorScheme: 'dark' });
    await p.waitForSelector('html[data-bs-theme="dark"]');
    await p.click('#theme');
    await p.reload();
    assert.equal(await p.getAttribute('html', 'data-bs-theme'), 'light');

    for (const button of await p.locator('[data-place]').all()) {
      await button.click();
      await p.waitForSelector('#detail.show');
      assert.equal(await p.textContent('#place'), await button.getAttribute('data-place'));
      await p.click('#book');
      assert(await p.isDisabled('#book'));
      await p.click('#detail .btn-secondary');
      await p.waitForSelector('#detail', { state: 'hidden' });
    }

    await p.click('[data-bs-target="#faq1"]');
    await p.waitForSelector('#faq1.show');
    assert.equal(await p.locator('.accordion-collapse.show').count(), 1);
    await p.keyboard.press('Home');
    assert(await p.locator('[data-bs-target="#faq0"]').evaluate((el) => el === document.activeElement));
    assert.deepEqual(errors, []);
    console.log('OK');
  } finally {
    await browser.close();
  }
})();
