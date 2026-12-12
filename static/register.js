/* The register renders the same actions for a tap, keyboard or drag. The case engine
   owns quantities, scan events, corrections and the final decision. */
(() => {
  "use strict";

  let payment = null;
  let deciding = null;
  let audio;
  let quiet = false;
  try { quiet = localStorage.getItem("checkout:silent") === "yes"; } catch { /* Optional preference. */ }

  function soundButton() {
    const label = quiet ? "Включить звук" : "Выключить звук";
    return '<button class="sound-key" data-sound aria-label="' + label + '" title="' + label + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/>' +
      (quiet ? '<path d="m16 9 6 6m-6 0 6-6"/>' : '<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>') + '</svg></button>';
  }

  function prepareAudio() {
    if (quiet || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch { /* Visual feedback is available even when audio is blocked. */ }
  }

  function beep(frequency, delay = 0) {
    if (quiet || audio?.state !== "running") return;
    const at = audio.currentTime + delay;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(0.0001, at);
    volume.gain.exponentialRampToValueAtTime(0.045, at + .006);
    volume.gain.exponentialRampToValueAtTime(.0001, at + .105);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start(at);
    oscillator.stop(at + .11);
  }

  function play(name) {
    if (quiet) return;
    prepareAudio();
    const notes = {scan:[1180],coin:[790,1055],error:[310,245],success:[523,659,784],level:[523,659,784,1047],step:[620]};
    (notes[name] || []).forEach((frequency,i) => beep(frequency, i * .092));
  }

  function picture(id) {
    return '<span class="product-art product-' + escapeHTML(id) + '" aria-hidden="true"></span>';
  }

  function shopper(s) {
    const illustration = s.stage === 0 ? scene(s.role) :
      '<div class="customer-shot shot-' + s.role + '-' + s.stage + '" aria-hidden="true"></div>';
    return '<section class="shopper">' + illustration +
      '<div class="speech">' + heading(s.case.title) +
      '<p>«' + escapeHTML(s.case.quote.replace(/\.$/, "")) + '»</p></div></section>';
  }

  function goodsOnBelt(c) {
    return c.belt.flatMap(item => Array.from({length:item.qty}, (_, index) => {
      const key = "scan:" + escapeHTML(item.id);
      const identifier = index ? 'data-unit="' + key + '"' : 'data-action="' + key + '"';
      const disabled = c.actions.some(a => a.id === key) ? '' : ' disabled';
      return '<button class="unit" type="button" ' + identifier + disabled + ' data-move="product" aria-label="Сканировать · ' +
        escapeHTML(item.label) + (item.qty > 1 ? ', ' + (index + 1) + ' из ' + item.qty : '') + '">' +
        picture(item.id) + '<span>' + escapeHTML(item.label) + '</span></button>';
    })).join("");
  }

  function scanStatus(c) {
    if (c.scanResult?.status === "miss") return "Штрихкод не считался.";
    if (c.scanResult && !c.belt.length && c.actions.some(a => a.id === "hint"))
      return "Сверьте количество. Если нужно, поправьте его кнопками «−» и «+».";
    if (c.scanResult) {
      const scan = c.scanResult;
      return escapeHTML(scan.label) + ' · В чеке ' + scan.qty + ' шт.';
    }
    if (c.note && !c.evidence.some(fact => fact.text === c.note)) return escapeHTML(c.note);
    return c.belt.length ? "Нажмите на товар или перетащите его на сканер." : "Сверьте количество в чеке с покупкой.";
  }

  function belt(c, isHint) {
    const empty = !c.belt.length;
    const miss = c.scanResult?.status === "miss";
    const bag = c.basket.map(item => '<span class="bag-item">' + picture(item.id) +
      '<span>' + escapeHTML(item.label) + ' × ' + item.qty + '</span></span>').join("");
    const cargo = empty ? '<div class="bagged"><b>У покупателя</b><div>' + bag + '</div></div>' : goodsOnBelt(c);
    const signal = isHint ? (empty ? 'Сверьте чек с покупкой.' : 'Нажмите на товар или перетащите его на сканер.') : scanStatus(c);
    return '<section class="goods-station' + (miss ? ' missed' : '') + '" aria-label="Лента и сканер">' +
      '<div class="counter"><div class="conveyor">' + cargo + '</div>' +
      '<button data-scanner type="button" ' + (empty ? 'disabled' : 'aria-label="Сканировать следующий товар"') + '>' +
      '<span class="scanner-window"><i></i></span><span>Сканер</span></button></div>' +
      '<p class="belt-status">' + signal + '</p></section>';
  }

  function assistance(c) {
    const options = c.actions.filter(a => ["inspect","ask","escalate"].includes(a.id));
    const legacy = c.actions.filter(a => a.id.startsWith("inc:") &&
      ![...c.receipt,...c.belt].some(item => a.id === "inc:" + item.id));
    const oldKeys = legacy.map(a => actionButton(a, "choice", "Добавить «" + a.label.split(" · ").at(-1) + "»")).join("");
    return '<details data-assist><summary>Сверка и помощь</summary>' + evidence(c) +
      '<div class="actions">' + options.map(a => actionButton(a,"choice")).join("") + oldKeys + '</div></details>';
  }

  function till(c, paying) {
    const actions = new Map(c.actions.map(a => [a.id,a]));
    const lines = c.receipt.map(item => {
      const label = escapeHTML(item.label);
      const stepper = '<div class="stepper" role="group" aria-label="Количество · ' + label + '">' +
        quantityButton(actions.get("dec:" + item.id), "−") + '<span>' + item.qty + '</span>' +
        quantityButton(actions.get("inc:" + item.id), "+") + '</div>';
      return '<li class="sale-row' + (c.scanResult?.id === item.id ? ' recent' : '') + '">' +
        picture(item.id) + '<div><b>' + label + '</b><small>' + money(item.price) + ' / шт.</small></div>' +
        (paying ? '<span>' + item.qty + ' шт.</span>' : stepper) +
        '<strong>' + money(item.price * item.qty) + '</strong></li>';
    }).join("");
    const footer = paying ? '' :
      '<button class="strong pay-key" data-fluid-button="primary" data-action="pay"' +
      (c.total && actions.has("pay") ? "" : " disabled") + '>К оплате</button>';
    const name = paying ? 'К оплате</h2><button data-cancel-payment>Вернуться к чеку</button>' : 'Чек</h2><span>Открыт</span>';
    return '<section class="till" data-terminal><div class="till-name"><h2 tabindex="-1">' + name + '</div>' +
      (lines ? '<ul class="sale-lines">' + lines + '</ul>' :
        '<div class="blank-receipt"><i aria-hidden="true"></i>Здесь появятся товары с ленты</div>') +
      '<div class="total"><span>Итого</span><strong class="amount">' + money(c.total) + '</strong></div>' + footer + '</section>';
  }

  function pinPad() {
    return '<section class="payment-desk"><div class="tap-stage">' +
      '<button type="button" class="bank-card" data-confirm-payment data-move="card" aria-label="Приложить карту">' +
      '<span aria-hidden="true" class="chip"></span><b>Приложить карту</b></button>' +
      '<div class="reader" data-reader><div class="reader-screen"><svg viewBox="0 0 52 48" aria-hidden="true">' +
      '<path d="M10 19q4 5 0 10m8-16q9 11 0 22m9-27q13 16 0 32m9-37q17 21 0 42"/></svg></div>' +
      '<div class="reader-keys" aria-hidden="true">' + '<i></i>'.repeat(12) + '</div></div></div>' +
      '<p class="belt-status">Нажмите на карту или перетащите её к терминалу.</p></section>';
  }

  function findings(c, checks) {
    const facts = c.evidence.map(fact => '<div class="finding"><b>' + escapeHTML(fact.label) + '</b>' +
      (fact.items?.length ? '<div class="found-goods">' + fact.items.map(item => '<span>' + picture(item.id) +
        escapeHTML(item.label) + ' × ' + item.qty + '</span>').join("") + '</div>' :
        '<span>' + escapeHTML(fact.text) + '</span>') + '</div>').join("");
    return '<div class="findings">' + facts + (checks.length ?
      '<div class="actions">' + checks.map(a => actionButton(a, "choice")).join("") + '</div>' : '') + '</div>';
  }

  function adminPanel(s, checks) {
    const c = s.case;
    const selected = c.receipt.find(item => c.selectedRow === item.id);
    const choices = c.actions.filter(a => /^(row|qty|procedure|say):/.test(a.id));
    const change = c.actions.find(a => a.id === "reselect");
    const step = !selected ? "Какой товар проверите?" : !c.selectedQty ? "Выберите количество для операции" :
      c.procedure ? "Что скажете покупателю?" : "Что сделаете на кассе?";
    const operation = {refund:"Возврат",hand:"Выдача",charge:"Доплата"}[c.procedure];
    const heading = selected ? '<p class="selected-item">' + (operation ? operation + ' · ' : '') + escapeHTML(selected.label) + ' · ' +
      (c.selectedQty ? c.selectedQty + ' шт. · ' + money(c.selectedQty * selected.price) : 'в чеке ' + selected.qty + ' шт.') + '</p>' : '';
    const verify = checks.length && !selected && deciding !== s;
    const skip = s.stage ? '<button data-decide>Перейти к решению</button>' : '';
    const panel = verify ? skip : '<section class="admin-decision">' + heading + '<h2>' + step +
      '</h2><div class="decision-actions">' + choices.map(a => actionButton(a,"choice")).join("") +
      '</div>' + (change ? actionButton(change,"change") : '') + '</section>';
    return '<section class="admin-panel" data-terminal>' + receipt(c) + panel + '</section>';
  }

  function workspace(s, hintActive) {
    const c = s.case;
    const isCashier = s.role === "cashier";
    const checks = c.actions.filter(a => a.id === "bag" || a.id === "counter");
    const paying = payment === s;
    const operation = isCashier ? paying ? pinPad() : belt(c, hintActive) : findings(c, checks);
    return '<article class="desk' + (isCashier ? ' cashier-desk' : ' admin-desk') + (paying ? ' paying' : '') + '">' +
      '<div class="counter-side">' + shopper(s) + operation + '</div>' +
      (isCashier ? till(c,paying) : adminPanel(s,checks)) +
      (isCashier && !paying ? assistance(c) : '') + '</article>';
  }

  function destination(source) {
    return app.querySelector(source.dataset.move === "card" ? "[data-reader]" : "[data-scanner]");
  }

  function fly(source, target, card) {
    if (!source || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = (source.querySelector(".product-art") || source).getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const clone = (source.querySelector(".product-art") || source).cloneNode(true);
    clone.inert = true;
    clone.classList.add("flying-item");
    clone.style.cssText = "width:" + from.width + "px;height:" + from.height + "px;top:" + from.top + "px;left:" + from.left + "px";
    document.body.append(clone);
    const dx = to.left - from.left + (to.width - from.width) / 2;
    const dy = to.top - from.top + (to.height - from.height) / 2;
    const motion = clone.animate([{transform:"translate(0,0)"},{transform:"translate(" + dx + "px," + dy +
      "px) scale(.8)",offset:.8},{opacity:0,transform:"translate(" + dx + "px," + dy + "px) scale(.72)"}],
      {duration:card ? 370 : 260,easing:"ease-out"});
    motion.onfinish = motion.oncancel = () => clone.remove();
  }

  let drag;
  function clearDrag() {
    if (!drag) return;
    drag.source.classList.remove("moving");
    drag.source.style.removeProperty("transform");
    drag.target.classList.remove("aim");
    drag = null;
  }

  function bind() {
    app.addEventListener("pointerdown", event => {
      const source = event.target.closest("[data-move]");
      if (!source || source.disabled || event.button || !event.isPrimary || pending) return;
      const target = destination(source);
      drag = {source,target,id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
      source.setPointerCapture(event.pointerId);
    });
    app.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx,dy) < 7) return;
      drag.moved = true;
      drag.source.classList.add("moving");
      drag.source.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.05)";
      const rect = drag.target.getBoundingClientRect();
      drag.over = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      drag.target.classList.toggle("aim", drag.over);
    });
    app.addEventListener("pointerup", event => {
      if (!drag || drag.id !== event.pointerId) return;
      const {source,moved,over} = drag;
      clearDrag();
      if (moved) {
        // Pointer capture sends a synthetic click to the source even on a missed drop.
        const suppress = e => { if (e.detail) { e.preventDefault(); e.stopImmediatePropagation(); } };
        source.addEventListener("click",suppress,{once:true,capture:true});
        setTimeout(() => source.removeEventListener("click",suppress,true), 0);
        if (over) source.click();
      }
    });
    app.addEventListener("pointercancel",clearDrag);
    app.addEventListener("lostpointercapture",clearDrag);
    document.addEventListener("keydown",event => {
      if (event.key === "Escape" && payment && !document.querySelector("dialog[open]")) {
        app.querySelector("[data-cancel-payment]")?.click();
      }
    });
  }

  function handle(button) {
    if (button.hasAttribute("data-decide")) {
      deciding = state;
      draw(state);
      app.querySelector(".admin-decision .choice")?.focus();
      return true;
    }
    if (button.hasAttribute("data-sound")) {
      quiet = !quiet;
      try { localStorage.setItem("checkout:silent", quiet ? "yes" : "no"); } catch { /* Tab only. */ }
      button.outerHTML = soundButton();
      app.querySelector("[data-sound]").focus({preventScroll:true});
      if (!quiet) { prepareAudio(); beep(1000); }
      return true;
    }
    if (button.hasAttribute("data-scanner")) {
      app.querySelector(".unit:not(:disabled)")?.click();
      return true;
    }
    if (button.dataset.action === "pay" || button.hasAttribute("data-cancel-payment")) {
      payment = button.dataset.action === "pay" ? state : null;
      draw(state);
      const target = app.querySelector(payment ? "[data-confirm-payment]" : "[data-action=pay]");
      target.focus({preventScroll:true});
      if (target.getBoundingClientRect().top < 60 || target.getBoundingClientRect().bottom > innerHeight) target.scrollIntoView({block:"center"});
      return true;
    }
    return false;
  }

  async function commit(button, action) {
    prepareAudio();
    const card = action === "pay";
    const target = destination(button);
    fly(button,target,card);
    // Saving starts on contact, even if the user reloads mid-animation.
    const posted = request("action",{id:action,revision:state.revision});
    const delay = card && !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? new Promise(resolve => setTimeout(resolve,300)) : Promise.resolve();
    const [updated] = await Promise.all([posted,delay]);
    if (!card && updated.case.scanResult?.status === "miss") beep(235);
    else if (!card) {
      beep(1180);
      if (updated.case.scanResult?.added === 2) beep(1180,.125);
    }
    render(updated);
    app.querySelector("[data-scanner]")?.classList.add("just-read");
  }

  function sync(s) {
    clearDrag();
    if (s !== deciding) deciding = null;
    if (s !== payment) payment = null;
  }

  window.register = {workspace, soundButton, bind, handle, commit, sync, play, prepareAudio, fly,
    isQuiet:()=>quiet, toggle:()=>{quiet=!quiet;try {localStorage.setItem("checkout:silent",quiet?"yes":"no")} catch {} play("step")},
    isPaying:s => payment === s};
})();
