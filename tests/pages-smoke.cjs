// Run against a staging or published Pages URL with Playwright's Chromium.
// Example: node tests/pages-smoke.cjs https://user.github.io/project/
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const register = require('./register.cjs');

if (!process.argv[2]) throw Error('Pass the GitHub Pages or local static preview URL.');
const base = new URL(process.argv[2]);
if (!base.pathname.endsWith('/')) base.pathname += '/';

const errors = [];
const unexpectedRequests = [];

async function openPage(browser, mobile = false, review = false) {
  const profile = mobile
    ? {viewport: {width: 360, height: 780}, isMobile: true, hasTouch: true}
    : {viewport: {width: 1440, height: 900}, permissions: ['clipboard-read', 'clipboard-write']};
  const context = await browser.newContext(profile);
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    const url = new URL(request.url());
    if (['http:', 'https:'].includes(url.protocol) &&
        (request.method() !== 'GET' || url.origin !== base.origin)) {
      unexpectedRequests.push([request.method(), url.origin, url.pathname]);
    }
  });
  const url = new URL(base);
  if (review) {
    url.searchParams.set("review", "1");
    url.hash = 'welcome';
  }
  const result = await page.goto(url.href);
  assert.ok(result && result.ok(), 'Could not load preview: ' + result?.status());
  if (review) await heading(page, 'Выберите роль');
  else await register.enterDemo(page);
  await checkWidth(page);
  return page;
}

async function checkWidth(page) {
  const {content, viewport} = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  assert.ok(content <= viewport + 1, 'Viewport ' + viewport + ', content ' + content);
}

async function actions(page, ids) {
  const touch = await page.evaluate(() => navigator.maxTouchPoints > 0);
  for (const id of ids) {
    const button = await register.prepareAction(page, id);
    if (touch) await button.tap();
    else await button.click();
    await checkWidth(page);
  }
}
function next(page) { return page.locator('[data-go="next"]').click(); }
function heading(page, text) { return page.getByRole('heading', {name: text, exact: true}).waitFor(); }

async function cashier(browser) {
  const page = await openPage(browser, true);
  await page.locator('[data-role=cashier]').click();
  await actions(page, ['hint','inspect',...register.rice]);
  await page.locator('[data-nav=undo]').click();
  assert.match(await page.locator('.total').innerText(), /180\s*₽/);
  await actions(page,['dec:rice','pay']);
  await heading(page, 'Чек совпал с покупкой');
  await page.locator('.recall-rule summary').click();
  await page.locator('.recall-explanation').waitFor();
  await page.locator('[data-module-score="4"]').click();
  await page.locator('[data-module-score="4"][aria-pressed=true]').waitFor();
  await next(page);
  await heading(page, 'Хлеб и кофе');
  assert.equal(await page.locator('[data-action=hint]').count(), 0);
  await actions(page, [...register.coffeeScans, 'pay']);
  await heading(page, 'Покупатель переплатил');
  await page.getByText(/Переплата — 340 ₽/).waitFor();
  await page.locator('[data-go=retry]').click();
  await actions(page, ['ask', 'escalate', ...register.coffee, 'pay']);
  // The card animation can still be playing. Refreshing now must keep this payment.
  const paid = await page.evaluate(() => window.pagesLearner.request('state'));
  assert.equal(paid.screen, 'review', 'A card touch must commit the receipt before the animation finishes');
  assert.equal(paid.case.total, 734);
  await page.reload();
  await heading(page, 'Чек совпал с покупкой');
  const resumed = await page.evaluate(() => window.pagesLearner.request('state'));
  assert.equal(resumed.revision, paid.revision, 'Reload must not re-submit payment');
  assert.equal(resumed.attemptNo, 2);
  await page.locator('.paid-details summary').click();
  assert.match(await page.locator('.total').innerText(), /734\s*₽/);
  await next(page);
  await actions(page, [...register.dairy, 'pay']);
  await heading(page, 'Чек совпал с покупкой');
  await page.locator('.paid-details summary').click();
  assert.match(await page.locator('.total').innerText(), /180\s*₽/);
  await next(page);
  await heading(page, 'Ваш результат');
  const summary = page.locator('.summary-list li');
  assert.match(await summary.first().innerText(), /Первая попытка — ошибка.*Всего попыток — 2.*Последняя — зачёт/s);
  assert.match(await summary.last().innerText(), /Первая попытка — зачёт/);
  await page.locator('.rating-option').filter({has:page.locator('input[value="10"]')}).click();
  await page.locator('[data-voice=start]').click();
  await page.locator('[data-voice=cancel]').click();
  await page.locator('[data-voice=start]').click();
  await page.waitForFunction(() => Number(document.querySelector('.voice-demo output')?.value?.split(':')[1]) >= 1);
  await page.locator('[data-voice=stop]').click();
  assert.ok(Number(await page.locator('.voice-demo').getAttribute('data-voice-seconds')) >= 1);
  await page.locator('textarea[name=text]').fill('Проверка публикации: количество товара.');
  await page.locator('[data-go=survey]').click();
  await page.getByText('Ответ сохранён.', {exact: true}).waitFor();
  await page.reload();
  await page.getByText('Ответ сохранён.', {exact: true}).waitFor();
  await page.locator('[data-go=reset]').click();
  await heading(page, 'Обучение закончено');
  await page.getByRole('button',{name:'Начать заново'}).click();
  await heading(page, 'Выберите роль');
  await page.context().close();
  console.log('PASS mobile 360×780 — 3 cashier cases, overpayment, repeat, reload, survey, start over.');
}

