"use strict";

const app = document.querySelector("#app");
const context = document.querySelector("#context");
const errorBox = document.querySelector("#error");
const announce = document.querySelector("#announce");
const roles = {cashier: "Кассир", admin: "Администратор"};
const accounts = {author: "Автор проекта", customer: "Заказчик"};
const steps = ["Тренировка", "Покупка 1", "Покупка 2", "Итог"];
const isPages = document.documentElement.hasAttribute("data-pages");
const params = new URLSearchParams(location.search);
const isReview = params.get("review") === "1";
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[char]));
const money = number => Number(number).toLocaleString("ru-RU") + " ₽";
let state = null;
let pending = false;
let hint = null;

async function request(path, data) {
  if (isPages) return window.pagesLearner.request(path, data);
  const options = {cache: "no-store"};
  if (data !== undefined) {
    options.method = "POST";
    options.headers = {"Content-Type": "application/json"};
    options.body = JSON.stringify(data);
  }
  const {response, payload} = await fetchJSON("/api/" + path, options);
  if (!response.ok) {
    const error = new Error(payload?.error || "Не получилось выполнить действие. Повторите попытку.");
    error.status = response.status;
    throw error;
  }
  return payload;
}

async function fetchJSON(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("Не удалось связаться с сервером. Проверьте подключение и повторите попытку.");
  }
  try {
    return {response, payload:await response.json()};
  } catch {
    throw new Error("Не удалось загрузить данные. Обновите страницу.");
  }
}

function heading(text) {
  return '<h1 tabindex="-1">' + escapeHTML(text) + '</h1>';
}

function progress(index) {
  return '<ol class="path" aria-label="Шаги тренажёра">' + steps.map((step, i) =>
    '<li' + (i === index ? ' aria-current="step"' : '') + '>' + step + '</li>').join("") + '</ol>';
}

const completionKey = "checkout:finished:" + location.pathname + (isReview ? ":review" : "");
let finishedHere = false;
try { finishedHere = sessionStorage.getItem(completionKey) === "yes"; } catch { /* Optional persistence. */ }
if (isReview) document.querySelector(".brand").href = "./?review=1#welcome";

function offerReview(fragment, example = false) {
  const entry = document.querySelector("#review-entry");
  if (isReview) return;
  entry.href = example ? "./?review=1&example=report" : "./?review=1" + fragment;
  entry.hidden = false;
}

function markFinished(done) {
  finishedHere = done;
  try {
    if (done) sessionStorage.setItem(completionKey, "yes");
    else sessionStorage.removeItem(completionKey);
  } catch { /* The current tab still works without storage. */ }
}

function scene(role, extra = "") {
  const cashier = role === "cashier";
  return '<img class="shop-scene ' + extra + '" width="640" height="360" src="./' +
    (cashier ? 'cashier' : 'admin') + '-scene.webp" alt="' +
    (cashier ? 'Кассир за прилавком разговаривает с покупателем' : 'Покупательница показывает администратору чек') + '">';
}

const dashboardURL = "./?" + (isReview ? "review=1&" : "") + "example=report";
const dashboardLink = () => '<a class="report-link" data-dashboard href="' + dashboardURL + '">Пример дашборда</a>';
const headerDashboard = document.querySelector(".mast [data-dashboard]");
headerDashboard.href = dashboardURL;
if (params.get("example") === "report") headerDashboard.setAttribute("aria-current", "page");

