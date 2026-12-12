// Run against an isolated static Pages build, or the published GitHub Pages URL.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = new URL(process.argv[2] || 'http://127.0.0.1:8781/');
if (!base.pathname.endsWith('/')) base.pathname += '/';
const widths = [320, 360, 390, 768, 1440];
const flows = [keyboardAndTouch, bagMismatch, dashboards, feedbackDialog, learnerDashboardRoundTrip];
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
    assert.ok(await page.locator('.ticket .barcode').isVisible(), 'Printed receipt barcode is missing');
    assert.equal(await page.locator('.ticket button').count(), 0, 'Receipt is for checking, terminal controls the sale');
  }
  if (route.endsWith('/review')) {
    assert.ok(await page.locator('.recall-rule').isVisible(), 'Active recall prompt missing');
    assert.equal(await page.locator('[data-module-score]').count(), 5, 'Expected one five-point CSI question');
  }
  if (route === 'completed' || route.endsWith('/finish')) assert.equal(await page.locator('main [data-dashboard]:visible').count(), 1, 'Results do not lead to sample metrics');
}

async function suite(label, work) {
  try { await work(); }
  catch (error) { failures.push(`${label}: ${error.message}`); }
}

async function keyboardAndTouch(page) {
  await open(page, 'cashier/0/case');
  const decrease = action(page, 'dec:rice');
  const increase = action(page, 'inc:rice');
  const [a, b] = await Promise.all([decrease.boundingBox(), increase.boundingBox()]);
  const minimumSize = page.viewportSize().width < 768 ? 44 : 24;
  for (const target of [a,b]) {
    assert.ok(target && target.width >= minimumSize && target.height >= minimumSize, `Quantity target is undersized: ${JSON.stringify(target)}`);
  }
  assert.ok(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y, 'Quantity controls overlap');
  const total = page.locator('.total');
  assert.match(await total.innerText(), /180\s*₽/);
  await decrease.press('Enter');
  await total.getByText(/90\s*₽/).waitFor();
  assert.ok(await decrease.evaluate(el => el === document.activeElement), 'Keyboard focus was lost after decrement');
  await increase.press('Space');
  await total.getByText(/180\s*₽/).waitFor();
  assert.ok(await increase.evaluate(el => el === document.activeElement), 'Keyboard focus was lost after increment');
  const hint = action(page,'hint');
  await hint.press('Enter');
  await page.locator('[data-action=hint][aria-expanded=true]').waitFor();
  await hint.press('Space');
  await page.locator('[data-action=hint][aria-expanded=false]').waitFor();
  const scanner = page.locator('[data-scanner]');
  await scanner.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.waitFor();
  assert.ok(await dialog.evaluate(el => el.contains(document.activeElement)), 'Focus must enter scanner dialog');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  assert.ok(await scanner.evaluate(el => el === document.activeElement), 'Escape must restore scanner focus');
  await scanner.press('Enter');
  await dialog.getByRole('button', {name:'Рис',exact:true}).click();
  await dialog.waitFor({state:'hidden'});
  await total.getByText(/270\s*₽/).waitFor();
  assert.match(await page.locator('[data-terminal] .amount').innerText(), /270\s*₽/);
  await page.locator('[data-nav=undo]').click();
  await total.getByText(/180\s*₽/).waitFor();
}

async function bagMismatch(page) {
  await open(page, 'admin/1/case');
  await action(page,'bag').click();
  await page.getByText(/Сок — 1 шт\., Печенье — 1 шт\./).first().waitFor();
  for (const id of ['juice','cookies']) assert.equal(await action(page,'row:' + id).count(), 1, 'Duplicate or missing product ' + id);
  const nextCheck = await page.evaluate(() => {
    const el = document.activeElement;
    const r = el.getBoundingClientRect();
    return {action:el.dataset.action, visible:r.bottom > 0 && r.top < innerHeight};
  });
  assert.ok(nextCheck.visible && ['counter','row:juice','row:cookies'].includes(nextCheck.action), 'After checking the bag, focus must land on a visible next action');
  await action(page,'row:cookies').click();
  await action(page,'qty:1').waitFor();
  await action(page,'reselect').click();
  await action(page,'row:juice').click();
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.action), 'qty:1', 'Focus must move from selected juice to quantity');
  await action(page,'qty:1').press('Enter');
  await action(page,'procedure:refund').waitFor();
  assert.ok(await page.evaluate(() => document.activeElement?.dataset.action?.startsWith('procedure:')), 'Focus must move from quantity to the next decision');
  await action(page,'counter').click();
  await action(page,'procedure:refund').click();
  await action(page,'say:refund').click();
  await page.getByRole('heading',{name:'Вы вернули переплату'}).waitFor();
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
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), 'Director’s dashboard overflows');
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
    for (const flow of flows) await suite(`${width}px ${flow.name}`, () => flow(page));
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
