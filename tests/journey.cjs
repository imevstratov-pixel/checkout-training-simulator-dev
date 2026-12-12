// Test fresh learner profiles in an isolated Chromium context against a static Pages URL.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {enterDemo, prepareAction, rice, coffee, dairy} = require('./register.cjs');

const base = new URL(process.argv[2] || 'http://127.0.0.1:8781/');
const widths = [320, 360, 390, 768, 1440];
const mobile = page => page.viewportSize().width < 768;
const press = (page, locator) => mobile(page) ? locator.tap() : locator.click();
const click = (page, selector) => press(page, page.locator(selector));
const heading = (page, name) => page.getByRole('heading', {name, exact:true}).waitFor();

async function checkWidth(page) {
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(width <= page.viewportSize().width + 1, 'Horizontal overflow on ' + page.url() + ': ' + width);
}

async function score(page, xp, points) {
  const xpChip = page.locator('[data-xp]');
  const pointsChip = page.locator('[data-points]');
  await xpChip.waitFor();
  await pointsChip.waitFor();
  assert.equal((await xpChip.innerText()).replace(/\s+/gu, ' ').trim(), xp + ' XP');
  assert.equal((await pointsChip.innerText()).replace(/\s+/gu, ' ').trim(), points + ' очков');
  const rank = xp < 80 ? 1 : xp < 200 ? 2 : xp < 360 ? 3 : 4;
  assert.equal(await page.locator('[data-profile] .rank').innerText(), String(rank));
  await checkWidth(page);
}

async function awards(page, ...earned) {
  await click(page, '[data-profile]');
  const award = page.locator('[data-award=first]');
  await award.waitFor();
  assert.match(await award.innerText(), /Первый зачёт/);
  const actual = await page.locator('[data-award]').evaluateAll(items =>
    Object.fromEntries(items.map(item => [item.dataset.award, item.dataset.earned])));
  const keys = ['first', 'cashier', 'admin', 'cash', 'shift', 'mentor'];
  assert.deepEqual(actual, Object.fromEntries(keys.map(key => [key, String(earned.includes(key))])));
  if (earned.length === keys.length) {
    assert.match(await page.locator('#student-profile .level-card').innerText(), /Наставник[\s\S]*9 из 9/);
  }
  await checkWidth(page);
  await click(page, '[data-profile-close]');
  await award.waitFor({state:'hidden'});
}

async function signOut(page) {
  await click(page, '[data-profile]');
  await click(page, '[data-signout]');
  await heading(page, 'Вход в тренажёр');
  await checkWidth(page);
}

async function login(page, code) {
  await page.locator('#student-code').fill(code);
  await click(page, '[data-student-login]');
  assert.ok(!page.url().includes(code), 'Participant code appeared in URL');
}

async function onboarding(page, code) {
  await heading(page, 'Вход в тренажёр');
  await checkWidth(page);
  const input = page.locator('#student-code');
  for (const invalid of ['17', '123456789', '1а23']) {
    await input.fill(invalid);
    await input.press('Enter');
    await page.locator('#code-error').waitFor();
    assert.equal(await input.getAttribute('aria-invalid'), 'true');
  }
  await login(page, code);
  await page.locator('[data-tour-scan]').waitFor();
  assert.ok(await page.locator('[data-tour-next]').isDisabled());
  await checkWidth(page);
  await click(page, '[data-tour-scan]');
  assert.match(await page.locator('.tour-check').innerText(), /110\s*₽/);
  await click(page, '[data-tour-next]');
  await page.locator('[data-tour-done]').waitFor();
  await checkWidth(page);
  await click(page, '[data-tour-done]');
  await heading(page, 'Выберите роль');
  await score(page, 0, 0);
  await awards(page);
}

async function actions(page, ids) {
  for (const id of ids) await press(page, await prepareAction(page, id));
  await page.locator('[data-go=retry]').waitFor();
}