function welcome() {
  if (finishedHere) return '<div class="reading completed">' + heading("Обучение закончено") +
    '<p>Вы разобрали три покупки. Теперь можно закрыть вкладку.</p>' +
    '<div class="actions"><button data-fluid-button="secondary" data-ui="restart">Начать заново</button>' +
    dashboardLink() + '</div></div>';
  const card = (role, description, label) => '<section class="role role-' + role + '">' + scene(role) +
    '<div class="role-body"><h2>' + roles[role] + '</h2><p>' + description + '</p><button class="strong" data-fluid-button="primary" data-role="' +
    role + '">' + label + '</button></div></section>';
  return '<div class="welcome-intro">' + heading("Выберите роль") +
    '<p class="intro">На тренировке можно взять подсказку. Затем вы разберёте две покупки самостоятельно.</p></div><div class="roles">' +
    card("cashier", "Покупатель готов платить. Сверьте товары на ленте с чеком.", "Встать за кассу") +
    card("admin", "Покупатель вернулся с чеком. Разберитесь, за что он заплатил и что забрал.", "Помочь покупателю") +
    '</div><p class="data-note">' + (isPages
      ? 'Этот браузер запомнит, где вы остановились, и сохранит ваши ответы.'
      : 'Автор и заказчик видят в отчёте ваш код, действия, время, подсказки, отзывы и результаты.') + '</p>';
}

function actionButton(action, extra = "", label = action.label) {
  return '<button type="button" data-action="' + escapeHTML(action.id) + '" data-fluid-button="' +
    (extra === "strong" ? "primary" : "secondary") + '" class="' + extra + '">' + escapeHTML(label) + '</button>';
}

function quantityButton(action, symbol) {
  if (!action) {
    const limit = symbol === "−" ? "В чеке уже 0 штук" : "В чеке уже 99 штук";
    return '<button type="button" class="adjust" disabled aria-label="' + limit + '">' + symbol + '</button>';
  }
  return '<button type="button" class="adjust" data-action="' + escapeHTML(action.id) + '" aria-label="' +
    escapeHTML(action.label) + '">' + symbol + '</button>';
}

function receipt(c) {
  const entries = c.receipt.map(item => '<li class="ticket-line"><span>' + escapeHTML(item.label) +
    '<small>' + item.qty + ' × ' + money(item.price) + '</small></span><b>' + money(item.qty * item.price) + '</b></li>').join("");
  return '<section class="ticket"><h2>' + escapeHTML(c.receiptTitle) + '</h2><ul class="ticket-lines">' +
    (entries || '<li>Чек пока пуст.</li>') + '</ul><div class="total"><span>Итого</span><strong>' +
    money(c.total) + '</strong></div><div class="barcode" aria-hidden="true"></div></section>';
}

function terminal(c, cashier, actions) {
  const selected = c.receipt.find(item => item.id === c.selectedRow);
  let controls;
  if (cashier) {
    const rows = c.receipt.map(item => '<li><span>' + escapeHTML(item.label) + '</span><div class="stepper" role="group" aria-label="Количество · ' +
      escapeHTML(item.label) + '">' + quantityButton(actions.get("dec:" + item.id), "−") + '<span>' + item.qty +
      '</span>' + quantityButton(actions.get("inc:" + item.id), "+") + '</div></li>').join("");
    const missing = c.actions.filter(a => a.id.startsWith("inc:") && !c.receipt.some(item => a.id === "inc:" + item.id));
    controls = '<ul class="pos-lines">' + rows + '</ul><div class="scanner-actions"><button type="button" data-scanner aria-haspopup="dialog">' +
      '<span class="scan-icon" aria-hidden="true"></span>Сканировать товар</button>' +
      missing.map(a => actionButton(a, "scan", "Сканировать «" + a.label.split(" · ").at(-1) + "»")).join("") +
      '</div><div class="decision-actions">' + actionButton(actions.get("pay"), "strong", "Принять оплату") +
      (actions.has("escalate") ? actionButton(actions.get("escalate"), "secondary", "Позвать администратора") : "") + '</div>';
  } else {
    const options = c.actions.filter(a => /^(qty:|procedure:|say:)/.test(a.id));
    const pick = c.actions.filter(a => a.id.startsWith("row:"));
    const question = !selected ? "Какую строку чека проверить?" : options[0]?.id.startsWith("qty:") ?
      "Выберите количество для операции" : options[0]?.group;
    controls = '<h3 class="pos-question">' + escapeHTML(question) + '</h3><div class="decision-actions">' +
      pick.map(a => actionButton(a, "choice", a.label + " · " + c.receipt.find(item => a.id === "row:" + item.id).qty + " шт. в чеке")).join("") +
      options.map(a => actionButton(a, "choice")).join("") +
      (actions.has("reselect") ? actionButton(actions.get("reselect"), "secondary", "Выбрать другую строку") : "") + '</div>';
  }
  const screen = '<div class="pos-screen"><span>' + (cashier ? 'К оплате' : 'Оплаченный чек') + '</span><strong class="amount">' +
    money(c.total) + '</strong><span class="screen-detail">' + (selected ? 'Строка · ' + escapeHTML(selected.label) :
      c.receipt.map(item => escapeHTML(item.label) + ' × ' + item.qty).join("  /  ") || "Чек пуст") + '</span></div>';
  return '<section class="decision" data-terminal><div class="pos-title"><span class="pilot" aria-hidden="true"></span><h2>' +
    (cashier ? 'Касса' : 'Касса администратора') + '</h2></div>' + screen + controls + '</section>';
}

