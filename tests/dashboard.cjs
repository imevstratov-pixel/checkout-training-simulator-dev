// Run against the isolated static preview or GitHub Pages with Node and Playwright.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

async function check(browser,width) {
  const page = await browser.newPage({viewport:{width,height:820},hasTouch:width<768,isMobile:width<768});
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const region = page.getByRole("tabpanel");
  const text = sel => region.locator(sel).allTextContents();
  async function checkLayout(name) {
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), name + " overflows at " + width);
    if (process.env.DASH_CAPTURE) await page.screenshot({path:process.env.DASH_CAPTURE + "/" + name + "-" + width + ".png",fullPage:true});
  }
  await page.goto(new URL("?example=report", process.argv[2] || "http://127.0.0.1:8781/").href);
  await region.locator(".ci-ring").waitFor();
  assert.equal(await region.locator(".ci-wedge").count(),15);
  assert.deepEqual(await text(".ci-status b"),["8","3","2","2"]);
  assert.deepEqual(await text(".ci-ringlabel small"),["8 из 15"]);
  assert.deepEqual(await text(".ci-feedback .ci-value b"),["+46,2"]);
  await checkLayout("director");
  // The arc itself selects a result. Its bounding-box centre lies in the empty
  // middle, so press the midpoint of the first inactive wedge along its stroke.
  const wedge = region.locator('.ci-wedge[data-result="3"]').first();
  await wedge.scrollIntoViewIfNeeded();
  const marker = await wedge.evaluate(circle => {
    const point = circle.getPointAtLength(-Number(circle.getAttribute("stroke-dashoffset")) +
      Number(circle.getAttribute("stroke-dasharray").split(" ")[0])/2);
    const {x,y} = point.matrixTransform(circle.getScreenCTM());
    return {x,y};
  });
  if (width < 768) await page.touchscreen.tap(marker.x,marker.y);
  else await page.mouse.click(marker.x,marker.y);
  assert.equal(await region.locator(".ci-status").nth(3).getAttribute("aria-pressed"),"true");
  await region.locator(".ci-status").nth(1).click();
  assert.deepEqual(await text('[data-chart="stores"] li small'),["1 из 5","1 из 5","1 из 5"]);
  assert.deepEqual(await text(".ci-ringlabel small"),["3 из 15"]);
  await region.locator(".ci-status").nth(2).press("Enter");
  assert.deepEqual(await text(".ci-ringlabel small"),["2 из 15"]);
  assert.equal(await region.locator(".ci-wedge[data-active=true]").count(),2);
  assert.deepEqual(await text(".ci-receipt .ci-value b"),["12","11"]);
  await region.locator('[data-pass="1"]').click();
  assert.deepEqual(await text(".ci-receipt .ci-value b"),["15","11"]);
  await region.locator('[data-pass="0"]').click();
  assert.deepEqual(await text(".ci-receipt .ci-value b"),["12","11"]);
  await page.getByRole("tab",{name:"Администратор"}).click();
  await region.locator("[data-store]").waitFor();
  await checkLayout("admin");
  assert.deepEqual(await text(".ci-info h3"),["Кассир К-102"]);
  await region.locator("[data-staff]").nth(2).click();
  assert.deepEqual(await text(".ci-info h3"),["Кассир К-103"]);
  assert.match(await region.locator(".ci-info").innerText(),/не завершена/);
  await region.locator("[data-store]").selectOption("1");
  assert.deepEqual(await text(".kpi strong"),["80 %","5 / 5","1"]);
  assert.deepEqual(await text(".ci-info h3"),["Кассир К-203"]);
  await region.locator("[data-store]").selectOption("2");
  await region.locator("[data-staff]").nth(1).press("Enter");
  assert.deepEqual(await text(".ci-info h3"),["Кассир К-302"]);
  await region.locator(".ci-roster summary").click();
  assert.equal(await region.locator("tbody tr:visible").count(),5);
  await page.getByRole("tab",{name:"Директор филиала"}).click();
  assert.deepEqual(await text(".ci-ringlabel small"),["2 из 15"]);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log("PASS dashboard " + width + " — role, status, stores, attempts, staff, details");
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try { await Promise.all([320,360,390,768,1280].map(width=>check(browser,width))); }
  finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