async function profileProgress(page) {
  const code = '0182';
  await onboarding(page, code);
  await click(page, '[data-role=cashier]');
  const attempts = [
    {correct:false, xp:10, points:0},
    {correct:false, xp:10, points:0},
    {correct:true, xp:40, points:60},
    {correct:false, xp:40, points:60},
    {correct:true, xp:40, points:60}
  ];
  for (const [index, {correct, xp, points}] of attempts.entries()) {
    if (index) await click(page, '[data-go=retry]');
    await actions(page, correct ? [...rice, 'pay'] : ['scan:rice', 'pay']);
    await heading(page, correct ? 'Чек совпал с покупкой' : 'Покупатель переплатил');
    await score(page, xp, points);
    if (index === 0) await awards(page);
    if (index === 2) await awards(page, 'first');
  }

  // Sign out in mid-purchase. A different code must not see the first learner's receipt.
  await click(page, '[data-go=next]');
  await click(page, '[data-action="scan:bread"]');
  await page.locator('.total').getByText(/54\s*₽/).waitFor();
  await signOut(page);
  await login(page, '98163742');
  await click(page, '[data-tour-skip]');
  await heading(page, 'Выберите роль');
  await score(page, 0, 0);
  await awards(page);
  await signOut(page);
  await login(page, code);
  await heading(page, 'Хлеб и кофе');
  await page.locator('.total').getByText(/54\s*₽/).waitFor();
  await score(page, 40, 60);
  await awards(page, 'first');
  await actions(page, [...coffee.slice(1), 'pay']);
  await score(page, 80, 160);
  await page.reload();
  await heading(page, 'Чек совпал с покупкой');
  await score(page, 80, 160);
  await click(page, '[data-go=next]');
  await actions(page, [...dairy, 'pay']);
  await score(page, 120, 260);
  await click(page, '[data-go=next]');
  await click(page, '[data-mentor-answer="1"]');
  await score(page, 120, 260);
  await click(page, '[data-go=reset]');
  await heading(page, 'Обучение закончено');
  await click(page, '[data-ui=restart]');
  await heading(page, 'Выберите роль');
  await score(page, 120, 260);
  await awards(page, 'first', 'cashier');
  await click(page, '[data-role=admin]');
  await actions(page, ['bag', 'counter', 'row:tea', 'qty:1', 'procedure:refund', 'say:refund']);
  await heading(page, 'Вы вернули переплату');
  await score(page, 160, 360);
  await click(page, '[data-go=next]');
  await actions(page, ['bag', 'counter', 'row:juice', 'qty:1', 'procedure:refund', 'say:refund']);
  await score(page, 200, 460);
  await click(page, '[data-go=next]');
  await actions(page, ['bag', 'counter', 'row:soap', 'qty:1', 'procedure:hand', 'say:hand']);
  await score(page, 240, 560);
  await awards(page, 'first', 'cashier', 'admin');
  await click(page, '[data-go=next]');
  await click(page, '[data-mentor-answer="1"]');
  assert.match(await page.locator('.mentor-reply').innerText(), /йогурт.*пакет/);
  assert.equal(await page.locator('[data-mentor-answer="1"]').getAttribute('data-correct'),'false');
  await awards(page, 'first', 'cashier', 'admin');
  await click(page, '[data-mentor-answer="0"]');
  assert.match(await page.locator('.mentor-reply').innerText(), /Напарник/);
  await score(page, 240, 560);
  await awards(page, 'first', 'cashier', 'admin', 'mentor');
  if (page.viewportSize().width === 360) {
    await click(page, '[data-go=reset]');
    await click(page, '[data-ui=restart]');
    await missions(page, 240, 560);
    await awards(page, 'first', 'cashier', 'admin', 'cash', 'shift', 'mentor');
  }
}

async function scanBelt(page, count) {
  const items = page.locator('[data-shift-scan]');
  assert.equal(await items.count(), count);
  assert.ok(await page.locator('[data-shift-pay]').isDisabled(), 'Cannot charge before scanning');
  const basket = await items.allTextContents();
  await checkWidth(page);
  await press(page, items.first());
  for (let i=1; i<count; i++) await click(page, '[data-shift-next]');
  assert.equal(await items.count(), 0);
  await checkWidth(page);
  return basket;
}

async function payCard(page) {
  await click(page, '[data-shift-pay]');
  await checkWidth(page);
  await click(page, '[data-shift-card]');
  await page.locator('[data-shift-result=success]').waitFor();
}

async function extraMissions(page) {
  await enterDemo(page);
  await score(page, 0, 0);
  await missions(page, 0, 0);
  await awards(page, 'first', 'cash', 'shift');
}