function openScanner() {
  const dialog = document.createElement("dialog");
  dialog.className = "scanner-dialog";
  dialog.setAttribute("aria-labelledby","scanner-title");
  const options = state.case.actions.filter(a => a.id.startsWith("inc:"));
  dialog.innerHTML = '<h2 id="scanner-title">Сканер товаров</h2><p>' + (options.length ? 'Нажмите на товар. В чеке появится ещё одна штука.' :
    'Сейчас добавить товар нельзя. Закройте сканер и сверьтесь с чеком.') + '</p><div class="decision-actions">' +
    options.map(a => '<button data-scan="' + escapeHTML(a.id) + '">' + escapeHTML(a.label.split(" · ").at(-1)) + '</button>').join("") +
    '</div><button data-close>Закрыть сканер</button>';
  const trigger = app.querySelector("[data-scanner]");
  dialog.addEventListener("close", () => { dialog.remove(); if (trigger.isConnected) trigger.focus(); }, {once:true});
  dialog.addEventListener("click", event => {
    const choice = event.target.closest("button");
    if (!choice) return;
    dialog.close();
    if (choice.dataset.scan) void guarded(async () => {
      const updated = await request("action",{id:choice.dataset.scan, revision:state.revision});
      render(updated);
      app.querySelector("[data-scanner]")?.focus({preventScroll:true});
    });
  });
  document.body.append(dialog);
  dialog.showModal();
}

function evidence(c) {
  if (!c.evidence.length) return "";
  return '<dl class="facts">' + c.evidence.map(fact =>
    '<div><dt>' + escapeHTML(fact.label) + '</dt><dd>' + escapeHTML(fact.text) + '</dd></div>').join("") + '</dl>';
}

function hintButton(open) {
  const label = open ? "Скрыть подсказку" : "Показать подсказку";
  return '<button class="eye-help" data-action="hint" aria-expanded="' + open +
    '" aria-label="' + label + '" title="' + label + '">' +
    '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' +
    '<path d="M2 12s3.7-6.5 10-6.5S22 12 22 12s-3.7 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg></button>';
}

function interaction(s) {
  const c = s.case;
  const cashier = s.role === "cashier";
  const currentHint = hint && hint.code === s.participantCode && hint.revision === s.revision;
  const actions = new Map(c.actions.map(action => [action.id, action]));
  const checks = c.actions.filter(action => ["ask","inspect","bag","counter"].includes(action.id));
  return progress(s.stage) + '<div class="case-heading">' + heading(c.title) +
    (actions.has("hint") ? hintButton(Boolean(currentHint && hint.open)) : '') + '</div>' +
    (currentHint && hint.open ? '<p class="note hint-card">' + escapeHTML(c.note) + '</p>' : '') +
    '<article class="desk"><div class="case-context"><div class="conversation">' + scene(s.role) +
    '<blockquote><span>Покупатель</span><p>«' + escapeHTML(c.quote.replace(/\.$/, "")) + '»</p></blockquote></div>' +
    '<section class="checks"><h2>' + (checks.length ? 'Сверьте покупку' : 'Что вы проверили') + '</h2>' + evidence(c) +
    (checks.length ? '<div class="actions">' + checks.map(a => actionButton(a)).join("") + '</div>' : '') +
    '</section></div><div class="workstation">' + terminal(c, cashier, actions) +
    (c.note && !currentHint ? '<p class="note action-note">' + escapeHTML(c.note) + '</p>' : '') +
    '</div><div class="ticket-tray">' + receipt(c) + '</div></article>';
}

