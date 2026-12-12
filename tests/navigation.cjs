// Run on a disposable Python server and/or the static Pages build:
// node tests/navigation.cjs http://127.0.0.1:8765/ http://127.0.0.1:8781/
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const {enterDemo, prepareAction} = require("./register.cjs");

async function check(browser, url) {
  const desktop = await browser.newContext({viewport:{width:360,height:780}});
  const page = await desktop.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const remote = async () => page.evaluate(async () => document.documentElement.hasAttribute("data-pages")
    ? window.pagesLearner.request("state")
    : (await fetch("/api/state")).json());
  const action = async id => (await prepareAction(page, id)).click();
  const nav = id => page.locator('[data-nav="' + id + '"]').first().click();
  const heading = title => page.getByRole("heading",{name:title,exact:true}).first().waitFor();
  const ready = () => page.waitForFunction(() => document.getElementById("app").getAttribute("aria-busy") === "false");
  await page.goto(url);
  await enterDemo(page);
  await page.locator('[data-role="cashier"]').first().click();
  await heading("Покупатель спешит");
  await nav("back");
  await heading("Выберите роль");
  await nav("resume");
  await action("hint");
  await nav("undo");
  await page.waitForFunction(() => !document.querySelector('[data-nav="undo"]'));
  assert.equal((await remote()).case.hintUsed, true, "Undo preserves historical hint use");
  await action("scan:rice");
  await page.locator('[data-action="dec:rice"]').waitFor();
  assert.equal((await remote()).case.total, 180);
  await action("dec:rice");
  await page.locator('.total').getByText(/90\s*₽/).waitFor();
  assert.equal((await remote()).case.total, 90);
  await page.reload();
  await nav("undo");
  await page.locator('.total').getByText(/180\s*₽/).waitFor();
  assert.equal((await remote()).case.total, 180);
  await nav("undo");
  await page.locator('[data-action="scan:rice"]').waitFor();
  assert.equal((await remote()).case.total, 0, "Undo restores both the belt and empty receipt");
  await action("scan:rice");
  await action("pay");
  await heading("Разбор покупки");
  const failed = await remote();
  assert.equal(failed.case.outcome.success, false);
  await nav("back");
  await heading("Покупатель спешит");
  assert.ok(await page.locator('[data-action="pay"]').isDisabled(), "Committed payment cannot be re-run by back");
  await page.reload();
  await heading("Покупатель спешит");
  await ready();
  assert.equal((await remote()).screen, "review");
  assert.ok(await page.locator('[data-action="pay"]').isDisabled());
  await nav("resume");
  await heading("Разбор покупки");
  await page.locator('[data-go="next"]').click();
  await heading("Хлеб и кофе");
  await page.goBack();
  await heading("Разбор покупки");
  assert.ok(await page.locator('[data-go="next"]').isDisabled());
  await page.goForward();
  await heading("Хлеб и кофе");
  assert.ok(await page.locator('[data-action="scan:bread"]').isEnabled());
  assert.ok(await page.locator('[data-action="pay"]').isDisabled(), "An empty receipt is not payable");
  const control = await remote();
  assert.equal(control.stage,1);
  assert.equal(control.attemptNo,1);
  assert.equal(control.summary[0].attempts,1);
  await nav("back");
  await heading("Разбор покупки");
  await nav("back");
  await heading("Покупатель спешит");
  await nav("forward");
  await heading("Разбор покупки");
  await nav("resume");
  await heading("Хлеб и кофе");
  assert.equal((await remote()).revision,control.revision,"Viewing history cannot mutate current assessment");
  if (await page.evaluate(() => document.documentElement.hasAttribute("data-pages"))) {
    const shared = new URL(url);
    shared.searchParams.set("review", "1");
    shared.hash = "admin/1/review";
    await page.goto(shared.href);
    await heading("Разбор покупки");
    const committed = await remote();
    await nav("back");
    await heading("Сколько стоят сок и печенье?");
    await page.reload();
    await heading("Сколько стоят сок и печенье?");
    assert.ok(await page.locator('[data-action="say:refund"]').isDisabled());
    await nav("resume");
    await heading("Разбор покупки");
    assert.equal((await remote()).revision,committed.revision);
    assert.equal((await remote()).case.outcome.success,true);
    // Pasting another shared fragment into the same tab must update the visible case.
    const source = new URL(page.url());
    const changeFragment = async (hash, title) => {
      source.hash = hash;
      await page.goto(source.href);
      await heading(title);
      assert.equal(new URL(page.url()).hash, hash);
    };
    await changeFragment('#cashier/0/case','Покупатель спешит');
    await action('inspect');
    await changeFragment('#admin/1/case','Сколько стоят сок и печенье?');
    await page.goBack();
    await heading('Покупатель спешит');
    assert.equal(new URL(page.url()).hash,'#cashier/0/case');
    await page.goForward();
    await heading('Сколько стоят сок и печенье?');
    assert.equal(new URL(page.url()).hash,'#admin/1/case');
    await action('bag');
    assert.equal((await remote()).case.evidence[0].label,'В пакете');
    await changeFragment('#completed','Обучение закончено');
    await changeFragment('#welcome','Выберите роль');
    assert.ok(await page.locator('[data-role=cashier]').isVisible());
    await changeFragment('#login','Вход в тренажёр');
    await changeFragment('#tour','Первый товар');
    await changeFragment('#tour/levels','Здесь можно ошибаться');
    await changeFragment('#practice/cash','Сдача наличными');
    await changeFragment('#practice/refusal','Покупатель передумал');
    await changeFragment('#admin/1/case','Сколько стоят сок и печенье?');
    await changeFragment('#welcome','Выберите роль');
    await page.locator('[data-mission=clean]').click();
    await heading('Две одинаковые упаковки');
    await page.locator('[data-shift-exit]').click();
    await heading('Выберите роль');
    await page.goBack();
    await heading('Сколько стоят сок и печенье?');
  }
  assert.deepEqual(errors,[]);
  await desktop.close();
  console.log("PASS navigation on " + url + " — undo, sticky hints, historical review, reload, browser back/forward, unchanged attempts.");
}

(async () => {
  if (!process.argv[2]) throw Error("Provide a disposable server URL or a static Pages URL");
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try { for (const url of process.argv.slice(2)) await check(browser,url); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
