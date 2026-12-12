// Exercise the three practice purchases independently from profile progression.
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");
const base = process.argv[2] || "http://127.0.0.1:8797/";

async function exercise(page, id, variant, width) {
  await page.evaluate(({id, variant}) => {
    const random = Math.random;
    Math.random = () => variant;
    let snapshot;
    window.awards = [];
    window.remount = () => window.extraShift.mount(document.querySelector("main"), id, {
      save(data) { snapshot = JSON.parse(JSON.stringify(data)); },
      onExit() { window.exited = true; },
      onResult(result) {
        window.awards.push(result);
        return {xp:20, points:100};
      },
    }, snapshot);
    window.remount();
    Math.random = random;
  },{id,variant});
  const get = name => page.locator("[data-shift-" + name + "]");
  const click = name => get(name).first().click();
  async function checkWidth() {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      id + " overflows at " + width + "px");
  }
  await checkWidth();
  await click("hint");
  await click("hint");
  assert.ok(await get("pay").isDisabled());
  await get("scan").first().dragTo(get("next"));
  assert.equal(await get("scan").count(), id === "cash" ? 1 : 2);
  await click("undo");
  assert.equal(await get("scan").count(), id === "cash" ? 2 : 3);
  await click("scan");
  await page.evaluate(() => window.remount());
  while (await get("scan").count()) await click("next");
  if (id === "refusal") {
    const quote = await get("request").textContent();
    const item = (await get("shelf").allTextContents()).find(text => quote.includes(text));
    assert.ok(item);
    await get("shelf").filter({hasText:item}).click();
    await click("undo");
    await get("shelf").filter({hasText:item}).click();
    assert.equal(await get("scan").count(),0);
  }
  await checkWidth();
  await click("pay");
  await click("back");
  await click("pay");
  await checkWidth();
  if (id === "cash") {
    const bill = Number(await get("total").getAttribute("data-shift-total"));
    const paid = Number(await get("paid").getAttribute("data-shift-paid"));
    let change = paid-bill;
    await click("coin");
    await click("clear");
    for (const button of await get("coin").all()) {
      const value = Number(await button.getAttribute("data-shift-coin"));
      while (change >= value) {
        await button.click();
        change -= value;
      }
    }
    await page.evaluate(() => window.remount());
    assert.match(await get("tray").innerText(), new RegExp("^" + (paid-bill) + " "));
    await click("give");
  } else {
    await get("card").dragTo(get("reader"));
  }
  await checkWidth();
  assert.equal(await get("result").getAttribute("data-shift-result"),"success");
  await page.evaluate(() => window.remount());
  assert.equal(await page.evaluate(() => window.awards.length),1);
  assert.equal(await page.evaluate(() => window.awards[0].hintUsed),true);
  await click("retry");
  while (await get("scan").count()) await click("next");
  if (id === "refusal") {
    const quote = await get("request").textContent();
    const wrong = (await get("shelf").allTextContents()).find(text => !quote.includes(text));
    await get("shelf").filter({hasText:wrong}).click();
  }
  if (id === "clean") await get("adjust").filter({hasText:"+"}).first().click();
  await click("pay");
  await click(id === "cash" ? "give" : "card");
  assert.equal(await get("result").getAttribute("data-shift-result"),"error");
  assert.equal(await page.evaluate(() => window.awards.length),2);
  await click("exit");
  assert.equal(await page.evaluate(() => window.exited),true);
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  const errors = [];
  try {
    for (const width of [320,390,1440]) {
      const page = await browser.newPage({viewport:{width,height:820},hasTouch:width < 700,isMobile:width < 700});
      page.setDefaultTimeout(2000);
      page.on("pageerror",err => errors.push(err.message));
      // A disposable document loads the real assets and replaces only the host callbacks.
      const fixture = new URL("shift-fixture.html",base).href;
      await page.route(fixture,route => route.fulfill({contentType:"text/html; charset=utf-8",body:
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="register.css">' +
        '<link rel="stylesheet" href="shift.css"><main class="wrap"></main><script src="shift.js"></script>'}));
      if (!process.argv[2]) {
        await page.route(/\.(css|js|webp|woff2)$/, route => route.fulfill({
          path:path.join(__dirname,"..","static",path.basename(new URL(route.request().url()).pathname))
        }));
      }
      await page.goto(fixture);
      for (const id of ["clean","refusal","cash"]) {
        for (const variant of width === 320 ? [0,.34,.67,.95] : [0]) await exercise(page,id,variant,width);
      }
      await page.close();
      console.log("PASS practice at " + width + "px — basket, shelf, cash, undo, reload and repeat");
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
