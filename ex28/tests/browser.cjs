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

    await p.waitForFunction(
      () => document.querySelectorAll('.carousel-item')[1].classList.contains('active'),
      null,
      { timeout: 8000 },
    );
    await p.click('#pause');
    await p.click('.carousel-control-next');
    await p.waitForSelector('.carousel-item:nth-child(3).active');
    await p.click('.carousel-control-prev');
    await p.waitForSelector('.carousel-item:nth-child(2).active');
    await p.click('[data-bs-slide-to="0"]');
    await p.waitForSelector('.carousel-item:first-child.active');
    for (const id of ['plan', 'cost', 'intro']) {
      await p.click('#' + id + '-tab');
      await p.waitForSelector('#' + id + '.show');
    }

    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.reload();
    assert.equal(await p.textContent('#pause'), 'Tiếp tục');
    assert.deepEqual(errors, []);
    console.log('OK');
  } finally {
    await browser.close();
  }
})();
