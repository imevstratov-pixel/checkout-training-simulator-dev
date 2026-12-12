// Run: node tests/feedback-batch.cjs https://user.github.io/project/
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = new URL(process.argv[2] || "http://127.0.0.1:8765/");
const issueForm = "https://github.com/imevstratov-pixel/checkout-training-simulator-dev/issues/new";
const batch = page => page.getByRole("dialog", {name:"Все правки к прототипу"});
const send = page => page.locator("[data-review-send]");

function reviewUrl(fragment = "") {
  const url = new URL(base);
  url.searchParams.set("review","1");
  if (fragment === "report") url.searchParams.set("example","report");
  else url.hash = fragment;
  return url.href;
}

async function nativeNote(page, text) {
  await page.getByRole("button", {name:"Start feedback mode",exact:true}).click();
  await page.locator("main h1").click();
  const field = page.locator("[data-annotation-popup] textarea");
  await field.fill(text);
  await field.press("Enter");
}

async function screenNote(page, text) {
  await page.getByRole("button",{name:"Добавить замечание"}).click();
  await page.locator("#checkout-feedback-text").fill(text);
  await page.getByRole("button",{name:"Сохранить замечание"}).click();
}

async function test(browser, desktop) {
  const context = await browser.newContext(desktop ? {
    viewport:{width:1440,height:900}
  } : {
    viewport:{width:360,height:780}, isMobile:true, hasTouch:true
  });
  const errors = [];
  context.on("page", page => page.on("pageerror", error => errors.push(error.message)));
  const page = await context.newPage();
  const first = "Первая проверка списка";
  const second = "Вторая проверка списка";
  const third = "Проверка отчёта";
  try {
    await page.goto(reviewUrl("#cashier/0/case"));
    await page.locator("[data-review-send]").waitFor();
    if (desktop) await nativeNote(page,first);
    else await screenNote(page,first);
    await page.getByRole("button",{name:"Отправить все правки (1)",exact:true}).waitFor();
    await page.goto(reviewUrl("#admin/1/review"));
    await page.locator("main h1").waitFor();
    await screenNote(page,second);
    await page.reload();
    await page.getByRole("button",{name:"Отправить все правки (2)",exact:true}).click();
    let link = batch(page).getByRole("link",{name:"Открыть черновик в GitHub"});
    const draft = new URL(await link.getAttribute("href"));
    assert.equal(draft.origin + draft.pathname, issueForm);
    const body = draft.searchParams.get("body");
    for (const token of ["#cashier/0/case","#admin/1/review",first,second]) assert.ok(body.includes(token),token);
    if (desktop) assert.ok(body.includes("["), "Native attachment should identify the targeted element");
    await batch(page).getByRole("button",{name:"Закрыть"}).click();
    await page.goto(reviewUrl("report"));
    await screenNote(page,third);
    await send(page).click();
    link = batch(page).getByRole("link",{name:"Открыть черновик в GitHub"});
    const all = new URL(await link.getAttribute("href")).searchParams.get("body");
    for (const token of [first,second,third,"example=report"]) assert.ok(all.includes(token),token);
    // Inspect the destination, without actually submitting a public issue.
    await context.route(issueForm + "*", route => route.fulfill({contentType:"text/html", body:"<p>Draft</p>"}));
    const opened = context.waitForEvent("page");
    await link.click();
    const form = await opened;
    await form.waitForURL(issueForm + "*");
    await form.close();
    assert.equal(await batch(page).locator("li").count(),3);
    await batch(page).locator("li").filter({hasText:second}).getByRole("button",{name:"Исключить из отправки"}).click();
    await page.reload();
    await page.getByRole("button",{name:"Отправить все правки (2)",exact:true}).click();
    assert.equal(await batch(page).getByText(second,{exact:true}).count(),0);
    await batch(page).getByRole("button",{name:"Закрыть"}).click();
    const long = "Очень подробное замечание. ".repeat(110);
    await screenNote(page,long);
    await send(page).click();
    const copy = batch(page).getByRole("textbox",{name:"Полный список правок"});
    assert.ok((await copy.inputValue()).includes(long.trim()));
    assert.deepEqual(errors,[]);
    console.log("PASS " + (desktop ? "desktop Agentation" : "mobile") + " — three screens, one draft, reload, report, explicit exclusion, long-text fallback.");
  } finally { await context.close(); }
}

async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try { await test(browser,true); await test(browser,false); } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