async function missions(page, xp, points) {
  await click(page, '[data-mission=clean]');
  const basket = await scanBelt(page, 3);
  assert.equal(new Set(basket).size, 2, 'The duplicate must be a physical package');
  await click(page, '[data-shift-pay]');
  await click(page, '[data-shift-back]');
  await score(page, xp, points);
  await payCard(page);
  await score(page, xp + 40, points + 100);
  await click(page, '[data-shift-retry]');
  assert.notDeepEqual(await scanBelt(page, 3), basket, 'A replay should offer a new basket');
  await payCard(page);
  await score(page, xp + 40, points + 100);
  await click(page, '[data-shift-exit]');

  await click(page, '[data-mission=refusal]');
  await scanBelt(page, 3);
  const request = await page.locator('[data-shift-request]').innerText();
  const declined = request.match(/[А-ЯЁа-яё]+/u)[0];
  const shelf = page.locator('[data-shift-shelf]').filter({hasText:declined});
  await press(page, shelf);
  await click(page, '[data-shift-undo]');
  await press(page, shelf);
  await payCard(page);
  await score(page, xp + 80, points + 200);
  await click(page, '[data-shift-exit]');

  await click(page, '[data-mission=cash]');
  await scanBelt(page, 2);
  await click(page, '[data-shift-pay]');
  await click(page, '[data-shift-give]');
  await page.locator('[data-shift-result=error]').waitFor();
  await score(page, xp + 90, points + 200);
  await click(page, '[data-shift-retry]');
  await scanBelt(page, 2);
  await click(page, '[data-shift-pay]');
  const paid = Number(await page.locator('[data-shift-paid]').getAttribute('data-shift-paid'));
  const bill = Number(await page.locator('[data-shift-total]').getAttribute('data-shift-total'));
  const change = paid - bill;
  assert.ok(change > 0 && bill > 0);
  await click(page, '[data-shift-coin="1"]');
  await click(page, '[data-shift-clear]');
  assert.match(await page.locator('[data-shift-tray]').innerText(), /^0\s*₽$/);
  let rest = change;
  for (const value of [200, 100, 50, 10, 5, 2, 1]) {
    while (rest >= value) {
      await click(page, '[data-shift-coin="' + value + '"]');
      rest -= value;
    }
  }
  assert.equal(parseInt(await page.locator('[data-shift-tray]').innerText(), 10), change);
  await checkWidth(page);
  await click(page, '[data-shift-give]');
  await page.locator('[data-shift-result=success]').waitFor();
  await score(page, xp + 120, points + 260);
  await click(page, '[data-shift-exit]');
  await heading(page, 'Выберите роль');
  await page.reload();
  await heading(page, 'Выберите роль');
  await score(page, xp + 120, points + 260);
}

async function reviewLinks(page) {
  const screens = [
    ['login', '#student-code'],
    ['tour', '[data-tour-scan]'],
    ['tour/levels', '[data-tour-done]'],
    ['practice/clean', '[data-shift-scan]'],
    ['practice/refusal', '[data-shift-scan]'],
    ['practice/cash', '[data-shift-paid]']
  ];
  for (const [hash, selector] of screens) {
    // Load the link as a separate document, as a recipient opening a review comment would.
    await page.goto('about:blank');
    await page.goto(new URL('?review=1#' + hash, base).href);
    await page.locator(selector).first().waitFor();
    await page.locator('[data-review-send]').waitFor();
    assert.equal(new URL(page.url()).hash, '#' + hash);
    assert.equal(await page.locator('h1:visible').count(), 1);
    await checkWidth(page);
    if (hash === 'login') await page.locator('.student-art').evaluate(image => image.decode());
    if (hash.startsWith('practice/')) {
      await score(page, 0, 0);
      await click(page, '[data-shift-exit]');
      await heading(page, 'Выберите роль');
    }
  }
}

async function run(browser, width, scenario) {
  const touch = width < 768;
  const page = await browser.newPage({
    viewport:{width, height:touch ? 780 : 900}, hasTouch:touch, isMobile:touch, reducedMotion:'reduce'
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(6000);
  try {
    await page.goto(base.href);
    assert.ok(await page.locator('html[data-pages]').count(), 'A static demo URL is required');
    await scenario(page);
    assert.deepEqual(errors, [], 'Browser emitted JS errors');
    console.log('PASS ' + width + ' px — ' + scenario.name);
  } catch (error) {
    throw new Error(width + ' px, ' + scenario.name + ', ' + page.url() + ': ' + (errors.join(', ') || error.stack));
  } finally { await page.context().close(); }
}

async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try {
    for (const width of widths) {
      const flows = [profileProgress, extraMissions];
      if (width === 360 || width === 1440) flows.push(reviewLinks);
      await Promise.all(flows.map(fn => run(browser, width, fn)));
    }
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
