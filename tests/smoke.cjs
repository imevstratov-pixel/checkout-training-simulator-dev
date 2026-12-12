// Run with Node.js, Python 3 and Playwright's Chromium: node tests/smoke.cjs
// Set CHROMIUM_EXECUTABLE for a preinstalled browser, SCREENSHOTS_DIR to keep screenshots.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const { chromium } = require('playwright');
const register = require('./register.cjs');

const viewport = { width: 360, height: 780 };
const clientErrors = [];
const root = path.resolve(__dirname, '..');
let base;

async function freePort() {
  const socket = net.createServer();
  await new Promise((ok, fail) => socket.once('error', fail).listen(0, '127.0.0.1', ok));
  const port = socket.address().port;
  await new Promise(ok => socket.close(ok));
  return port;
}

async function startServer(directory, port) {
  const child = spawn(process.env.PYTHON || 'python3', [
    '-B', 'server.py', '--port', String(port), '--data-dir', directory
  ], { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] });
  let log = '';
  child.stderr.on('data', chunk => { log = (log + chunk).slice(-2000); });
  try {
    for (let i = 0; i < 80; i++) {
      if (child.exitCode !== null) throw Error('Server exited. ' + log);
      try {
        const response = await fetch(base + '/api/state');
        if (response.ok) return child;
      } catch { /* the socket is still starting */ }
      await delay(100);
    }
    throw Error('Server readiness timeout. ' + log);
  } catch (error) {
    child.kill();
    throw error;
  }
}

async function capture(page, name) {
  if (!process.env.SCREENSHOTS_DIR) return;
  await fs.mkdir(process.env.SCREENSHOTS_DIR, { recursive: true });
  await page.screenshot({path: path.join(process.env.SCREENSHOTS_DIR, name + '.png'), fullPage:true});
}

async function checkWidth(page) {
  const width = await page.evaluate(() => ({
    layout: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  assert.ok(width.layout <= width.viewport + 1, 'Horizontal overflow: ' + JSON.stringify(width));
}

async function submit(page, endpoint, click) {
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url() === base + endpoint && r.request().method() === 'POST'),
    click()
  ]);
  assert.equal(response.status(), 200, endpoint + ' returned ' + response.status());
  const state = await response.json();
  await page.waitForFunction(() => !document.querySelector('[aria-busy="true"]'));
  await checkWidth(page);
  return state;
}
async function actions(page, ids) {
  let state;
  for (const id of ids) {
    const button = await register.prepareAction(page, id);
    state = await submit(page, '/api/action', () => button.tap());
  }
  return state;
}
function next(page) {
  return submit(page, '/api/next', () => page.locator('[data-go="next"]').click());
}
async function newPage(browser) {
  const context = await browser.newContext({ viewport, isMobile: true, hasTouch: true, baseURL: base });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', err => clientErrors.push(err.message));
  return page;
}
async function enter(browser, role) {
  const page = await newPage(browser);
  await page.goto(base);
  await checkWidth(page);
  await capture(page, 'login');
  await register.enterDemo(page);
  await checkWidth(page);
  await capture(page, 'welcome');
  const state = await submit(page, '/api/start', () => page.locator('[data-role="' + role + '"]').click());
  assert.equal(state.stage, 0);
  assert.equal(state.role, role);
  return { page, code: state.participantCode };
}

const cashierTraining = [...register.rice, 'pay'];
const cashierCoffee = [...register.coffee, 'pay'];
const cashierMilk = [...register.dairy, 'pay'];
const adminTraining = ['bag', 'counter', 'row:tea', 'qty:1', 'procedure:refund', 'say:refund'];
const adminJuice = ['bag', 'counter', 'row:juice', 'qty:1', 'procedure:refund', 'say:refund'];
const adminSoap = ['bag', 'counter', 'row:soap', 'qty:1', 'procedure:hand', 'say:hand'];

