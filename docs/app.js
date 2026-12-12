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
  const options = {cache:"no-store",headers:{}};
  if (Student.device() && !["login","logout","report"].includes(path)) options.headers["X-Study-Profile"] = Student.device();
  if (data !== undefined) {
    options.method = "POST";
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(data);
    if (path === "practice" || (path === "action" && data.id === "pay")) options.keepalive = true;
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

const completionKey = () => "checkout:finished:" + location.pathname + (isReview ? ":review" : Student.suffix());
let finishedHere = false;
function loadCompletion() {
  try { finishedHere = sessionStorage.getItem(completionKey()) === "yes"; } catch { /* Optional persistence. */ }
}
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
    if (done) sessionStorage.setItem(completionKey(), "yes");
    else sessionStorage.removeItem(completionKey());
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
    '<p>Вы разобрали три покупки. Опыт и награды остались в профиле.</p>' +
    '<div class="actions"><button data-fluid-button="secondary" data-ui="restart">Начать заново</button>' +
    dashboardLink() + '</div>' + Student.practiceMenu() + '</div>';
  const card = (role, description, label) => '<section class="role role-' + role + '">' + scene(role) +
    '<div class="role-body"><h2>' + roles[role] + '</h2><p>' + description + '</p><button class="strong" data-fluid-button="primary" data-role="' +
    role + '">' + label + '</button></div></section>';
  return '<div class="welcome-intro">' + heading("Выберите роль") +
    '<p class="intro">Одна тренировка с подсказкой и две самостоятельные покупки.</p></div><div class="roles">' +
    card("cashier", "Проведите товары через сканер, проверьте чек и примите оплату.", "Встать за кассу") +
    card("admin", "Сверьте покупку с оплаченным чеком и помогите покупателю.", "Помочь покупателю") +
    '</div>' + Student.practiceMenu() + '<p class="data-note">' + (isPages
      ? 'Этот браузер запомнит, где вы остановились, и сохранит ваши ответы.'
      : 'В закрытом отчёте автор и заказчик видят обезличенный номер попытки, действия, время, подсказки, отзывы и результаты. Для свободной практики показываем общие итоги.') + '</p>';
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
  const training = c.actions.some(action => action.id === "hint");
  const currentHint = hint && hint.code === s.participantCode && hint.revision === s.revision;
  const paying = register.isPaying(s);
  return '<div class="session-row">' + progress(s.stage) + '<div class="utilities">' +
    register.soundButton() +
    (training && !paying ? hintButton(Boolean(currentHint && hint.open)) : '') + '</div></div>' +
    (currentHint && hint.open && !paying ? '<p class="note hint-card">' + escapeHTML(c.note) + '</p>' : '') +
    register.workspace(s, currentHint);
}

function review(s) {
  const c = s.case;
  const out = c.outcome;
  const next = ["Начать первую покупку", "Начать вторую покупку", "Посмотреть результат"][s.stage];
  return '<div class="session-row">' + progress(s.stage) + '</div>' +
    '<div class="reading walkthrough">' + heading("Разбор покупки") + Student.reward(s) +
    '<section class="frame outcome ' + (out.success ? 'correct' : 'mismatch') + '"><h2>' + escapeHTML(out.title) +
    '</h2><p>' + escapeHTML(out.text) + '</p><details class="paid-details"><summary>Посмотреть оплаченный чек</summary>' +
    receipt({...c,receiptTitle:"Оплаченный чек"}) + '</details></section>' + Reflection.recall(s) +
    '<div class="review-controls"><div class="actions review-nav"><button class="strong" data-fluid-button="primary" data-go="next">' + next +
    '</button><button data-fluid-button="secondary" data-go="retry">Повторить покупку</button></div>' +
    (s.stage > 0 ? '<p class="meta">Результат первой попытки сохранится.</p>' : '') + '</div>' +
    Reflection.moduleSurvey(s) + '</div>';
}

