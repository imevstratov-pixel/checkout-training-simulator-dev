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

async function request(path, data) {
  if (isPages) return window.pagesLearner.request(path, data);
  const options = {cache: "no-store"};
  if (data !== undefined) {
    options.method = "POST";
    options.headers = {"Content-Type": "application/json"};
    options.body = JSON.stringify(data);
  }
  const response = await fetch("/api/" + path, options);
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error || "Действие не выполнено. Попробуйте ещё раз.");
    error.status = response.status;
    throw error;
  }
  return payload;
}

function heading(text) {
  return '<h1 tabindex="-1">' + escapeHTML(text) + '</h1>';
}

function progress(index) {
  return '<ol class="path" aria-label="Этапы прохождения">' + steps.map((step, i) =>
    '<li' + (i === index ? ' aria-current="step"' : '') + '>' + step + '</li>').join("") + '</ol>';
}

function welcome() {
  const card = (role, description, label) => '<section class="frame role"><h2>' + roles[role] + '</h2><p>' + description +
    '</p><button class="strong" data-role="' + role + '">' + label + '</button></section>';
  return heading("Выберите роль") +
    '<p class="intro">Сначала пройдите одну тренировку с подсказкой, затем две покупки самостоятельно.</p><div class="roles">' +
    card("cashier", "Сверьте товары с чеком и примите верную сумму до оплаты.", "Начать как кассир") +
    card("admin", "Разберитесь с обращением покупателя после оплаты и объясните следующий шаг.", "Начать как администратор") +
    '</div><p class="data-note">' + (isPages
      ? 'Это версия для просмотра. Прогресс и ответ на опрос сохраняются в этом браузере.'
      : 'Под кодом участника сохраняются ваша роль, действия, время, подсказки и результат попытки. Отчёт доступен автору проекта и заказчику. Вы увидите разбор своих решений.') + '</p>';
}

function actionButton(action, extra = "") {
  return '<button data-action="' + escapeHTML(action.id) + '" class="' + extra + '">' +
    escapeHTML(action.label) + '</button>';
}

function receipt(c, available, used) {
  const rows = c.receipt.map(item => {
    const id = "row:" + item.id;
    const action = available.get(id);
    let name = escapeHTML(item.label);
    if (action) {
      used.add(id);
      name = '<button class="row-btn" data-action="' + escapeHTML(id) + '" aria-label="' + escapeHTML(action.label) +
        '" aria-pressed="' + (c.selectedRow === item.id) + '">' + name + '</button>';
    }
    return '<tr class="' + (c.selectedRow === item.id ? "chosen" : "") + '"><td>' + name + '</td><td>' +
      escapeHTML(item.qty) + '</td><td>' + money(item.price * item.qty) + '</td></tr>';
  }).join("");
  const prompt = used.size ? '<p class="meta">Нажмите на товар, чтобы открыть строку чека.</p>' : '';
  return '<section class="frame"><h2>' + escapeHTML(c.receiptTitle) +
    '</h2>' + prompt + '<table class="receipt"><thead><tr><th scope="col">Товар</th><th scope="col">Кол-во</th><th scope="col">Сумма</th></tr></thead><tbody>' +
    rows + '</tbody></table><div class="total"><span>Итого</span><span>' + money(c.total) + '</span></div></section>';
}

function evidence(c) {
  if (!c.evidence.length) return "";
  return '<section class="frame"><h2>Что удалось выяснить</h2><dl class="facts">' + c.evidence.map(fact =>
    '<div><dt>' + escapeHTML(fact.label) + '</dt><dd>' + escapeHTML(fact.text) + '</dd></div>').join("") + '</dl></section>';
}

