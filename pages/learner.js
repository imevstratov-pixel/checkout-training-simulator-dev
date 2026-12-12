/* Local-only learner session for the static GitHub Pages developer preview. */
(() => {
  "use strict";
  const cases = window.checkoutCases;
  const reviewMode = new URL(document.baseURI).searchParams.get("review") === "1";
  const sessionKind = reviewMode ? "review" : "learner";
  const storageKey = () => "checkout-demo:" + sessionKind + ":v1:" + new URL(".", document.baseURI).pathname +
    (reviewMode ? "" : window.Student?.suffix() || "");
  const roles = ["cashier", "admin"];
  let memory = null;
  let storageAvailable = true;

  function fail(status, message) {
    throw Object.assign(new Error(message), {status});
  }

  function load() {
    if (!storageAvailable) return memory;
    try {
      const value = localStorage.getItem(storageKey());
      memory = value ? JSON.parse(value) : null;
      if (memory && (!roles.includes(memory.role) || !cases[memory.role][memory.stage] || !memory.current || !Array.isArray(memory.summary))) {
        memory = null;
      }
    } catch {
      storageAvailable = false;
    }
    return memory;
  }

  function save(session) {
    memory = session;
    if (!storageAvailable) return;
    try {
      if (session) localStorage.setItem(storageKey(), JSON.stringify(session));
      else localStorage.removeItem(storageKey());
    } catch {
      // Browsers that disable storage can still complete the current session.
      storageAvailable = false;
    }
  }

  function retainFeedback(session) {
    // Completing a course clears the active session. Keep submitted answers
    // independently, without storing the attempt history alongside them.
    if (!storageAvailable) return;
    try {
      localStorage.setItem(storageKey() + ":answers:" + session.participantCode, JSON.stringify({
        role:session.role, modules:session.moduleRatings || {},
        nps:session.finalFeedback?.nps ?? null, text:session.survey || "",
        simulatedVoiceSeconds:session.finalFeedback?.voiceSeconds || 0
      }));
    } catch { /* The active page still works in memory when the browser is full. */ }
  }

  function titleOf(id) { return cases.products[id][0]; }
  function priceOf(id) { return cases.products[id][1]; }
  function total(counts) {
    return Object.entries(counts).reduce((sum, [id, quantity]) => sum + priceOf(id) * quantity, 0);
  }
  function matchesBasket(counts, basket) {
    return Object.entries(basket).every(([id, quantity]) => counts[id] === quantity)
      && Object.keys(counts).length === Object.keys(basket).length;
  }

  function basketFor(s) {
    const scenario = cases.cashier[s.stage].scenario;
    return !s.remaining && scenario.legacyBasket ? scenario.legacyBasket : scenario.basket;
  }

  function remainingFor(s) {
    if (s.remaining) return s.remaining;
    return Object.fromEntries(Object.entries(basketFor(s)).filter(([id]) => !s.counts[id]));
  }

  function productRows(counts) {
    return Object.entries(counts).filter(([,qty]) => qty > 0).map(([id,qty]) => ({
      id, label:titleOf(id), qty, price:priceOf(id)
    }));
  }

  function scanQuantity(s, id) {
    return s.remaining?.[id] === 1 ? s.anomalies[id] ?? 1 : 1;
  }

  function adminChoices(s) {
    return cases.admin[s.stage].choices[s.selected + "/" + s.qty];
  }

  function actionsFor(s) {
    if (s.outcome) return [];
    const result = [];
    function add(id, label, group) { result.push({id, label, group}); }
    const cashier = s.role === "cashier";
    if (cashier) {
      for (const {id,label} of productRows(remainingFor(s))) {
        if (s.counts[id] + scanQuantity(s, id) <= 99) add("scan:" + id, "Сканировать · " + label, "Сканер");
      }
    }
    const inspect = cashier
      ? [["inspect", "Пересчитать товары"], ["ask", "Уточнить количество у покупателя"]]
      : [["bag", "Проверить пакет"], ["counter", "Осмотреть прилавок"]];
    for (const [id,label] of inspect) {
      if (!s.seen.includes(id)) add(id, label, "Сверка покупки");
    }
    if (cashier) {
      for (const [id, quantity] of Object.entries(s.counts)) {
        const canAdjust = quantity || (!s.remaining && (s.seen.length || s.selected === id));
        if (canAdjust) add("row:" + id, titleOf(id) + (quantity ? "" : " · сканировать"), "Выбрать товар");
        if (quantity) add("dec:" + id, "Убрать 1 шт. · " + titleOf(id), "Количество");
        if (quantity < 99 && canAdjust) add("inc:" + id, "Добавить 1 шт. · " + titleOf(id), "Количество");
      }
      if (s.selected) {
        const quantity = s.counts[s.selected];
        const group = titleOf(s.selected) + " · " + quantity + " шт. в чеке";
        if (quantity > 0) add("minus", "Убрать 1 шт.", group);
        if (quantity < 99 && (quantity || !s.remaining)) add("plus", "Добавить 1 шт.", group);
      }
      if (!s.called) add("escalate", "Позвать администратора", "На кассе");
      if (Object.values(s.counts).some(Boolean)) add("pay", "Принять оплату", "На кассе");
    } else if (!s.selected) {
      for (const id of Object.keys(s.counts)) add("row:" + id, titleOf(id), "Выбрать строку чека");
    } else {
      if (!s.qty) {
        for (let n = 1; n <= s.counts[s.selected]; n++) add("qty:" + n, n + " шт.", "Указать количество");
      } else {
        const step = s.procedure ? "say" : "procedure";
        const question = s.procedure ? "Что скажете покупателю?" : "Что сделаете на кассе?";
        for (const [id,label] of Object.entries(adminChoices(s)[step])) add(step + ":" + id, label, question);
      }
      add("reselect", "Выбрать другой товар", "Строка чека");
    }
    if (s.stage === 0) add("hint", "Посмотреть подсказку", "Тренировка");
    return result;
  }

  function caseView(s) {
    const record = cases[s.role][s.stage];
    return {
      title: record.scenario.title, quote: record.scenario.quote,
      receiptTitle: s.role === "cashier" ? "Открытый чек" : "Оплаченный чек",
      receipt:productRows(s.counts), total:total(s.counts),
      belt:s.role === "cashier" ? productRows(remainingFor(s)) : [],
      basket:s.role === "cashier" ? productRows(basketFor(s)) : [],
      scanResult:s.scanResult || null, selectedQty:s.qty, procedure:s.procedure,
      evidence:s.seen.map(id => !s.remaining && record.legacyEvidence ? record.legacyEvidence[id] : record.evidence[id].fact),
      actions: actionsFor(s), selectedRow: s.selected, note: s.note,
      hintUsed: s.hintUsed, outcome: s.outcome, canUndo: !s.outcome && !!s._undo?.length
    };
  }

  function payment(s) {
    const basket = basketFor(s);
    const charged = total(s.counts);
    const expected = total(basket);
    const excess = charged - expected;
    let title, text;
    if (excess > 0) {
      title = "Покупатель переплатил";
      text = `Покупатель заплатил ${charged} ₽. Покупка стоила ${expected} ₽. Переплата — ${excess} ₽.`;
    } else if (excess < 0) {
      title = "Часть покупки не попала в чек";
      text = `Чек на ${charged} ₽. Покупка стоила ${expected} ₽. Осталось оплатить ${-excess} ₽.`;
    } else if (!matchesBasket(s.counts, basket)) {
      title = "Сумма совпала, товары в чеке отличаются";
      text = `Итого ${expected} ₽. Проверьте каждую строку чека.`;
    } else if (Object.values(remainingFor(s)).some(Boolean)) {
      return {success:false, title:"На ленте остался товар",
        text:"Сумма совпала, но часть товаров ещё на ленте. Проведите каждый через сканер и сверьте чек."};
    } else if (!s.remaining && !s.seen.length) {
      return {success:false, title:"Сумма совпала без проверки",
        text:`Покупатель заплатил ${charged} ₽. Перед оплатой пересчитайте товары или уточните количество у покупателя.`};
    } else {
      const detail = s.remaining ? cases.cashier[s.stage].scenario.success : "Вы сверили товары до оплаты.";
      return {success:true, title:"Чек совпал с покупкой", text:`${detail} К оплате — ${charged} ₽.`};
    }
    const items = new Set([...Object.keys(s.counts), ...Object.keys(basket)]);
    const differences = [];
    for (const id of items) {
      const inReceipt = s.counts[id] || 0;
      const onCounter = basket[id] || 0;
      if (inReceipt !== onCounter) {
        differences.push(`«${titleOf(id)}» — по чеку ${inReceipt} шт., в покупке ${onCounter} шт.`);
      }
    }
    return {success:false, title, text:[text, ...differences].join(" ")};
  }

  function act(s, id) {
    if (id === "undo") {
      if (s.outcome || !s._undo?.length) fail(400, "В этой покупке пока нечего отменять.");
      const usedHint = s.hintUsed;
      delete s.scanResult;
      Object.assign(s, s._undo.pop());
      s.hintUsed ||= usedHint;
      return;
    }
    const record = cases[s.role][s.stage];
    if (!actionsFor(s).some(action => action.id === id)) fail(400, "Выберите одно из действий на экране.");
    const [verb, value] = id.split(":");
    if (verb === "pay" || verb === "say") {
      delete s._undo;
    } else {
      const {_undo, ...snapshot} = s;
      (s._undo ||= []).push(structuredClone(snapshot));
    }
    if (Object.hasOwn(s, "scanResult")) s.scanResult = null;
    const checked = s.seen.includes("bag") && s.seen.includes("counter");
    if (Object.hasOwn(record.evidence, verb)) {
      s.seen.push(verb);
      s.note = record.evidence[verb].note;
      return;
    }
    switch (verb) {
      case "hint":
        s.hintUsed = true;
        if (s.role === "admin") s.note = checked ? record.hintChecked : record.hintStart;
        else if (Object.values(remainingFor(s)).some(Boolean)) s.note = record.hintStart;
        else if (!s.remaining && !s.seen.length) s.note = record.hintLegacy;
        else s.note = matchesBasket(s.counts, basketFor(s)) ? record.hintCorrect : record.hintChecked;
        break;
      case "scan": {
        const added = scanQuantity(s, value);
        if (added !== 1) delete s.anomalies[value];
        if (added) {
          if (s.remaining) s.remaining[value]--;
          s.counts[value] += added;
        }
        const qty = s.counts[value];
        const label = titleOf(value);
        s.scanResult = {id:value, label, status:added ? "read" : "miss", added, qty};
        s.note = added ? label + " — " + qty + " шт. в чеке." :
          "Сканер не считал штрихкод. " + label + " осталось на ленте.";
        break;
      }
      case "row":
        s.selected = value;
        s.note = `Вы выбрали строку «${titleOf(value)}». В чеке ${s.counts[value]} шт.`;
        break;
      case "plus":
      case "minus":
      case "inc":
      case "dec":
        if (verb === "inc" || verb === "dec") s.selected = value;
        s.counts[s.selected] += verb === "plus" || verb === "inc" ? 1 : -1;
        if (s.remaining && !s.counts[s.selected]) {
          s.remaining[s.selected] = basketFor(s)[s.selected];
          s.note = "Строка «" + titleOf(s.selected) + "» удалена. Товар снова на ленте.";
          s.selected = null;
          break;
        }
        s.note = (s.called ? "Администратор подтвердил изменение. " : "") + `${titleOf(s.selected)} — ${s.counts[s.selected]} шт. в чеке.`;
        break;
      case "escalate":
        s.called = true;
        s.note = "Администратор у кассы.";
        break;
      case "pay":
        s.outcome = payment(s);
        break;
      case "reselect":
        Object.assign(s, {selected:null, qty:null, procedure:null, note:""});
        break;
      case "qty":
        s.qty = Number(value);
        s.note = `Вы выбрали ${value} шт. по строке «${titleOf(s.selected)}».`;
        break;
      case "procedure":
        s.procedure = value;
        s.note = adminChoices(s).procedure[value];
        break;
      case "say": {
        const key = [s.selected, s.qty, s.procedure, Number(checked), value].join("/");
        s.outcome = record.outcomes[record.decisions[key]];
        break;
      }
    }
  }

  function opened(session, stage) {
    if (session.current?.outcome) {
      (session.completed ||= []).push({stage:session.stage, attemptNo:session.attemptNo, current:session.current});
    }
    const record = cases[session.role][stage];
    session.attemptNo = session.stage === stage ? session.attemptNo + 1 : 1;
    session.stage = stage;
    session.current = JSON.parse(JSON.stringify(record.initial));
    session.screen = "case";
    if (stage === 0) return;
    let summary = session.summary.find(row => row.stage === stage);
    if (!summary) {
      summary = {stage,title:record.scenario.title,firstSuccess:null,lastSuccess:null,attempts:0};
      session.summary.push(summary);
    }
    summary.attempts++;
    summary.lastSuccess = null;
  }

  function stateView(session) {
    if (!session) return {screen:"welcome",role:null,stage:null,attemptNo:null,participantCode:null,case:null,summary:[],moduleRatings:{},surveySent:false,revision:0};
    const {screen, role, stage, attemptNo, participantCode, summary, revision} = session;
    return {screen, role, stage, attemptNo, participantCode, summary, revision, moduleRatings:{...session.moduleRatings}, surveySent:session.survey !== null,
      case:screen === "finish" ? null : caseView(session.current)};
  }

  function newSession(role) {
    const bytes = crypto.getRandomValues(new Uint8Array(4));
    const code = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
    return {role, stage:null, participantCode:"У-" + code, summary:[], survey:null, revision:0};
  }

  function takeAction(session, id) {
    act(session.current, id);
    const outcome = session.current.outcome;
    if (!outcome) return;
    session.screen = "review";
    if (session.stage > 0) {
      const row = session.summary.find(item => item.stage === session.stage);
      if (session.attemptNo === 1) row.firstSuccess = outcome.success;
      row.lastSuccess = outcome.success;
    }
  }

  function completeExample(session) {
    const scenario = cases[session.role][session.stage].scenario;
    if (session.role === "admin") {
      for (const id of ["bag", "counter", "row:" + scenario.item, "qty:1",
        "procedure:" + scenario.procedure, "say:" + scenario.procedure]) {
        takeAction(session, id);
      }
      return;
    }
    for (const [item, expected] of Object.entries(scenario.basket)) {
      while (session.current.remaining[item]) takeAction(session, "scan:" + item);
      while (session.current.counts[item] > expected) takeAction(session, "dec:" + item);
    }
    takeAction(session, "pay");
  }

  function openReviewScreen(hash) {
    const current = load();
    if (!reviewMode) return stateView(current);
    if (hash === "#welcome") {
      if (current) save(null);
      return stateView(null);
    }
    const route = /^#(cashier|admin)\/([012])\/(case|review|finish)$/.exec(hash);
    if (!route) return stateView(current);
    const [, role, stageText, screen] = route;
    const stage = Number(stageText);
    if (screen === "finish" && stage !== 2) return stateView(current);
    if (current?.role === role && current.stage === stage && current.screen === screen) {
      return stateView(current);
    }
    // A shared screen link contains no private participant progress. Prepare a
    // representative walkthrough, and write only the final state to this review session.
    const example = newSession(role);
    for (let n = 0; n <= stage; n++) {
      opened(example, n);
      if (n < stage || screen !== "case") completeExample(example);
    }
    if (screen === "finish") example.screen = "finish";
    example.revision = (current?.revision ?? 0) + 1;
    save(example);
    return stateView(example);
  }

  function historyView(session) {
    const views = [stateView(null)];
    if (!session) return {views};
    const live = stateView(session);
    for (const entry of [...(session.completed || []), session]) {
      const base = {...live, stage:entry.stage, attemptNo:entry.attemptNo};
      views.push({...base, screen:"case", case:caseView({...entry.current, outcome:null})});
      if (entry.current.outcome) {
        views.push({...base, screen:"review", case:caseView(entry.current)});
      }
    }
    if (live.screen === "finish") views.push(live);
    return {views};
  }

  function request(path, data = {}) {
    let session = load();
    if (path === "state") return stateView(session);
    if (path === "history") return historyView(session);
    if (path === "reset") { save(null); return stateView(null); }
    if (path === "start") {
      if (!roles.includes(data.role)) fail(400, "Выберите роль — кассир или администратор.");
      if (session) {
        if (session.role !== data.role) fail(409, "Вы уже проходите обучение в другой роли. Вернитесь к текущему шагу.");
        return stateView(session);
      }
      session = newSession(data.role);
      opened(session, 0);
    } else {
      if (!session) fail(409, "Сначала выберите роль.");
      if (data.revision !== undefined && data.revision !== session.revision) fail(409, "Данные изменились. Обновите страницу и повторите действие.");
      if (path === "next" || path === "retry") {
        if (session.screen !== "review") fail(409, "Повторить покупку или перейти дальше можно на экране разбора.");
        const stage = session.stage + Number(path === "next");
        if (stage === 3) session.screen = "finish";
        else opened(session, stage);
      } else if (path === "action") {
        if (session.screen !== "case") fail(409, "Вы уже закончили эту покупку.");
        takeAction(session, data.id);
      } else if (path === "module-rating") {
        if (session.screen !== "review") fail(409, "Оценить покупку можно на экране разбора.");
        if (!Number.isInteger(data.score) || data.score < 1 || data.score > 5) fail(400, "Выберите оценку от 1 до 5.");
        session.moduleRatings = {...session.moduleRatings, [session.stage]:data.score};
        retainFeedback(session);
      } else if (path === "survey") {
        if (session.screen !== "finish") fail(409, "Ответить на опрос можно после двух самостоятельных покупок.");
        const text = data.text === undefined ? "" : data.text;
        const nps = data.nps ?? null;
        const seconds = data.voiceSeconds === undefined ? 0 : data.voiceSeconds;
        if (typeof text !== "string" || text.trim().length > 2000) fail(400, "Сократите ответ до 2 000 символов.");
        if (nps !== null && (!Number.isInteger(nps) || nps < 0 || nps > 10)) fail(400, "Выберите оценку от 0 до 10.");
        if (!Number.isInteger(seconds) || seconds < 0 || seconds > 60) fail(400, "Длительность демозаписи — до 60 секунд.");
        if (!text.trim() && nps === null && !seconds) fail(400, "Поставьте оценку, напишите отзыв или добавьте демозапись.");
        if (session.survey !== null) return stateView(session);
        session.survey = text.trim();
        session.finalFeedback = {nps, voiceSeconds:seconds};
        retainFeedback(session);
      } else fail(404, "Страница не найдена.");
    }
    session.revision++;
    save(session);
    return stateView(session);
  }

  window.pagesLearner = {request, openReviewScreen};
})();