function review(s) {
  const c = s.case;
  const out = c.outcome;
  const next = ["Начать первую покупку", "Начать вторую покупку", "Посмотреть результат"][s.stage];
  return progress(s.stage) + '<div class="reading">' + heading("Разбор покупки") +
    '<section class="frame outcome"><h2>' + escapeHTML(out.title) + '</h2><p>' + escapeHTML(out.text) + '</p></section>' +
    Reflection.recall(s) + '<details class="frame paid-details"><summary>Посмотреть оплаченный чек</summary>' +
    receipt({...c,receiptTitle:"Оплаченный чек"}) + '</details>' + Reflection.moduleSurvey(s) +
    '<div class="actions review-nav"><button class="strong" data-fluid-button="primary" data-go="next">' + next +
    '</button><button data-go="retry">Повторить покупку</button></div>' +
    (s.stage > 0 ? '<p class="meta">После повтора результат первой попытки сохранится.</p>' : '') + '</div>';
}

function finish(s) {
  const passed = s.summary.length === 2 && s.summary.every(item => item.firstSuccess);
  const entries = s.summary.map(item => '<li><strong>' + escapeHTML(item.title) + '</strong><span>Первая попытка — ' +
    (item.firstSuccess ? 'зачёт' : 'ошибка') + (item.attempts > 1 ? '. Всего попыток — ' + item.attempts +
    '. Последняя — ' + (item.lastSuccess ? 'зачёт' : 'ошибка') : '') + '.</span></li>').join("");
  return progress(3) + '<div class="reading">' + heading("Ваш результат") +
    '<section class="frame"><h2>' + (passed ? 'Вы справились с обеими покупками с первого раза' : 'Как прошли две покупки') +
    '</h2><ul class="summary-list">' + entries + '</ul></section>' + Reflection.finalSurvey(s) +
    '<div class="actions"><button class="strong" data-fluid-button="primary" data-go="reset">Закончить обучение</button>' + dashboardLink() + '</div></div>';
}

function render(next, replaceEntry = false) {
  window.checkoutNavigation.show(next, draw, request, showError, replaceEntry);
}

function draw(next) {
  const previous = state;
  const moved = !previous || next.screen !== previous.screen || next.stage !== previous.stage ||
    (next.screen === "case" && next.attemptNo !== previous.attemptNo);
  const focusKey = document.activeElement?.dataset.action;
  state = next;
  const fragment = next.role ? '#' + next.role + '/' + next.stage + '/' + next.screen : (finishedHere ? '#completed' : '#welcome');
  offerReview(fragment);
  if (isReview) {
    if (location.hash !== fragment) {
      history.replaceState(history.state, "", location.pathname + location.search + fragment);
      window.dispatchEvent(new Event("hashchange"));
    }
  }
  context.textContent = roles[state.role] || "";
  const pages = {welcome, case: interaction, review, finish};
  window.checkoutUI?.dispose(app);
  app.innerHTML = pages[state.screen](state);
  window.checkoutUI?.mount(app);
  window.checkoutNavigation.decorate(app);
  app.setAttribute("aria-busy","false");
  document.title = (app.querySelector("h1")?.textContent || "Тренажёр") + " — Учебная касса";
  if (moved) {
    if (previous) app.querySelector("h1")?.focus({preventScroll:true});
    window.scrollTo(0,0);
  } else if (focusKey) {
    const sameButton = app.querySelector('[data-action="' + CSS.escape(focusKey) + '"]');
    if (sameButton) sameButton.focus({preventScroll:true});
    else if (state.screen === "case") {
      let target;
      if (["ask","inspect","bag","counter"].includes(focusKey)) {
        target = app.querySelector(".checks [data-action]") || app.querySelector(".decision [data-action]");
      } else {
        target = app.querySelector(".decision-actions .choice") || app.querySelector(".stepper [data-action]") ||
          app.querySelector("[data-scanner]");
      }
      target?.focus({preventScroll:true});
      if (target && (target.getBoundingClientRect().bottom > innerHeight || target.getBoundingClientRect().top < 70)) {
        target.scrollIntoView({block:"center"});
      }
    }
  }
  announce.textContent = state.screen === "case" ? (state.case.note || "") : "";
}

