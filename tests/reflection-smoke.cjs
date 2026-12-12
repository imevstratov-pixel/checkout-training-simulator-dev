// Run against a static preview or an isolated local server with the public browser stack.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const register = require('./register.cjs');

async function payFor(page, product) {
  const scan = await register.prepareAction(page, 'scan:' + product);
  await scan.tap();
  const card = await register.prepareAction(page, 'pay');
  await card.tap();
}

async function main() {
  const base = new URL(process.argv[2]);
  base.search = 'review=1';
  base.hash = 'cashier/0/review';
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try {
    const page = await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
    await page.goto(base.href);
    const isPages = await page.locator('html').evaluate(el => el.hasAttribute('data-pages'));
    if (!isPages) {
      await page.goto(new URL('.', base).href);
      await register.enterDemo(page);
      await page.locator('[data-role=cashier]').click();
      await payFor(page, 'rice');
    }
    const rule = page.locator('.recall-rule');
    assert.equal(await rule.locator('summary').innerText(),'Сверить свой ответ');
    assert.equal(await rule.locator('p').isVisible(),false);
    await rule.locator('summary').click();
    assert.match(await rule.locator('p').innerText(),/пачек/);
    await page.locator('[data-module-score="4"]').click();
    await page.getByText('Сохранили вашу оценку — 4 из 5.').waitFor();
    await page.reload();
    await page.locator('[data-module-score="4"][aria-pressed=true]').waitFor();
    await page.locator('[data-go=next]').click();
    for (const product of ['bread','yogurt']) {
      await payFor(page, product);
      await page.locator('.recall-rule summary').waitFor();
      await page.locator('[data-go=next]').click();
    }
    const form = page.locator('#course-feedback');
    await form.getByText('9',{exact:true}).click();
    await form.locator('[name=text]').fill('Пересчитал пачки на ленте.');
    await form.locator('[data-voice=start]').click();
    await form.locator('[data-voice=cancel]').click();
    await form.locator('[data-voice=start]').click();
    await form.locator('output').getByText('0:01').waitFor();
    await form.locator('[data-voice=stop]').click();
    assert.equal(await form.locator('[name=text]').inputValue(),'Пересчитал пачки на ленте.');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await form.locator('[data-go=survey]').click();
    await page.getByText('Ответ сохранён.', {exact:true}).waitFor();
    await page.reload();
    await page.getByText('Ответ сохранён.', {exact:true}).waitFor();
    await page.locator('[data-go=reset]').click();
    if (isPages) {
      const rows = await page.evaluate(() => Object.keys(localStorage)
        .filter(k => k.startsWith('checkout-demo:') && k.includes(':answers:')).map(k => JSON.parse(localStorage[k])));
      assert.equal(rows.length,1);
      assert.deepEqual(rows[0].modules,{'0':4});
      assert.equal(rows[0].nps,9);
      assert.equal(rows[0].text,'Пересчитал пачки на ленте.');
      assert.ok(rows[0].simulatedVoiceSeconds >= 1);
    }
    console.log('PASS reflection: recall before reveal, 1-tap module CSI, NPS + factual answer, simulated voice cancel/stop, refresh and retained feedback at 360px.');
  } finally { await browser.close(); }
}

main().catch(error => {console.error(error);process.exitCode=1;});