function finish(s) {
  const passed = s.summary.length === 2 && s.summary.every(item => item.firstSuccess);
  const entries = s.summary.map(item => '<li><strong>' + escapeHTML(item.title) + '</strong><span>Первая попытка — ' +
    (item.firstSuccess ? 'зачёт' : 'ошибка') + (item.attempts > 1 ? '. Всего попыток — ' + item.attempts +
    '. Последняя — ' + (item.lastSuccess ? 'зачёт' : 'ошибка') : '') + '.</span></li>').join("");
  return '<div class="session-row">' + progress(3) + '</div><div class="reading">' + heading("Ваш результат") +
    Student.finish(s) + '<section class="frame"><h2>' + (passed ? 'Вы справились с обеими покупками с первого раза' : 'Как прошли две покупки') +
    '</h2><ul class="summary-list">' + entries + '</ul></section>' +
    '<div class="actions"><button class="strong" data-fluid-button="primary" data-go="reset">Закончить обучение</button>' + dashboardLink() + '</div>' +
    Student.mentor(s) + Reflection.finalSurvey(s) + '</div>';
}

function render(next, replaceEntry = false) {
  window.checkoutNavigation.show(next, draw, request, showError, replaceEntry);
}

function draw(next, archived = false) {
  const previous = state;
  const moved = !previous || next.screen !== previous.screen || next.stage !== previous.stage ||
    (next.screen === "case" && next.attemptNo !== previous.attemptNo);
  const before = document.activeElement?.dataset;
  const focusKey = before?.action || before?.unit;
  const assistOpen = !moved && app.querySelector("[data-assist]")?.open;
  register.sync(next);
  app.dataset.screen = next.screen;
  state = next;
  Student.onScreen(next, archived, previous);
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
  const assist = app.querySelector("[data-assist]");
  if (assist && assistOpen) assist.open = true;
  if (moved) {
    if (previous) app.querySelector("h1")?.focus({preventScroll:true});
    window.scrollTo(0,0);
  } else if (focusKey || before?.scanner !== undefined || before?.nav) {
    const same = focusKey && app.querySelector('[data-action="' + CSS.escape(focusKey) + '"]:not(:disabled)');
    const nav = before?.nav && app.querySelector('[data-nav="' + CSS.escape(before.nav) + '"]');
    const scan = focusKey?.startsWith("scan:") || before?.scanner !== undefined;
    const followup = scan ? ".unit:not(:disabled),.till-name h2" :
      (state.case?.selectedRow ? ".admin-decision .choice" : ".findings .actions button,.admin-decision .choice,.unit:not(:disabled),.stepper [data-action],[data-confirm-payment]");
    const target = same || nav || app.querySelector(followup);
    target?.focus({preventScroll:true});
    if (target && (target.getBoundingClientRect().bottom > innerHeight || target.getBoundingClientRect().top < 55)) {
      target.scrollIntoView({block:"center"});
    }
  }
  announce.textContent = state.screen === "case" ? (state.case.note || "") +
    (state.case.scanResult ? " Итого " + money(state.case.total) + "." : "") : "";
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
  const status = attempt => attempt.success == null ? "Не завершена" : attempt.success ? "Зачёт" : "Ошибка";
  const namedStage = stage => steps[stage] || "—";
  const trials = (data.attempts || []).map(x => [x.code, roles[x.role], namedStage(x.stage) + " · " + x.title, x.attemptNo, x.hintUsed ? "Да" : "Нет", status(x)]);
  const practiceRows = (data.practice || []).map(x => [extraShift.missions.find(m=>m.id===x.mission)?.title || x.mission,x.attempts,x.correct,x.hints]);
  const events = (data.events || []).map(x => [
    new Date(x.time).toLocaleString("ru-RU"), x.code, roles[x.role], namedStage(x.stage), x.choice || x.step,
    x.outcome == null ? "—" : x.outcome ? "Зачёт" : "Ошибка"
  ]);
  app.innerHTML = '<div class="report"><div class="header-line">' + heading("Как сотрудники прошли тренажёр") +
    '<button data-go="logout">Выйти</button></div>' +
    '<p>Сколько сотрудников справились с обеими покупками с первого раза? В расчёт входят все, кто начал первую покупку после тренировки.</p>' +
    window.checkoutDashboard.summary(data) + Reflection.report(data) + '<section class="frame"><h2>В каких покупках ошибаются</h2>' +
    grid(["Роль","Покупка","Всего попыток","С ошибкой"], data.cases.filter(x => Number(x.stage) > 0).map(x =>
      [roles[x.role],x.title,x.attempts,x.errors]), "Пока никто не начал первую самостоятельную покупку.") + '</section>' +
    '<section class="frame"><h2>Свободная практика</h2><p class="meta">По всем попыткам, включая повторы. На зачёт не влияет.</p>' +
    grid(["Задание","Попытки","Без ошибок","С подсказкой"],practiceRows,"Пока нет завершённых заданий.") + '</section>' +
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

register.bind();
app.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.type === "submit" && button.form) return;
  if (button.disabled || pending || register.handle(button)) return;
  if (button.dataset.ui === "restart") { markFinished(false); render(state); return; }
  const {role,go} = button.dataset;
  const action = button.dataset.action || button.dataset.unit;
  if (button.hasAttribute("data-confirm-payment") || action?.startsWith("scan:")) {
    void guarded(() => register.commit(button, action || "pay"));
    return;
  }
  if (!role && !action && !go) return;
  register.prepareAudio();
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
    else if (action) {
      const updated=await request("action",{id:action,revision:rev});
      if (updated.screen === "case" && /^(dec:|inc:|qty:|procedure:)/.test(action)) register.play("step");
      render(updated);
    }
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