async function administrator(browser) {
  const page = await openPage(browser);
  await page.locator('[data-role=admin]').click();
  for (const [product, procedure] of [['tea','refund'], ['juice','refund'], ['soap','hand']]) {
    await actions(page, ['bag', 'counter', 'row:' + product, 'qty:1', 'procedure:' + procedure]);
    if (product === 'juice') await page.reload();
    await actions(page, ['say:' + procedure]);
    await heading(page, procedure === 'refund' ? 'Вы вернули переплату' : 'Покупатель забрал мыло');
    await next(page);
  }
  await heading(page, 'Вы справились с обеими покупками с первого раза');
  await page.context().close();
  console.log('PASS desktop 1440×900 — 3 administrator cases, reload, refund and delivery, first-attempt summary.');
}

const issueEndpoint = 'https://github.com/imevstratov-pixel/checkout-training-simulator-dev/issues/new';
const published = 'https://imevstratov-pixel.github.io/checkout-training-simulator-dev/';

async function verifyDraft(browser, page, note, hash, pageTitle) {
  const dialog = page.getByRole('dialog', {name:'Все правки к прототипу'});
  await dialog.waitFor();
  const link = dialog.getByRole('link', {name:'Открыть черновик в GitHub'});
  const expected = new URL(await link.getAttribute('href'));
  assert.equal(expected.origin + expected.pathname, issueEndpoint);
  assert.match(expected.searchParams.get('title'), /Прототип/);
  const body = expected.searchParams.get('body');
  assert.ok(body.includes(note), 'Exact comment missing from issue description.');
  const screenUrl = new URL('?review=1' + hash, published);
  assert.ok(body.includes(screenUrl.href), 'Exact screen link missing from issue.');
  // Intercept only the final external form navigation. Never sign in or publish a test issue.
  const context = page.context();
  await context.route(issueEndpoint + '*', route => route.fulfill({contentType:'text/html', body:'<title>New issue form</title>'}));
  const opened = context.waitForEvent('page');
  await link.click();
  const form = await opened;
  await form.waitForURL(expected.href);
  await form.close();
  const reviewer = await browser.newContext();
  try {
    const clean = await reviewer.newPage();
    const target = new URL('?' + screenUrl.searchParams + hash, base);
    await clean.goto(target.href);
    await heading(clean, pageTitle);
    assert.equal(new URL(clean.url()).hash, hash);
  } finally { await reviewer.close(); }
}

async function agentation(browser) {
  const page = await openPage(browser, false, true);
  await page.locator('[data-role=cashier]').click();
  await heading(page, 'Покупатель спешит');
  await page.getByRole('button', {name: 'Start feedback mode', exact: true}).click();
  await page.getByRole('heading', {name: 'Покупатель спешит'}).click();
  const field = page.locator('[data-annotation-popup] textarea');
  const note = 'QA Agentation — проверить заголовок учебной покупки.';
  await field.fill(note);
  await field.press('Enter');
  await page.getByRole('button', {name: 'Copy feedback', exact: true}).click();
  await page.waitForFunction(expected => navigator.clipboard.readText().then(text => text.includes(expected)), note);
  const feedback = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(feedback.includes('#cashier/0/case'), 'No learner screen in clipboard.');
  await page.locator('[data-review-send]').click();
  await verifyDraft(browser,page,note,'#cashier/0/case','Покупатель спешит');
  await page.context().close();
  console.log('PASS Agentation desktop — exact annotation in clipboard, correct GitHub draft, fresh browser opens the referenced screen.');
}

async function mobileFeedback(browser) {
  const page = await openPage(browser, true, true);
  await page.locator('[data-role=admin]').click();
  await heading(page, 'Сколько стоил чай?');
  await page.getByRole('button', {name:'Добавить замечание'}).click();
  const note = 'QA мобильного экрана — проверить реплику покупателя.';
  await page.locator('#checkout-feedback-text').fill(note);
  await page.getByRole('button', {name:'Сохранить замечание'}).click();
  await page.locator('[data-review-send]').click();
  await checkWidth(page);
  await verifyDraft(browser,page,note,'#admin/0/case','Сколько стоил чай?');
  await page.context().close();
  console.log('PASS mobile feedback — opens a prefilled issue draft with the exact comment and a working deep link.');
}

async function protectedResources(browser) {
  const page = await openPage(browser);
  for (const route of ['report','api/report']) {
    const response = await page.request.get(new URL(route, base).href);
    assert.ok([403, 404].includes(response.status()), 'Unexpected report status for ' + route + ': ' + response.status());
  }
  await page.context().close();
  console.log('PASS public preview — report and API unavailable to anonymous visitors.');
}

async function main() {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_EXECUTABLE || undefined});
  try {
    await cashier(browser);
    await administrator(browser);
    await agentation(browser);
    await mobileFeedback(browser);
    await protectedResources(browser);
    assert.deepEqual(errors, [], 'Browser emitted JS errors.');
    assert.deepEqual(unexpectedRequests, [], 'Unexpected cross-origin request or data submission.');
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
