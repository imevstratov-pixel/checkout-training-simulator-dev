// Observe real Web Audio nodes and Web Animations in an isolated Chromium page.
const assert = require("node:assert/strict");
const {chromium} = require("playwright");
const base = process.argv[2] || "http://127.0.0.1:8781/";

async function check(browser,reducedMotion) {
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion});
  page.setDefaultTimeout(6500);
  const tap = selector => page.locator(selector).first().tap();
  await page.addInitScript(() => {
    window.signals = {tones:[],flights:0};
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function(...args) {
      window.signals.tones.push(this.frequency.value);
      return start.apply(this,args);
    };
    const animate = Element.prototype.animate;
    Element.prototype.animate = function(...args) {
      if (this.classList.contains("flying-item")) window.signals.flights++;
      return animate.apply(this,args);
    };
  });
  const signals = () => page.evaluate(() => window.signals);
  const toggle = async () => {
    await tap("[data-profile]");
    await tap("[data-toggle-audio]");
    await tap("[data-profile-close]");
  };
  await page.goto(base);
  await tap("[data-demo]");
  await tap("[data-tour-scan]");
  assert.equal((await signals()).flights,reducedMotion==="reduce"?0:1);
  await tap("[data-tour-next]");
  await tap("[data-tour-done]");
  await tap("[data-mission=cash]");
  await tap("[data-shift-next]");
  const scanned = await signals();
  assert.ok(scanned.tones.includes(1180),"No scanner tone");
  await toggle();
  await tap("[data-shift-next]");
  await tap("[data-shift-pay]");
  await tap("[data-shift-coin]");
  assert.deepEqual((await signals()).tones,scanned.tones,"Muted sounds played");
  await page.reload();
  await tap("[data-shift-coin]");
  assert.deepEqual((await signals()).tones,[],"Mute did not persist");
  await toggle();
  await tap("[data-shift-coin]");
  assert.deepEqual((await signals()).tones.slice(-2),[790,1055]);
  await tap("[data-shift-give]");
  assert.deepEqual((await signals()).tones.slice(-2),[310,245]);
  await page.close();
  console.log("PASS scanner, mute, reload, cash drawer and incorrect change. Motion setting " + reducedMotion);
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined});
  try { for (const setting of ["reduce","no-preference"]) await check(browser,setting); }
  finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
