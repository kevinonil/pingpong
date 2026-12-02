const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try {
    await page.goto('http://127.0.0.1:8000', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Start training/i }).click();
    await page.waitForTimeout(1800);
    const episodes = Number((await page.locator('#episodes').innerText()).replace(/,/g, ''));
    assert.ok(episodes > 0, 'training should complete at least one episode');
    await page.getByRole('button', { name: /Pause/i }).click();
    await page.waitForTimeout(500);
    const pausedAt = await page.locator('#episodes').innerText();
    await page.waitForTimeout(500);
    assert.equal(await page.locator('#episodes').innerText(), pausedAt, 'episode count should stop while paused');
    await page.getByRole('button', { name: /Watch AI/i }).click();
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: /Play against AI/i }).click();
    await page.locator('#game').dispatchEvent('pointermove', { clientX: 700, clientY: 250 });
    await page.keyboard.press('ArrowDown');
    await page.getByRole('button', { name: /Save model/i }).click();
    await page.getByRole('button', { name: /Load model/i }).click();
    assert.equal(errors.length, 0, 'browser should not report runtime errors: ' + errors.join('; '));
    console.log('PASS: training, pause, watch, player controls, save/load; episodes=' + episodes);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