function interaction(s) {
  const c = s.case;
  const actions = new Map(c.actions.map(action => [action.id, action]));
  const used = new Set();
  const ticket = receipt(c, actions, used);
  const groups = new Map();
  for (const action of c.actions) {
    if (used.has(action.id)) continue;
    if (!groups.has(action.group)) groups.set(action.group, []);
    groups.get(action.group).push(action);
  }
  const controls = Array.from(groups, ([name, items]) =>
    '<section class="group"><h3>' + escapeHTML(name) + '</h3><div class="actions">' +
    items.map(action => actionButton(action)).join("") + '</div></section>').join("");
  return progress(s.stage) + heading(c.title) +
    '<blockquote class="quote"><span>Покупатель</span>' + escapeHTML(c.quote) + '</blockquote>' +
    '<div class="desk"><div class="stack">' + ticket + evidence(c) + '</div><div class="frame groups">' +
    (c.note ? '<p class="note">' + escapeHTML(c.note) + '</p>' : '') + controls + '</div></div>';
}

function review(s) {
  const c = s.case;
  const out = c.outcome;
  const next = s.stage === 0 ? "Перейти к контролю" : s.stage === 1 ? "Следующая покупка" : "Посмотреть итог";
  return progress(s.stage) + '<div class="reading">' + heading("Разбор покупки") +
    '<section class="frame"><h2>' + escapeHTML(out.title) + '</h2><p>' + escapeHTML(out.text) + '</p></section>' +
    receipt({...c,receiptTitle:"Оплаченный чек"}, new Map(), new Set()) + '<div class="actions review-nav"><button class="strong" data-go="next">' + next +
    '</button><button data-go="retry">Повторить случай</button></div>' +
    (s.stage > 0 ? '<p class="meta">Результат первой попытки сохранён. Повтор учитывается отдельно.</p>' : '') + '</div>';
}

function finish(s) {
  const passed = s.summary.length === 2 && s.summary.every(item => item.firstSuccess);
  const entries = s.summary.map(item => '<li><strong>' + escapeHTML(item.title) + '</strong><span>Первая попытка — ' +
    (item.firstSuccess ? 'зачёт' : 'ошибка') + (item.attempts > 1 ? '. Попыток: ' + item.attempts +
    '. Последняя — ' + (item.lastSuccess ? 'зачёт' : 'ошибка') : '') + '.</span></li>').join("");
  const survey = s.surveySent ? '<p role="status">Ответ сохранён.</p>' :
    '<form id="survey"><label for="reflection">На каком шаге было труднее всего решить, что делать?</label>' +
    '<textarea id="reflection" name="text" maxlength="1000" placeholder="Ответ по желанию"></textarea>' +
    '<button data-go="survey" type="submit">Отправить ответ</button></form>';
  return progress(3) + '<div class="reading">' + heading("Итог прохождения") +
    '<section class="frame"><h2>' + (passed ? 'Оба кейса сданы с первой попытки' : 'Контроль завершён') +
    '</h2><ul class="summary-list">' + entries + '</ul></section>' + survey +
    '<div><button data-go="reset">К выбору роли</button></div></div>';
}

