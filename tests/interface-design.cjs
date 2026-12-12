// Run against an isolated static Pages build, or the published GitHub Pages URL.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const {prepareAction} = require('./register.cjs');

const base = new URL(process.argv[2] || 'http://127.0.0.1:8781/');
if (!base.pathname.endsWith('/')) base.pathname += '/';
const widths = [320, 360, 390, 768, 1440];
const flows = [
  keyboardAndTouch, dragProducts, unreadBarcode, bagMismatch, uncheckedPurchase,
  dashboards, feedbackDialog, learnerDashboardRoundTrip, resumeLegacyCoffee
];
const failures = [];
const routes = ['welcome'];
for (const role of ['cashier', 'admin']) {
  for (const stage of [0, 1, 2]) routes.push(`${role}/${stage}/case`, `${role}/${stage}/review`);
  routes.push(`${role}/2/finish`);
}
routes.push('completed', 'report');
const action = (page, id) => page.locator(`[data-action="${id}"]`);

async function open(page, route) {
  const url = new URL(base);
  url.searchParams.set('review', '1');
  if (route === 'report') url.searchParams.set('example', 'report');
  else url.hash = route === 'completed' ? 'admin/2/finish' : route;
  // Load like a fresh external link. In-tab fragment changes are covered by navigation.cjs.
  await page.goto('about:blank');
  const response = await page.goto(url.href);
  assert.ok(response?.ok(), `Could not load ${route} (${response?.status()})`);
  assert.ok(await page.locator('html[data-pages]').count(), 'A static demo URL is required.');
  await page.locator('main[aria-busy="false"] h1').waitFor();
  if (route === 'completed') {
    await page.locator('[data-go="reset"]').click();
    await page.getByRole('heading', {name:'Обучение закончено'}).waitFor();
  }
  if (route !== 'report') assert.equal(new URL(page.url()).hash, '#' + route, 'Deep link opened the wrong screen');
}