function checkReview(state, expected) {
  assert.equal(state.screen, 'review');
  assert.equal(state.case.outcome.success, expected);
  assert.ok(state.case.outcome.text.trim());
}
async function checkVisibleReview(page, state) {
  await page.getByText(state.case.outcome.title, {exact: true}).first().waitFor();
  await page.getByText(state.case.outcome.text, {exact: true}).first().waitFor();
  await checkWidth(page);
}

async function cashierFlow(browser) {
  const { page, code } = await enter(browser, 'cashier');
  const training = await actions(page, ['hint', ...cashierTraining]);
  checkReview(training, true);
  assert.equal(training.case.hintUsed, true);
  await page.locator('.recall-rule summary').click();
  await page.locator('.recall-explanation').waitFor();
  await submit(page,'/api/module-rating',() => page.locator('[data-module-score="5"]').click());
  await next(page);
  await page.locator('[data-action="scan:bread"]').waitFor();
  assert.equal(await page.locator('[data-action="hint"]').count(), 0);
  await capture(page, 'cashier-control');
  await actions(page, ['ask', 'escalate', ...register.coffee]);
  const coffee = await actions(page, ['pay']);
  assert.ok(coffee.case.receipt.some(row => /кофе/i.test(row.label) && row.qty === 2));
  assert.equal(coffee.case.total, 734);
  checkReview(coffee, true);
  assert.equal(coffee.case.hintUsed, false);
  await checkVisibleReview(page, coffee);
  await submit(page,'/api/module-rating',() => page.locator('[data-module-score="2"]').click());
  await submit(page,'/api/module-rating',() => page.locator('[data-module-score="4"]').click());
  await page.reload();
  await checkVisibleReview(page, coffee);
  await page.locator('[data-module-score="4"][aria-pressed=true]').waitFor();
  const resumed = await page.request.get('/api/state');
  assert.equal((await resumed.json()).attemptNo, coffee.attemptNo);
  await next(page);
  const missed = await actions(page, register.dairy.slice(0, -1));
  assert.equal(missed.case.total, 98);
  assert.equal(missed.case.scanResult.status, 'miss');
  assert.deepEqual(missed.case.belt.map(row => row.id), ['milk']);
  await page.reload();
  const milk = await actions(page, ['scan:milk', 'pay']);
  checkReview(milk, true);
  assert.ok(milk.case.receipt.some(row => /йогурт/i.test(row.label) && row.qty === 2));
  assert.ok(milk.case.receipt.some(row => /молоко/i.test(row.label) && row.qty === 1));
  assert.equal(milk.case.total, milk.case.receipt.reduce((sum, r) => sum + r.price * r.qty, 0));
  await submit(page,'/api/module-rating',() => page.locator('[data-module-score="3"]').click());
  const end = await next(page);
  assert.equal(end.screen, 'finish');
  assert.ok(end.summary.filter(s => s.stage > 0).every(s => s.firstSuccess));
  await page.locator('.rating-option').filter({has:page.locator('input[value="10"]')}).click();
  await page.locator('[data-voice=start]').click();
  await page.waitForFunction(() => Number(document.querySelector('.voice-demo output')?.value?.split(':')[1]) >= 1);
  await page.locator('[data-voice=stop]').click();
  await page.locator('textarea[name=text]').fill('Сложнее всего заметить пропущенное молоко.');
  const survey = await submit(page, '/api/survey', () => page.locator('[data-go=survey]').click());
  assert.equal(survey.surveySent, true);
  await capture(page, 'finish');
  return {page, code};
}

async function adminFlow(browser) {
  const { page, code } = await enter(browser, 'admin');
  checkReview(await actions(page, adminTraining), true);
  await next(page);
  await page.locator('[data-action="bag"]').waitFor();
  await capture(page, 'admin-control');
  const juice = await actions(page, adminJuice);
  checkReview(juice, true);
  await checkVisibleReview(page, juice);
  await next(page);
  checkReview(await actions(page, adminSoap), true);
  const finish = await next(page);
  assert.equal(finish.screen, 'finish');
  assert.ok(finish.summary.filter(s => s.stage > 0).every(s => s.firstSuccess));
  assert.equal((await page.request.get('/api/report')).status(), 403);
  const forbidden = await page.goto(base + '/report');
  assert.equal(forbidden.status(), 403);
  assert.ok((await page.locator('body').innerText()).trim());
  return {page, code};
}