function render(next) {
  const previous = state;
  const moved = !previous || next.screen !== previous.screen || next.stage !== previous.stage ||
    (next.screen === "case" && next.attemptNo !== previous.attemptNo);
  const focusKey = document.activeElement?.dataset.action;
  state = next;
  if (isReview) {
    const fragment = next.role ? '#' + next.role + '/' + next.stage + '/' + next.screen : '#welcome';
    if (location.hash !== fragment) {
      history.replaceState(null, "", location.pathname + location.search + fragment);
      window.dispatchEvent(new Event("hashchange"));
    }
  }
  context.textContent = roles[state.role] || "";
  const pages = {welcome, case: interaction, review, finish};
  app.innerHTML = pages[state.screen](state);
  app.setAttribute("aria-busy","false");
  document.title = (app.querySelector("h1")?.textContent || "Тренажёр") + " — Учебная касса";
  if (moved) {
    if (previous) app.querySelector("h1")?.focus({preventScroll:true});
    window.scrollTo(0,0);
  } else if (focusKey) {
    const sameButton = app.querySelector('[data-action="' + CSS.escape(focusKey) + '"]');
    sameButton?.focus({preventScroll:true});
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
  app.innerHTML = heading("Вход в отчёт") + '<form id="login" class="form"><div><label for="account">Аккаунт</label>' +
    '<select name="account" id="account"><option value="author">Автор проекта</option><option value="customer">Заказчик</option></select></div>' +
    '<div><label for="password">Пароль</label><input id="password" name="password" type="password" autocomplete="current-password" required></div>' +
    '<button class="strong" type="submit">Войти</button></form>';
  app.setAttribute("aria-busy","false");
}

function report(data, example = false) {
  context.textContent = example ? "Образец" : accounts[data.account] || "";
  const metrics = data.roles.map(row => '<div class="frame"><h2>' + roles[row.role] + '</h2><p class="stats"><strong>' +
    (row.started ? escapeHTML(row.percent) + ' %' : 'Нет данных') + '</strong> · Сдали ' + row.passed + ' из ' +
    row.started + '</p><p>Не завершили контроль: ' + row.unfinished + '</p></div>').join("");
  const status = attempt => attempt.success == null ? "Не завершена" : attempt.success ? "Зачёт" : "Ошибка";
  const namedStage = stage => steps[stage] || "—";
  const trials = (data.attempts || []).map(x => [x.code, roles[x.role], namedStage(x.stage) + " · " + x.title, x.attemptNo, x.hintUsed ? "Да" : "Нет", status(x)]);
  const events = (data.events || []).map(x => [
    new Date(x.time).toLocaleString("ru-RU"), x.code, roles[x.role], namedStage(x.stage), x.choice || x.step,
    x.outcome == null ? "—" : x.outcome ? "Зачёт" : "Ошибка"
  ]);
  const reportNav = example ? '<a href="./" class="button">К тренажёру</a>' : '<button data-go="logout">Выйти</button>';
  app.innerHTML = '<div class="report"><div class="header-line">' + heading(example ? "Пример отчёта" : "Отчёт по прохождению") +
    reportNav + '</div>' + (example ? '<p class="note">Здесь вымышленные участники и заранее подготовленные результаты.</p>' : '') +
    '<p>Доля участников, сдавших оба контрольных кейса с первой попытки, среди всех начавших контроль.</p>' +
    '<div class="metrics">' + metrics + '</div><section class="frame"><h2>Ошибки по кейсам</h2>' +
    grid(["Роль","Кейс","Попытки","С ошибкой"], data.cases.filter(x => Number(x.stage) > 0).map(x =>
      [roles[x.role],x.title,x.attempts,x.errors]), "Контрольных попыток пока нет.") + '</section>' +
    '<section class="frame"><h2>Попытки</h2>' + grid(["Участник","Роль","Случай","Попытка","Подсказка","Результат"],trials,"Попыток пока нет.") +
    '</section><section class="frame"><h2>Ответы участников</h2>' + grid(["Участник","Ответ"],data.surveys.map(x =>
      [x.code,x.text]),"Ответов пока нет.") + '</section>' + ('events' in data ? '<details class="frame"><summary>Журнал действий</summary>' +
    grid(["Время","Участник","Роль","Этап","Действие","Исход"],events,"Событий пока нет.") + '</details>' : '') + '</div>';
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
  const {role,action,go} = button.dataset;
  if (!role && !action && !go) return;
  void guarded(async () => {
    if (go === "logout") { await request("logout",{}); location.assign("/staff"); return; }
    const rev = state?.revision;
    if (role) render(await request("start",{role}));
    else if (action) render(await request("action",{id:action,revision:rev}));
    else render(await request(go,{revision:rev}));
  });
});

app.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));
  void guarded(async () => {
    if (form.id === "login") {
      await request("login",data);
      location.assign("/report");
    } else if (form.id === "survey") {
      if (!data.text.trim()) { form.elements.text.focus(); return; }
      render(await request("survey",{text:data.text.trim(), revision:state.revision}));
    }
  });
});

void guarded(async () => {
  const path = location.pathname.replace(/\/$/,"");
  if (isPages && params.get("example") === "report") {
    const response = await fetch("./example-report.json");
    if (!response.ok) throw new Error("Не удалось открыть пример отчёта.");
    report(await response.json(), true);
  } else if (isPages && isReview) render(await window.pagesLearner.openReviewScreen(location.hash));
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