async function verifyScreen(page, cdp, width, route) {
  assert.equal(await page.locator('main h1:visible').count(), 1, 'Expected one page heading');
  const layout = await page.evaluate(async () => {
    const visible = el => el.checkVisibility() && el.getBoundingClientRect().width > 0;
    await Promise.all([...document.querySelectorAll('main img')].map(img => img.decode().catch(() => {})));
    const controls = [...document.querySelectorAll('main :is(a[href],button,select,textarea,summary),[data-review-send]')].filter(visible);
    const outside = controls.filter(el => {
      const r = el.getBoundingClientRect();
      return r.left < -1 || r.right > document.documentElement.clientWidth + 1;
    }).map(el => el.textContent.trim() || el.getAttribute('aria-label'));
    const arrows = [...document.querySelectorAll('main summary')].filter(visible).filter(el => {
      const style = getComputedStyle(el);
      const marker = ['::before','::after','::marker'].map(pseudo => getComputedStyle(el,pseudo).content).join(' ');
      return (style.display === 'list-item' && style.listStyleType !== 'none') || /[▶▸▾▼⌄›❯]/u.test(marker);
    }).map(el => el.textContent.trim());
    const rails = [...document.querySelectorAll('.note,.recall-explanation,.learn-recall,.checks,.decision,.module-feedback')].filter(visible).filter(el => {
      const style = getComputedStyle(el);
      return parseFloat(style.borderLeftWidth) >= 2 && style.borderLeftWidth !== style.borderRightWidth;
    }).map(el => el.className);
    const brokenImages = [...document.querySelectorAll('main img')].filter(img => !img.naturalWidth || !img.hasAttribute('alt')).map(img => img.src);
    for (const [selector, pseudo] of [['.unit .product-art', null], ['.customer-shot', '::before']]) {
      const el = document.querySelector(selector);
      if (!el) continue;
      const src = getComputedStyle(el, pseudo).backgroundImage.match(/^url\("([^"]+)"\)$/)?.[1];
      if (!src) { brokenImages.push(selector + (pseudo || '')); continue; }
      const image = new Image();
      image.src = src;
      await image.decode().catch(() => brokenImages.push(src));
    }
    return {viewport:document.documentElement.clientWidth, content:document.documentElement.scrollWidth, outside, arrows, rails, brokenImages};
  });
  assert.equal(layout.viewport, width, 'Browser expanded its layout viewport');
  assert.ok(layout.content <= width + 1, `Page overflows horizontally: ${layout.content}px`);
  for (const check of ['outside','arrows','rails','brokenImages']) assert.deepEqual(layout[check], [], check);
  const {nodes} = await cdp.send('Accessibility.getFullAXTree');
  const unnamed = nodes.filter(node => !node.ignored && ['link','button','textbox','radio','tab','combobox'].includes(node.role.value) && !node.name?.value?.trim());
  assert.deepEqual(unnamed.map(node => node.role.value), [], 'Unnamed interactive controls in accessibility tree');
  if (route !== 'report') assert.ok(await page.locator('main button[data-fluid-control=button]:visible').count(), 'Expected mounted Fluid Functionalism buttons');
  const progress = page.locator('main [aria-current="step"]');
  if (route.includes('/')) assert.equal(await progress.count(), 1, 'Current learning stage is missing');
  if (route.startsWith('cashier') && route.endsWith('/case')) {
    assert.equal(await page.locator('[data-terminal]:visible').count(), 1, 'Cash register screen is missing');
    assert.equal(await page.locator('[data-scanner]:visible').count(), 1, 'Scanner control is missing');
    assert.equal(await action(page, 'pay').count(), 1, 'Expected one payment action');
    assert.ok(await page.locator('[data-action^="scan:"]:visible').count(), 'No items on the belt');
    assert.ok(await action(page,'pay').isDisabled(), 'Empty receipt is already payable');
    assert.equal(await page.getByRole('dialog').count(), 0, 'Register should be inline');
  }
  if (route.endsWith('/review')) {
    assert.ok(await page.locator('.recall-rule').isVisible(), 'Active recall prompt missing');
    assert.equal(await page.locator('[data-module-score]').count(), 5, 'Expected one five-point CSI question');
    await page.locator('.paid-details summary').click();
    assert.ok(await page.locator('.paid-details .barcode').isVisible(), 'Printed receipt barcode is missing');
    assert.equal(await page.locator('.paid-details button').count(), 0, 'Paid receipt must be read-only');
  }
  if (route === 'completed' || route.endsWith('/finish')) assert.equal(await page.locator('main [data-dashboard]:visible').count(), 1, 'Results do not lead to sample metrics');
}

async function suite(label, work) {
  try { await work(); }
  catch (error) { failures.push(`${label}: ${error.message}`); }
}

function waitForAmount(page, amount) {
  const formatted = amount.toLocaleString('ru-RU').replace(/\s/g, '\\s*');
  return page.locator('[data-terminal] .amount').filter({hasText: new RegExp('^\\s*' + formatted + '\\s*₽\\s*$')}).waitFor();
}

async function checkWidth(page, screen) {
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(width <= page.viewportSize().width + 1, screen + ' overflows horizontally: ' + width);
}