async function negativeFlow(browser) {
  const {page, code} = await enter(browser, 'cashier');
  checkReview(await actions(page, cashierTraining), true);
  await next(page);
  const bad = await actions(page, [...register.coffeeScans, 'pay']);
  checkReview(bad, false);
  assert.match(bad.case.outcome.text, /340\s*₽/);
  assert.match(bad.case.outcome.text, /1\s*074\s*₽/);
  await checkVisibleReview(page, bad);
  await capture(page, 'overcharge');
  const retry = await submit(page, '/api/retry', () => page.locator('[data-go=retry]').click());
  assert.equal(retry.attemptNo, 2);
  const fixed = await actions(page, cashierCoffee);
  checkReview(fixed, true);
  await next(page);
  checkReview(await actions(page, cashierMilk), true);
  const finish = await next(page);
  const attempt = finish.summary.find(row => row.stage === 1);
  assert.equal(attempt.firstSuccess, false);
  assert.equal(attempt.lastSuccess, true);
  assert.equal(attempt.attempts, 2);
  return {page, code};
}

async function practiceFlow(browser) {
  const page = await newPage(browser);
  const posts = [];
  page.on('request', request => {
    if (request.url() === base + '/api/practice') posts.push(request.postDataJSON());
  });
  await page.goto(base);
  await register.enterDemo(page);
  await page.locator('[data-mission=clean]').tap();
  for (const correct of [false, true]) {
    if (correct) await page.locator('[data-shift-retry]').tap();
    else await page.locator('[data-shift-hint]').tap();
    for (let i=0; i<3; i++) await page.locator('[data-shift-next]').tap();
    if (!correct) await page.locator('[data-shift-adjust]').filter({hasText:'+'}).first().tap();
    await page.locator('[data-shift-pay]').tap();
    const result = await submit(page, '/api/practice', () => page.locator('[data-shift-card]').tap());
    assert.deepEqual(result, {ok:true});
    await page.locator(correct ? '[data-shift-result=success]' : '[data-shift-result=error]').waitFor();
  }
  assert.equal(posts.length, 2);
  assert.ok(posts[0].attemptId && posts[1].attemptId && posts[0].attemptId !== posts[1].attemptId);
  assert.deepEqual(posts.map(({attemptId,...rest}) => rest), [
    {id:'clean', success:false, hintUsed:true},
    {id:'clean', success:true, hintUsed:false}
  ]);
  await page.context().close();
}

async function checkInterruptedAdmin(browser, staffPage) {
  const {page, code} = await enter(browser, 'admin');
  checkReview(await actions(page, adminTraining), true);
  await next(page);
  await actions(page, ['bag', 'counter', 'row:juice', 'qty:1', 'procedure:refund']);
  const before = await (await page.request.get('/api/state')).json();
  await page.reload();
  await page.locator('[data-action="say:charge"]').waitFor();
  const after = await (await page.request.get('/api/state')).json();
  assert.equal(after.attemptNo, before.attemptNo);
  assert.deepEqual(after.case.evidence, before.case.evidence);
  const mismatch = await actions(page, ['say:charge']);
  checkReview(mismatch, false);
  await next(page);
  await page.close();
  const report = await (await staffPage.request.get('/api/report')).json();
  const admin = report.roles.find(row => row.role === 'admin');
  assert.deepEqual([admin.started, admin.unfinished, admin.passed], [2,1,1]);
  assert.ok(report.attempts.some(a => a.code === code && a.stage === 2 && a.success === null));
}