function grid(headers, rows, empty) {
  if (!rows.length) return '<p class="muted">' + escapeHTML(empty) + '</p>';
  return '<table class="grid"><thead><tr>' + headers.map(h => '<th scope="col">' + escapeHTML(h) + '</th>').join("") +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map((cell, i) =>
      '<td data-label="' + escapeHTML(headers[i]) + '">' + escapeHTML(cell) + '</td>').join("") + '</tr>').join("") +
    '</tbody></table>';
}

function login() {
  context.textContent = "Отчёт";
  app.innerHTML = heading("Войти в закрытый отчёт") + '<form id="login" class="form"><div><label for="account">Ваша роль</label>' +
    '<select name="account" id="account"><option value="author">Автор проекта</option><option value="customer">Заказчик</option></select></div>' +
    '<div><label for="password">Пароль</label><input id="password" name="password" type="password" autocomplete="current-password" required></div>' +
    '<button class="strong" type="submit">Войти</button></form>';
  app.setAttribute("aria-busy","false");
}

function report(data, example = false) {
  if (example) {
    offerReview("", true);
    context.textContent = "";
    app.innerHTML = window.checkoutDashboard(data, isReview);
    window.checkoutUI?.mount(app);
    app.setAttribute("aria-busy","false");
    document.title = "Пример отчёта — Учебная касса";
    return;
  }
  context.textContent = accounts[data.account] || "";
  const metrics = data.roles.map(row => '<div class="frame"><h2>' + roles[row.role] + '</h2>' +
    (row.started ? '<p class="stats"><strong>' + escapeHTML(row.percent) + ' %</strong> · Справились с первого раза ' +
      row.passed + ' из ' + row.started + '</p><p>Пока не закончили — ' + row.unfinished + '</p>' :
      '<p>Пока никто не начал самостоятельные покупки.</p>') + '</div>').join("");
  const status = attempt => attempt.success == null ? "Не завершена" : attempt.success ? "Зачёт" : "Ошибка";
  const namedStage = stage => steps[stage] || "—";
  const trials = (data.attempts || []).map(x => [x.code, roles[x.role], namedStage(x.stage) + " · " + x.title, x.attemptNo, x.hintUsed ? "Да" : "Нет", status(x)]);
  const events = (data.events || []).map(x => [
    new Date(x.time).toLocaleString("ru-RU"), x.code, roles[x.role], namedStage(x.stage), x.choice || x.step,
    x.outcome == null ? "—" : x.outcome ? "Зачёт" : "Ошибка"
  ]);
  app.innerHTML = '<div class="report"><div class="header-line">' + heading("Как сотрудники прошли тренажёр") +
    '<button data-go="logout">Выйти</button></div>' +
    '<p>Сколько сотрудников справились с обеими покупками с первого раза? В расчёт входят все, кто начал первую покупку после тренировки.</p>' +
    '<div class="metrics">' + metrics + '</div>' + Reflection.report(data) + '<section class="frame"><h2>В каких покупках ошибаются</h2>' +
    grid(["Роль","Покупка","Всего попыток","С ошибкой"], data.cases.filter(x => Number(x.stage) > 0).map(x =>
      [roles[x.role],x.title,x.attempts,x.errors]), "Пока никто не начал первую самостоятельную покупку.") + '</section>' +
    '<section class="frame"><h2>Попытки</h2>' + grid(["Код участника","Роль","Покупка","Попытка","Подсказка","Результат"],trials,"Попыток пока нет.") +
    '</section><section class="frame"><h2>Отзывы участников</h2>' + grid(["Код участника","Отзыв"],data.surveys.map(x =>
      [x.code,x.text]),"Ответов пока нет.") + '</section>' + ('events' in data ? '<details class="frame"><summary>Журнал действий</summary>' +
    grid(["Время","Код участника","Роль","Этап","Действие","Результат"],events,"Пока никто не начал тренировку.") + '</details>' : '') + '</div>';
  app.setAttribute("aria-busy","false");
}