async function keyboardAndTouch(page) {
  await open(page, 'cashier/0/case');
  const rice = action(page, 'scan:rice');
  await waitForAmount(page, 0);
  const sound = page.locator('[data-sound]');
  const initialSoundLabel = await sound.getAttribute('aria-label');
  await sound.press('Enter');
  const changedLabel = await sound.getAttribute('aria-label');
  assert.notEqual(changedLabel, initialSoundLabel);
  await page.reload();
  assert.equal(await sound.getAttribute('aria-label'), changedLabel, 'Sound preference did not persist');
  await sound.press('Enter');
  await rice.press('Enter');
  await waitForAmount(page, 180);
  assert.equal(await page.getByRole('dialog').count(), 0, 'Scanning a product must not open a list');
  const receiptHeading = page.getByRole('heading', {name:'Чек', exact:true});
  assert.ok(await receiptHeading.evaluate(el => el === document.activeElement), 'Keyboard focus must land on the receipt after the last scan');
  await page.keyboard.press('Enter');
  await waitForAmount(page, 180);
  const decrease = action(page, 'dec:rice');
  const increase = action(page, 'inc:rice');
  const [a, b] = await Promise.all([decrease.boundingBox(), increase.boundingBox()]);
  const minimumSize = page.viewportSize().width < 768 ? 44 : 24;
  for (const target of [a,b]) {
    assert.ok(target && target.width >= minimumSize && target.height >= minimumSize, `Quantity target is undersized: ${JSON.stringify(target)}`);
  }
  assert.ok(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y, 'Quantity controls overlap');
  await decrease.press('Enter');
  await waitForAmount(page, 90);
  assert.ok(await decrease.evaluate(el => el === document.activeElement), 'Keyboard focus was lost after decrement');
  await increase.press('Space');
  await waitForAmount(page, 180);
  assert.ok(await increase.evaluate(el => el === document.activeElement), 'Keyboard focus was lost after increment');
  const hint = action(page,'hint');
  await hint.press('Enter');
  await page.locator('[data-action=hint][aria-expanded=true]').waitFor();
  await hint.press('Space');
  await page.locator('[data-action=hint][aria-expanded=false]').waitFor();
  await page.locator('[data-nav=undo]').click();
  await waitForAmount(page, 180);
  await decrease.press('Enter');
  await waitForAmount(page, 90);
  const pay = action(page, 'pay');
  await pay.press('Enter');
  const card = page.locator('[data-confirm-payment]');
  await card.waitFor();
  await checkWidth(page, 'Payment');
  const awaitingTap = await page.evaluate(() => window.pagesLearner.request('state'));
  assert.equal(awaitingTap.screen, 'case', 'Choosing payment commits the receipt before the card touch');
  await page.locator('[data-cancel-payment]').press('Enter');
  await card.waitFor({state:'hidden'});
  await waitForAmount(page, 90);
  assert.equal((await page.evaluate(() => window.pagesLearner.request('state'))).revision, awaitingTap.revision);
  assert.ok(await pay.evaluate(el => el === document.activeElement), 'Cancelling payment must return focus to the register');
  await pay.press('Enter');
  await page.keyboard.press('Escape');
  await card.waitFor({state:'hidden'});
  await pay.press('Enter');
  await card.press('Space');
  await page.getByRole('heading', {name:'Чек совпал с покупкой'}).waitFor();
  await page.locator('.paid-details summary').click();
  assert.match(await page.locator('.paid-details .total').innerText(), /90\s*₽/);
}

async function centerOf(locator) {
  const box = await locator.boundingBox();
  assert.ok(box, 'Drag target is missing');
  return {x:Math.round(box.x + box.width / 2), y:Math.round(box.y + box.height / 2)};
}

async function drag(page, cdp, from, to) {
  if (page.viewportSize().width >= 768) {
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, {steps:12});
    await page.mouse.up();
    return;
  }
  const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints});
  await touch('touchStart', [from]);
  for (let i=1; i<=8; i++) {
    await touch('touchMove', [{
      x:from.x + (to.x-from.x)*i/8,
      y:from.y + (to.y-from.y)*i/8
    }]);
  }
  await touch('touchEnd', []);
}

async function dragProducts(page, cdp) {
  await page.emulateMedia({reducedMotion:'no-preference'});
  try { await dragAndReload(page, cdp); }
  finally { await page.emulateMedia({reducedMotion:'reduce'}); }
}