async function reportAs(browser, name, password) {
  const page = await newPage(browser);
  await page.goto(base + '/staff');
  await page.locator('[name=account]').selectOption(name);
  await page.locator('[name=password]').fill(password);
  const loaded = page.waitForResponse(r => r.url() === base + '/api/report' && r.status() === 200);
  await page.locator('form button[type=submit]').click();
  const response = await loaded;
  await page.locator('body').getByText(/кассир/i).first().waitFor();
  await checkWidth(page);
  return { page, report: await response.json() };
}

function checkReports(report, learner, manager, negative) {
  assert.deepEqual(report.practice, [{mission:'clean', attempts:2, correct:1, hints:1}]);
  const role = name => report.roles.find(row => row.role === name);
  assert.deepEqual([role('cashier').started, role('cashier').passed, role('cashier').percent], [2,1,50]);
  assert.deepEqual([role('admin').started, role('admin').passed, role('admin').percent], [1,1,100]);
  const attempts = (code, stage) => report.attempts.filter(a => a.code === code && a.stage === stage);
  assert.equal(attempts(learner,1).length, 1, 'Reload duplicated the coffee attempt');
  assert.ok(attempts(learner,0)[0].hintUsed);
  assert.ok(attempts(manager,1)[0].success);
  assert.deepEqual(attempts(negative,1).sort((a,b) => a.attemptNo-b.attemptNo).map(a => a.success),[false,true]);
  assert.ok(report.surveys.some(s => s.code === learner && /молоко/.test(s.text) && s.voiceSeconds >= 1));
  assert.deepEqual(report.feedbackMetrics.nps,{count:1,score:100});
  assert.deepEqual(report.feedbackMetrics.csi.map(row => [row.stage,row.count,row.score]),[[0,1,100],[1,1,75],[2,1,50]]);
}
async function main() {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'checkout-wireframe-test-'));
  let server, browser;
  try {
    const port = await freePort();
    base = 'http://127.0.0.1:' + port;
    server = await startServer(directory, port);
    browser = await chromium.launch({executablePath: process.env.CHROMIUM_EXECUTABLE || undefined});
    const learner = await cashierFlow(browser);
    const manager = await adminFlow(browser);
    const negative = await negativeFlow(browser);
    await practiceFlow(browser);
    const secrets = JSON.parse(await fs.readFile(path.join(directory, 'access.txt'), 'utf8'));
    const author = await reportAs(browser, 'author', secrets.author);
    const customer = await reportAs(browser, 'customer', secrets.customer);
    for (const item of [author, customer]) {
      checkReports(item.report, learner.code, manager.code, negative.code);
      await item.page.getByText(learner.code, {exact: false}).first().waitFor();
    }
    assert.deepEqual(author.report.roles, customer.report.roles);
    assert.deepEqual(author.report.attempts, customer.report.attempts);
    await author.page.setViewportSize({width:1280, height:850});
    await capture(author.page, 'report');
    await checkInterruptedAdmin(browser, author.page);
    assert.deepEqual(clientErrors, [], 'Browser emitted JS errors');
    console.log('PASS 1 — 360px cashier: training, duplicate, refresh, missing milk and two yogurts, survey, one persisted result.');
    console.log('PASS 2 — 360px store administrator: two decisions after payment; author and customer read identical records; learner gets HTTP 403 (page and API).');
    console.log('PASS negative — overcharge, retry recorded separately; first result still failed. Cashier metric 1/2.');
    console.log('PASS practice — two anonymous attempts, one hint and one success. Both staff reports match, assessed totals unchanged.');
    console.log('PASS interruption — unfinished admin control survives reload; wrong explanation fails the case; starting and leaving the next case counts as unfinished.');
  } finally {
    if (browser) await browser.close();
    if (server) {
      const stopped = new Promise(resolve => server.once('exit', resolve));
      server.kill();
      await stopped;
    }
    await fs.rm(directory, {recursive: true, force: true});
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