function showError(error) {
  errorBox.hidden = false;
  errorBox.textContent = error.message || "Не удалось связаться с сервером.";
}

async function guarded(operation) {
  if (pending) return;
  pending = true;
  errorBox.hidden = true;
  try {
    await operation();
  } catch (error) {
    if (error.status === 409 && state) render(await request("state"));
    showError(error);
  } finally { pending = false; }
}

app.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.type === "submit" && button.form) return;
  if (button.hasAttribute("data-scanner")) { openScanner(); return; }
  if (button.dataset.ui === "restart") { markFinished(false); render(state); return; }
  const {role,action,go} = button.dataset;
  if (!role && !action && !go) return;
  void guarded(async () => {
    if (go === "logout") { await request("logout",{}); location.assign("/staff"); return; }
    const rev = state?.revision;
    if (role) render(await request("start",{role}));
    else if (action === "hint") {
      if (hint && hint.code === state.participantCode && hint.revision === rev) {
        hint.open = !hint.open;
        render(state);
      } else {
        const updated = await request("action",{id:action,revision:rev});
        hint = {code:updated.participantCode, revision:updated.revision, open:true};
        render(updated);
      }
    }
    else if (action) render(await request("action",{id:action,revision:rev}));
    else {
      const updated = await request(go,{revision:rev});
      if (go === "reset") markFinished(true);
      render(updated);
    }
  });
});

app.addEventListener("submit", event => {
  const form = event.target;
  if (form.id !== "login") return;
  event.preventDefault();
  void guarded(async () => {
    await request("login",Object.fromEntries(new FormData(form)));
    location.assign("/report");
  });
});

Reflection.bind({getState:()=>state, request, render, guarded});

void guarded(async () => {
  const path = location.pathname.replace(/\/$/,"");
  if (params.get("example") === "report") {
    const {response, payload} = await fetchJSON("./example-report.json");
    if (!response.ok) throw new Error("Не удалось загрузить пример отчёта. Обновите страницу.");
    report(payload, true);
  } else if (isPages && isReview) {
    if (location.hash === "#welcome" || location.hash === "#completed") markFinished(location.hash === "#completed");
    render(history.state?.checkoutArchive ? await request("state") :
      await window.pagesLearner.openReviewScreen(location.hash === "#completed" ? "#welcome" : location.hash));
  }
  else if (path === "/staff") login();
  else if (path === "/report") report(await request("report"));
  else render(await request("state"));
});

if (isReview && (isPages || location.pathname === "/")) {
  const toolbar = document.createElement("script");
  toolbar.src = new URL("./agentation.js", location.href).href;
  toolbar.onerror = () => showError(new Error("Не удалось загрузить панель замечаний. Обновите страницу."));
  document.head.append(toolbar);
}

// A pasted review link already has its own browser-history entry.
if (isPages && isReview && !params.has("example")) {
  const openSharedScreen = () => void guarded(async () => {
    const hash = location.hash;
    markFinished(hash === "#completed");
    render(await window.pagesLearner.openReviewScreen(hash === "#completed" ? "#welcome" : hash), true);
  });
  window.checkoutNavigation.openSharedScreen = openSharedScreen;
  window.addEventListener("hashchange", event => {
    if (event.newURL && !history.state?.checkoutScreen) openSharedScreen();
  });
}