async function dragAndReload(page, cdp) {
  await open(page, 'cashier/1/case');
  const scanner = page.locator('[data-scanner]');
  const coffee = action(page, 'scan:coffee');
  const secondBag = page.locator('[data-unit="scan:coffee"]');
  const bread = action(page, 'scan:bread');
  assert.ok(await coffee.isVisible() && await secondBag.isVisible(), 'Both physical packs should appear on the belt');
  const [from, to] = await Promise.all([centerOf(secondBag), centerOf(scanner)]);
  assert.ok(Math.max(from.y, to.y) < page.viewportSize().height, 'Belt and scanner need to fit together');
  // Releasing beside the scanner must never trigger the short-tap shortcut.
  await drag(page, cdp, from, {x:4, y:from.y});
  await waitForAmount(page, 0);
  assert.ok(await secondBag.isVisible(), 'A missed drop must leave the product on the belt');
  await drag(page, cdp, from, to);
  await waitForAmount(page, 340);
  assert.equal(await page.getByRole('dialog').count(), 0, 'Dragging opened a picker');
  assert.equal((await page.evaluate(() => window.pagesLearner.request('state'))).case.belt.find(p => p.id==='coffee').qty, 1);
  if (page.viewportSize().width < 768) await coffee.tap();
  else await coffee.click();
  await waitForAmount(page, 1020);
  assert.ok(await bread.isVisible());
  await scanner.click();
  assert.equal(await page.getByRole('dialog').count(), 0, 'Scanner click opened a product picker');
  await waitForAmount(page, 1074);
  await checkWidth(page, 'Receipt with four-digit total');
  await action(page, 'dec:coffee').click();
  await waitForAmount(page, 734);
  const card = await prepareAction(page, 'pay');
  const reader = page.locator('[data-reader]');
  const start = await centerOf(card);
  const before = await page.evaluate(() => window.pagesLearner.request('state'));
  await drag(page, cdp, start, {x:4, y:start.y});
  assert.ok(await card.isVisible(), 'A missed tap should leave the card available');
  assert.equal((await page.evaluate(() => window.pagesLearner.request('state'))).revision, before.revision);
  await drag(page, cdp, await centerOf(card), await centerOf(reader));
  const paid = await page.evaluate(() => window.pagesLearner.request('state'));
  assert.equal(paid.screen, 'review', 'A drag must commit the payment before the card animation ends');
  assert.equal(paid.revision, before.revision + 1, 'Charge only once after dropping on the reader');
  await page.reload();
  await page.getByRole('heading', {name:'Чек совпал с покупкой'}).waitFor();
  assert.equal(new URL(page.url()).hash, '#cashier/1/review');
  const resumed = await page.evaluate(() => window.pagesLearner.request('state'));
  assert.equal(resumed.revision, paid.revision);
  assert.equal(resumed.case.total, 734);
  assert.equal(resumed.attemptNo, paid.attemptNo);
}

async function unreadBarcode(page) {
  await open(page, 'cashier/2/case');
  const scan = async product => {
    const item = action(page, 'scan:' + product);
    if (page.viewportSize().width < 768) await item.tap();
    else await item.click();
  };
  await scan('yogurt');
  await waitForAmount(page, 49);
  await scan('yogurt');
  await waitForAmount(page, 98);
  await scan('milk');
  await page.waitForFunction(() => window.pagesLearner.request('state').case.scanResult?.status === 'miss');
  assert.match(await page.locator('.belt-status').innerText(), /Штрихкод не считался/);
  await waitForAmount(page, 98);
  await page.reload();
  await waitForAmount(page, 98);
  await scan('milk');
  await waitForAmount(page, 180);
  await page.locator('[data-nav=undo]').click();
  await waitForAmount(page, 98);
  const card = await prepareAction(page, 'pay');
  await card.click();
  await page.getByRole('heading', {name:'Часть покупки не попала в чек'}).waitFor();
  assert.match(await page.locator('.outcome').innerText(), /82\s*₽/);
  await page.locator('[data-go=retry]').click();
  await waitForAmount(page, 0);
  assert.ok(await action(page, 'scan:milk').isVisible(), 'A retry must restore the milk');
}

async function resumeLegacyCoffee(page) {
  // Emulate the exact state shape saved before the belt was introduced.
  await open(page, 'cashier/1/case');
  await page.evaluate(() => {
    const key = 'checkout-demo:review:v1:' + new URL('.', document.baseURI).pathname;
    const saved = JSON.parse(localStorage.getItem(key));
    saved.current = {
      role:'cashier', stage:1, counts:{coffee:2, bread:1}, seen:['inspect'], selected:null,
      qty:null, procedure:null, called:false, hintUsed:false, note:'', outcome:null
    };
    localStorage.setItem(key, JSON.stringify(saved));
  });
  await page.reload();
  await waitForAmount(page, 734);
  await action(page, 'dec:coffee').click();
  await waitForAmount(page, 394);
  const card = await prepareAction(page, 'pay');
  await card.click();
  await page.getByRole('heading', {name:'Чек совпал с покупкой'}).waitFor();
}

