/* The public report reads only the fictional roster shipped with the preview.
   The authenticated report can reuse the same summary with its own attempts. */
(() => {
  "use strict";
  const labels = ["С первого раза", "После повтора", "С ошибкой", "В процессе"];
  const description = ["Без ошибок с первого раза", "Ошибку исправили при повторе", "Осталась ошибка", "Ещё не завершена"];
  const dot = n => '<i aria-hidden="true" class="ci-dot" data-result="' + n + '"></i>';
  const total = (rows, key) => rows.filter(row => row.status === key).length;
  const percent = (n, d) => d ? Math.round(n / d * 100) : 0;
  const fraction = (n, d) => n + " из " + d;
  const title = (data, stage) => escapeHTML(data.attempts.find(a => a.stage === stage)?.title || "Покупка " + stage);

  function peopleFor(data, role) {
    const attempts = new Map();
    for (const attempt of data.attempts) {
      if (attempt.role !== role) continue;
      if (!attempts.has(attempt.code)) attempts.set(attempt.code, []);
      attempts.get(attempt.code).push(attempt);
    }
    const people = [];
    for (const [code, trials] of attempts) {
      if (!trials.some(a => a.stage === 1)) continue;
      // Preserve the first successful result even if the learner practises again.
      const values = [1, 2].map(stage => {
        const purchases = trials.filter(a => a.stage === stage);
        if (purchases.some(a => a.attemptNo === 1 && a.success)) return 0;
        if (purchases.some(a => a.success)) return 1;
        if (purchases.some(a => a.success === false)) return 2;
        return 3;
      });
      people.push({code, store:data.stores?.[code], values, status:Math.max(...values),
        repeat:trials.some(a => a.stage > 0 && a.attemptNo > 1),
        hint:trials.some(a => !a.stage && a.hintUsed)});
    }
    return people.sort((a,b) => a.code.localeCompare(b.code, "ru"));
  }

  function metrics(rows) {
    const kpi = (label, value, note) => '<section class="kpi"><h3>' + label + '</h3><strong>' +
      value + '</strong><span>' + note + '</span></section>';
    return '<div class="kpis">' +
      kpi("С первого раза", percent(total(rows,0),rows.length) + ' %', fraction(total(rows,0),rows.length) + ' без ошибок') +
      kpi("Завершили", (rows.length-total(rows,3)) + ' / ' + rows.length, "Обе покупки") +
      kpi("Повторили", rows.filter(person => person.repeat).length, "Хотя бы одну покупку") + '</div>';
  }

  function ring(rows, heading) {
    if (!rows.length) return '<section class="ci-panel"><h2>' + heading + '</h2><p>Пока никто не начал самостоятельные покупки.</p></section>';
    const counts = labels.map((_,n) => total(rows,n));
    // One segment per participant for small teams. Larger cohorts use four proportional arcs.
    const single = rows.length <= 32;
    const length = 2 * Math.PI * 96;
    let offset = 0;
    const arcs = counts.map((n,index) => {
      if (!n) return "";
      const size = length * (single ? 1 : n) / rows.length;
      const gap = Math.min(5, size / 5);
      return Array.from({length:single ? n : 1}, () => {
        const start = offset + gap/2;
        offset += size;
        return '<circle class="ci-wedge" cx="120" cy="120" r="96" fill="none" stroke="var(--c)" stroke-width="26" ' +
          'stroke-dasharray="' + (size-gap) + ' ' + (length-size+gap) + '" stroke-dashoffset="-' + start +
          '" data-result="' + index + '" data-active="' + (index === 0) + '"><title>' +
          labels[index] + ' · ' + fraction(n, rows.length) + '</title></circle>';
      }).join("");
    }).join("");
    const options = labels.map((label,i) =>
      '<button class="ci-status" type="button" aria-pressed="' + (i === 0) + '" data-result="' + i + '">' +
      dot(i) + '<span>' + label + '</span><b>' + counts[i] + '</b></button>').join("");
    return '<section class="ci-panel ci-section"><div class="ci-shophead"><h3>' + heading +
      '</h3><small>Начали самостоятельные покупки · ' + rows.length + '</small></div>' +
      '<div class="ci-ringarea"><div class="ci-ring" data-size="' + rows.length + '">' +
      '<svg viewBox="0 0 240 240" aria-hidden="true"><g transform="rotate(-90 120 120)">' + arcs + '</g></svg>' +
      '<div class="ci-ringlabel" role="status"><span class="sr">' + labels[0] + '</span><b>' +
      percent(counts[0],rows.length) + '%</b><small>' + fraction(counts[0],rows.length) + '</small></div></div>' +
      '<div class="ci-statuses" role="group" aria-label="Выбрать результат">' + options + '</div></div></section>';
  }

  function branch(rows, stores) {
    return '<div class="ci-view ci-branch"><div class="ci-panels" data-summary>' +
      ring(rows, "Итоги двух покупок") +
      '<section class="ci-panel ci-section" data-chart="stores" aria-live="polite"><div class="ci-shophead">' +
      '<h3>' + labels[0] + '</h3><small>Кассиры по магазинам</small></div><ul class="ci-store">' +
      stores.map(({name,team}) => {
        const counts = labels.map((_,n) => total(team,n));
        return '<li data-counts="' + counts.join(",") + '" data-result="0"><div class="ci-line"><b>' + escapeHTML(name) +
          '</b><small>' + fraction(counts[0],team.length) + '</small></div><div class="ci-counter" aria-hidden="true">' +
          team.map((_,i) => '<i class="' + (i < counts[0] ? 'ci-lit' : '') + '"></i>').join('') + '</div></li>';
      }).join("") + '</ul></section></div></div>';
  }

  function selectStatus(control) {
    const block = control.closest("[data-summary]");
    const status = Number(control.dataset.result);
    const button = block.querySelector('.ci-status[data-result="' + status + '"]');
    const count = Number(button.querySelector("b").textContent);
    const size = Number(block.querySelector(".ci-ring").dataset.size);
    block.querySelectorAll(".ci-status").forEach(el => el.setAttribute("aria-pressed", el === button));
    block.querySelectorAll(".ci-wedge").forEach(el => el.dataset.active = Number(el.dataset.result) === status);
    block.querySelector(".ci-ringlabel span").textContent = labels[status];
    block.querySelector(".ci-ringlabel b").textContent = percent(count,size) + "%";
    block.querySelector(".ci-ringlabel small").textContent = fraction(count,size);
    const stores = block.querySelector('[data-chart="stores"]');
    if (!stores) return;
    stores.querySelector("h3").textContent = labels[status];
    stores.querySelectorAll("li").forEach(el => {
      const n = Number(el.dataset.counts.split(",")[status]);
      const marks = el.querySelectorAll("i");
      el.dataset.result = status;
      el.querySelector("small").textContent = fraction(n,marks.length);
      marks.forEach((mark,i) => mark.classList.toggle("ci-lit",i<n));
    });
  }

  function comparison(data, rows, stores) {
    const cases = [0,1].map(index => {
      const pending = rows.filter(r => r.values[index] === 3).length;
      const count = rows.filter(r => r.values[index] === 0).length;
      const cols = stores.map(({name,team}) => {
        const counts = team.map(r => r.values[index]).sort((a,b) => b-a);
        return '<div class="ci-col"><b>' + fraction(counts.filter(n => n===0).length,counts.length) + '</b>' +
          '<div class="ci-battery" aria-hidden="true" style="--units:' + counts.length + '">' +
          counts.map(n => '<i data-result="' + n + '" class="' + (n===0 ? "ci-ok" : n===3 ? "ci-wait" : "") + '"></i>').join("") +
          '</div><small>' + escapeHTML(name) + '</small></div>';
      }).join("");
      return '<section class="ci-panel ci-receipt"><div><h3>' + title(data,index+1) +
        '</h3><div class="ci-value"><b>' + count + '</b><small>из ' + rows.length + ' кассиров</small></div></div>' +
        '<div class="ci-columns">' + cols + '</div><div class="ci-receiptfooter ci-dim"><span>С ошибкой · ' +
        (rows.length-count-pending) + '</span><span>В процессе · ' + pending + '</span></div></section>';
    }).join("");
    return '<section class="ci-view ci-comparison"><header class="ci-head"><h2>Покупки без ошибок</h2>' +
      '<div class="ci-toggle" role="group" aria-label="Какую попытку учитывать">' +
      '<button type="button" data-pass="0" aria-pressed="true">С первого раза</button>' +
      '<button type="button" data-pass="1" aria-pressed="false">С повторами</button></div></header>' +
      '<div class="ci-twins" aria-live="polite">' + cases + '</div></section>';
  }

  function toggleAttempts(button) {
    const root = button.closest(".ci-comparison");
    root.querySelectorAll("[data-pass]").forEach(b => b.setAttribute("aria-pressed", b === button));
    root.querySelectorAll(".ci-receipt").forEach(panel => {
      let passed = 0, errors = 0;
      panel.querySelectorAll(".ci-col").forEach(col => {
        let n = 0;
        const marks = col.querySelectorAll("i");
        marks.forEach(mark => {
          const success = Number(mark.dataset.result) <= Number(button.dataset.pass);
          mark.classList.toggle("ci-ok",success);
          if (success) n++;
          else if (mark.dataset.result !== "3") errors++;
        });
        col.querySelector("b").textContent = fraction(n,marks.length);
        passed += n;
      });
      panel.querySelector(".ci-value b").textContent = passed;
      panel.querySelector(".ci-receiptfooter span").textContent = "С ошибкой · " + errors;
    });
  }

  function cashierInfo(data, person) {
    return '<div class="ci-line"><div><small>Магазин «' + escapeHTML(person.store) + '»</small><h3>Кассир ' +
      escapeHTML(person.code) + '</h3></div><div class="ci-scan" aria-hidden="true"></div></div><div class="ci-stages">' +
      person.values.map((n,i) => '<section><b>' + title(data,i+1) + '</b><p class="ci-result">' + dot(n) +
        description[n] + '</p></section>').join("") + '</div><p class="ci-dim">' +
      (person.hint ? "На тренировке была подсказка" : "Тренировка без подсказки") + '</p>';
  }

  function storeDashboard(data, team) {
    const chosen = team.find(p => p.status === 1) || team[0];
    const tiles = team.map((p,i) => {
      const desc = p.values.map((s,k) => title(data,k+1) + ' — ' + labels[s]).join(". ");
      return '<button class="ci-person" type="button" data-staff="' + i + '" aria-pressed="' + (p === chosen) +
        '" aria-label="Кассир ' + escapeHTML(p.code) + '. ' + desc + '"><span>' + escapeHTML(p.code) +
        '</span><span class="ci-pair">' + p.values.map(dot).join("") + '</span></button>';
    }).join("");
    const cases = [1,2].map(stage => {
      const first = data.attempts.filter(a => a.attemptNo === 1 && a.stage === stage && a.success != null && team.some(p => p.code === a.code));
      const n = first.filter(a => a.success).length;
      return '<li data-result="0"><div class="ci-line"><span>' + title(data,stage) + '</span><small>' + fraction(n,first.length) +
        '</small></div><div class="ci-counter" aria-hidden="true">' +
        team.map((_,i) => '<i class="' + (i < n ? 'ci-lit' : i >= first.length ? 'ci-open' : '') + '"></i>').join("") + '</div></li>';
    }).join("");
    const results = team.map(p => [p.code,...p.values.map(n => labels[n]),p.hint ? "Да" : "Нет"]);
    return '<div class="ci-map ci-view"><div class="ci-panels"><section class="ci-panel ci-tiles">' +
      '<div><h3>Карта кассиров</h3><small>Выберите код и посмотрите обе покупки.</small></div>' +
      '<div class="ci-team" role="group" aria-label="Кассиры магазина">' + tiles + '</div>' +
      '<div class="ci-key">' + ["Сразу","Повтор","Ошибка","В процессе"].map((label,i) => '<span>' +
        dot(i) + label + '</span>').join("") + '</div><section data-chart="cases"><h3>С первого раза</h3>' +
      '<p class="ci-dim">Среди тех, кто завершил покупку</p><ul class="ci-store">' + cases + '</ul></section></section>' +
      '<section class="ci-panel ci-info" aria-live="polite">' + cashierInfo(data,chosen) + '</section></div></div>' +
      metrics(team) + '<details class="frame ci-roster"><summary>Результаты всех кассиров</summary>' +
      grid(["Код кассира",...[1,2].map(stage=>data.attempts.find(a=>a.stage===stage)?.title || "Покупка " + stage),"Подсказка на тренировке"],results,"Пока никто не начал.") +
      '</details>';
  }

  function satisfaction(metrics) {
    if (!metrics) return "";
    const {nps,csi} = metrics;
    const score = nps.count ? (nps.score > 0 ? "+" : "") + nps.score.toLocaleString("ru-RU") : "—";
    return '<section class="ci-view ci-feedback"><h2>Как оценили тренажёр</h2><div class="ci-twins">' +
      '<section class="ci-panel"><h3>Готовность рекомендовать · NPS</h3><div class="ci-value"><b>' + score +
      '</b><small>Ответов · ' + nps.count + '</small></div><div class="ci-meter" aria-hidden="true">' +
      '<i style="left:' + (50+(nps.score || 0)/2) + '%"></i></div><div class="ci-line"><small>−100</small><small>0</small><small>+100</small></div></section>' +
      '<section class="ci-panel"><h3>Оценки заданий · CSI</h3><ul class="ci-store">' + csi.map(row =>
        '<li><div class="ci-line"><span>' + ["Тренировка","Покупка 1","Покупка 2"][row.stage] +
        ' <small>· ' + row.count + ' оценок</small></span><b>' + row.score.toLocaleString("ru-RU") +
        '</b></div><div class="ci-track"><i style="width:' + row.score + '%"></i></div></li>').join("") +
      '</ul></section></div><details><summary>Как считаем NPS и CSI</summary><p>NPS — разница между долей оценок 9–10 и долей оценок 0–6 в процентах. Для CSI переводим среднюю оценку каждого задания со шкалы 1–5 на шкалу 0–100.</p></details></section>';
  }

  window.checkoutDashboard = function(data, reviewMode) {
    const rows = peopleFor(data, "cashier");
    const stores = [...new Set(Object.values(data.stores))].map(name => ({name,team:rows.filter(p => p.store === name)})).filter(s => s.team.length);
    if (!stores.length) return heading("Пример отчёта") + '<p>Пока никто не начал самостоятельные покупки.</p>';
    const select = '<label class="ci-storeselect">Магазин<select data-store>' + stores.map(({name},i) =>
      '<option value="' + i + '">' + escapeHTML(name) + '</option>').join("") + '</select></label>';
    // Bind only after the app has placed the returned markup into the DOM.
    queueMicrotask(() => {
      const root = document.querySelector(".dashboard[data-insights]");
      if (!root) return;
      const picker = root.querySelector("[data-store]");
      const area = root.querySelector("[data-team]");
      picker.addEventListener("change", () => { area.innerHTML = storeDashboard(data,stores[picker.value].team); });
      area.addEventListener("click", event => {
        const button = event.target.closest("[data-staff]");
        if (!button) return;
        area.querySelectorAll("[data-staff]").forEach(node => node.setAttribute("aria-pressed",node === button));
        const info = area.querySelector(".ci-info");
        info.innerHTML = cashierInfo(data,stores[picker.value].team[button.dataset.staff]);
        if (info.getBoundingClientRect().bottom > innerHeight) info.scrollIntoView({block:"nearest"});
      });
    });
    return '<div class="report dashboard" data-insights><div class="header-line">' + heading("Пример отчёта") +
      '<a class="report-link" href="./' + (reviewMode ? '?review=1' : '') + '">К тренажёру</a></div>' +
      '<p class="intro">Магазины, кассиры и результаты вымышлены.</p>' +
      '<div data-fluid-tabs data-default-tab="director" aria-label="Роль в отчёте">' +
      '<section data-fluid-tab="admin" data-label="Администратор"><header class="ci-heading"><h2>Результаты магазина</h2>' + select +
      '</header><div data-team>' + storeDashboard(data, stores[0].team) + '</div></section>' +
      '<section data-fluid-tab="director" data-label="Директор филиала"><header class="ci-heading"><h2>Северный филиал</h2><span>' +
      stores.length + ' магазина</span></header>' + branch(rows,stores) + metrics(rows) + comparison(data,rows,stores) +
      satisfaction(data.feedbackMetrics) + '</section></div></div>';
  };

  window.checkoutDashboard.summary = data =>
    '<div class="insight-summary"><div class="ci-view ci-twins">' + ["cashier","admin"].map(role =>
      '<div data-summary>' + ring(peopleFor(data,role), role === "cashier" ? "Кассиры" : "Администраторы") + '</div>'
    ).join("") + '</div></div>';

  document.addEventListener("click", event => {
    const target = event.target.closest(".ci-status,.ci-wedge,[data-pass]");
    if (!target?.closest(".ci-view")) return;
    if (target.hasAttribute("data-pass")) toggleAttempts(target);
    else selectStatus(target);
  });
})();
