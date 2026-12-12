const assert = require('node:assert/strict');

const rice = ['scan:rice', 'dec:rice'];
const coffeeScans = ['scan:bread', 'scan:coffee', 'scan:coffee'];
const coffee = [...coffeeScans, 'dec:coffee'];
const dairy = ['scan:yogurt', 'scan:yogurt', 'scan:milk', 'scan:milk'];

async function enterDemo(page) {
  await page.getByRole('heading', {name:'Вход в тренажёр', exact:true}).waitFor();
  await page.locator('[data-demo]').click();
  await page.locator('[data-tour-skip]').click();
  await page.getByRole('heading', {name:'Выберите роль', exact:true}).waitFor();
}

// Use the same on-screen controls on Pages and on the local server.
// Only the card touch commits a payment, so server tests wait for its response.
async function prepareAction(page, id) {
  const action = page.locator('[data-action="' + id + '"]');
  if (['inspect', 'ask', 'escalate'].includes(id)) {
    const closed = page.locator('details[data-assist]:not([open]) > summary');
    if (await closed.isVisible()) await closed.click();
  }
  await action.waitFor();
  if (id !== 'pay') return action;
  await action.click();
  const card = page.locator('[data-confirm-payment]');
  await card.waitFor();
  assert.equal(await page.getByRole('dialog').count(), 0, 'Card payment opens inline');
  return card;
}

module.exports = {rice, coffee, coffeeScans, dairy, enterDemo, prepareAction};