async function bagMismatch(page) {
  await open(page, 'admin/1/case');
  await action(page,'bag').click();
  const found = page.locator('.found-goods > span');
  await found.filter({hasText:/Сок\s*×\s*1/}).waitFor();
  await found.filter({hasText:/Печенье\s*×\s*1/}).waitFor();
  assert.equal(await found.count(), 2);
  const nextCheck = await page.evaluate(() => {
    const el = document.activeElement;
    const r = el.getBoundingClientRect();
    return {action:el.dataset.action, visible:r.bottom > 0 && r.top < innerHeight};
  });
  assert.ok(nextCheck.visible && ['counter','row:juice','row:cookies'].includes(nextCheck.action), 'After checking the bag, focus must land on a visible next action');
  await action(page,'counter').click();
  for (const id of ['juice','cookies']) assert.equal(await action(page,'row:' + id).count(), 1, 'Duplicate or missing product ' + id);
  await action(page,'row:cookies').click();
  await action(page,'qty:1').waitFor();
  await action(page,'reselect').click();
  await action(page,'row:juice').click();
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.action), 'qty:1', 'Focus must move from selected juice to quantity');
  await action(page,'qty:1').press('Enter');
  await action(page,'procedure:refund').waitFor();
  assert.ok(await page.evaluate(() => document.activeElement?.dataset.action?.startsWith('procedure:')), 'Focus must move from quantity to the next decision');
  assert.match(await action(page,'procedure:refund').innerText(), /110\s*₽/);
  await action(page,'procedure:refund').click();
  assert.match(await action(page,'say:refund').innerText(), /110\s*₽/);
  await checkWidth(page, 'Administrator reply');
  await action(page,'say:refund').click();
  await page.getByRole('heading',{name:'Вы вернули переплату'}).waitFor();
}

async function uncheckedPurchase(page) {
  await open(page, 'admin/0/case');
  assert.equal(await page.locator('[data-decide]').count(), 0, 'Training should guide both checks');
  await open(page, 'admin/2/case');
  await page.locator('[data-decide]').click();
  for (const id of ['row:soap', 'qty:1', 'procedure:hand', 'say:hand']) await action(page,id).click();
  await page.getByRole('heading', {name:'Осталось сверить покупку'}).waitFor();
  const first = await page.evaluate(() => window.pagesLearner.request('state'));
  assert.equal(first.case.outcome.success, false, 'A guess without verification cannot pass');
  await page.locator('[data-go=retry]').click();
  for (const id of ['counter', 'bag', 'row:soap', 'qty:1', 'procedure:hand', 'say:hand']) {
    await action(page,id).click();
  }
  await page.getByRole('heading', {name:'Покупатель забрал мыло'}).waitFor();
  const retried = await page.evaluate(() => window.pagesLearner.request('state'));
  const entry = retried.summary.find(row => row.stage === 2);
  assert.deepEqual([entry.firstSuccess, entry.lastSuccess, entry.attempts], [false, true, 2]);
}

async function dashboards(page) {
  await open(page, 'admin/2/finish');
  await page.locator('main [data-dashboard]').click();
  await page.getByRole('heading', {name:'Пример отчёта'}).waitFor();
  const admin = page.getByRole('tab', {name:'Администратор', exact:true});
  const director = page.getByRole('tab', {name:'Директор филиала', exact:true});
  await admin.click();
  await page.locator('[data-chart=cases]:visible').waitFor();
  assert.equal(await admin.getAttribute('aria-selected'), 'true');
  const panel = page.getByRole('tabpanel');
  const byPerson = await panel.innerText();
  assert.deepEqual(await panel.locator('.kpi strong').allTextContents(), ['40 %','4 / 5','1']);
  assert.deepEqual(await panel.locator('[data-chart=cases] li small').allTextContents(), ['4 из 5','3 из 4']);
  assert.equal(await panel.locator('tbody tr').count(), 5, 'Expected one row per cashier at the example store');
  assert.match(byPerson, /кассир/i);
  await admin.press('ArrowRight');
  await page.waitForFunction(() => document.activeElement?.textContent.includes('Директор филиала'));
  await page.keyboard.press('Enter');
  await page.locator('[data-chart=stores]:visible').waitFor();
  assert.equal(await director.getAttribute('aria-selected'), 'true');
  assert.equal(await admin.getAttribute('aria-selected'), 'false');
  const byBranch = await panel.innerText();
  assert.deepEqual(await panel.locator('.kpi strong').allTextContents(), ['53 %','13 / 15','3']);
  assert.deepEqual(await panel.locator('[data-chart=stores] li small').allTextContents(), ['2 из 5','4 из 5','2 из 5']);
  assert.match(byBranch, /NPS/);
  assert.match(byBranch, /CSI/);
  assert.match(byBranch, /филиал|магазин/i);
  assert.match(byBranch, /\d/);
  await checkWidth(page, 'Director’s dashboard');
  assert.notEqual(byPerson, byBranch);
  assert.ok(await director.evaluate(el => el === document.activeElement), 'Tab lost keyboard focus');
  await director.press('Home');
  await page.waitForFunction(() => document.activeElement?.textContent.includes('Администратор'));
  await page.keyboard.press('Enter');
  await page.locator('[data-chart=cases]:visible').waitFor();
}