async function openCourse() {
  loadCompletion();
  const path = location.pathname.replace(/\/$/,"");
  if (params.get("example") === "report") {
    const {response, payload} = await fetchJSON("./example-report.json");
    if (!response.ok) throw new Error("Не удалось загрузить пример отчёта. Обновите страницу.");
    report(payload, true);
  } else if (isPages && isReview) {
    if (location.hash === "#welcome" || location.hash === "#completed") markFinished(location.hash === "#completed");
    // The card can be saved before its animation replaces #.../case with #.../review.
    // Reload that same live attempt without creating a fresh example from the stale URL.
    const saved = await request("state");
    const sameAttempt = saved.participantCode && history.state?.checkoutParticipant === saved.participantCode &&
      history.state.checkoutScreen === [saved.role,saved.stage,saved.attemptNo,"case"].join("/");
    const justPaid = sameAttempt && saved.screen === "review" && location.hash === "#" + saved.role + "/" + saved.stage + "/case";
    render(history.state?.checkoutArchive || justPaid ? saved :
      await window.pagesLearner.openReviewScreen(location.hash === "#completed" ? "#welcome" : location.hash));
  }
  else if (path === "/staff") login();
  else if (path === "/report") report(await request("report"));
  else render(await request("state"));
}

if (params.get("example")==="report" || ["/staff","/report"].includes(location.pathname.replace(/\/$/,""))) {
  void guarded(openCourse);
} else Student.start(() => guarded(openCourse));

if (isReview && (isPages || location.pathname === "/")) {
  const toolbar = document.createElement("script");
  toolbar.src = new URL("./agentation.js", location.href).href;
  toolbar.onerror = () => showError(new Error("Не удалось загрузить панель замечаний. Обновите страницу."));
  document.head.append(toolbar);
}

// A pasted review link already has its own browser-history entry.
if (isPages && isReview && params.get("example")!=="report") {
  const openSharedScreen = () => void guarded(async () => {
    const hash = location.hash;
    markFinished(hash === "#completed");
    render(await window.pagesLearner.openReviewScreen(hash === "#completed" ? "#welcome" : hash), true);
  });
  window.checkoutNavigation.openSharedScreen = openSharedScreen;
  window.addEventListener("hashchange", event => {
    if (event.newURL && !history.state?.checkoutScreen && !Student.hasRoute()) openSharedScreen();
  });
}