async function learnerDashboardRoundTrip(page) {
  await page.goto(base.href);
  await page.getByRole('heading', {name:'Выберите роль'}).waitFor();
  assert.equal(await page.locator('[data-review-send]').count(), 0, 'Reviewer controls must be opt-in');
  await page.locator('[data-role=cashier]').click();
  const pay = action(page,'pay');
  await pay.waitFor();
  if (page.viewportSize().width === 360) {
    const box = await pay.boundingBox();
    assert.ok(box.y >= 0 && box.y + box.height <= page.viewportSize().height,
      'Payment button needs scrolling on a 360 × 780 screen');
  }
  await action(page,'scan:rice').click();
  await action(page,'dec:rice').click();
  await page.locator('.total').getByText(/90\s*₽/).waitFor();
  await page.locator('header [data-dashboard]').click();
  await page.getByRole('heading', {name:'Пример отчёта'}).waitFor();
  assert.equal(new URL(page.url()).searchParams.get('review'), null, 'Opening metrics must preserve learner mode');
  await page.getByRole('link', {name:'К тренажёру'}).click();
  await page.getByRole('heading', {name:'Покупатель спешит'}).waitFor();
  assert.match(await page.locator('.total').innerText(), /90\s*₽/);
  assert.equal(await page.locator('[data-review-send]').count(), 0);
}

async function feedbackDialog(page) {
  await open(page,'cashier/0/case');
  const send = page.locator('[data-review-send]');
  await send.press('Enter');
  const dialog = page.getByRole('dialog', {name:'Все правки к прототипу'});
  await dialog.waitFor();
  assert.ok(await dialog.evaluate(el => el.contains(document.activeElement)), 'Focus must enter feedback dialog');
  const size = await dialog.boundingBox();
  assert.ok(size.x >= 0 && size.x + size.width <= page.viewportSize().width + 1, 'Dialog overflows screen');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  assert.ok(await send.evaluate(el => el === document.activeElement), 'Escape must restore feedback focus');
}

async function run(browser, width) {
  const context = await browser.newContext({viewport:{width,height:width < 768 ? 780 : 900}, hasTouch:width < 768, isMobile:width < 768, reducedMotion:'reduce'});
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(4500);
    page.on('pageerror', err => failures.push(`${width}px script: ${err.message}`));
    const cdp = await context.newCDPSession(page);
    for (const route of routes) await suite(`${width}px ${route}`, async () => {
      await open(page,route);
      await verifyScreen(page,cdp,width,route);
    });
    for (const flow of flows) await suite(`${width}px ${flow.name}`, () => flow(page,cdp));
  } finally { await context.close(); }
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try {
    for (let i=0; i<widths.length; i+=2) await Promise.all(widths.slice(i,i+2).map(width => run(browser,width)));
  } finally { await browser.close(); }
  if (failures.length) throw Error(`${failures.length} interface checks failed\n` + failures.join('\n'));
  console.log(`PASS ${routes.length * widths.length} screen/viewport combinations and ${flows.length * widths.length} interaction flows (${widths.join(', ')}px)`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
