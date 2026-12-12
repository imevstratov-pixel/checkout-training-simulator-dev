/* The public report reads only the fictional store roster produced by the Pages build. */
(() => {
  "use strict";
  window.checkoutDashboard = function(data, reviewMode) {
    const people = Object.entries(data.stores).map(([code, store]) => {
      const trials = data.attempts.filter(a => a.code === code);
      const controls = trials.filter(a => a.stage > 0);
      const first = controls.filter(a => a.attemptNo === 1);
      return {code, store, controls,
        finished:[1,2].every(stage => controls.some(a => a.stage === stage && a.success != null)),
        passed:[1,2].every(stage => first.some(a => a.stage === stage && a.success === true)),
        repeat:controls.some(a => a.attemptNo > 1),
        hint:trials.some(a => a.stage === 0 && a.hintUsed)};
    });
    const stores = [...new Set(people.map(person => person.store))];
    const roster = people.filter(p => p.store === stores[0]);
    const count = (rows, key) => rows.filter(row => row[key]).length;
    const percent = (n, d) => d ? Math.round(100*n/d) : 0;
    const kpi = (name, value, note) => '<div class="kpi"><h3>' + name + '</h3><strong>' + value +
      '</strong><span>' + note + '</span></div>';
    function metrics(rows) {
      return '<div class="kpis">' +
        kpi("Обе покупки без ошибок с первой попытки", percent(count(rows,"passed"),rows.length) + ' %', count(rows,"passed") + ' из ' + rows.length + ' начавших контроль') +
        kpi("Завершили обе покупки", count(rows,"finished") + ' / ' + rows.length, 'Включая покупки с ошибками') +
        kpi("Повторили покупку", count(rows,"repeat"), 'Каждого кассира считаем один раз') + '</div>';
    }
    function bar(label, total, base) {
      const score = percent(total,base);
      return '<li><div><span>' + escapeHTML(label) + '</span><b>' + score + ' %</b></div><div class="bar-track" aria-hidden="true"><i style="width:' +
        score + '%"></i></div><small>' + total + ' из ' + base + '</small></li>';
    }
    const cases = [1,2].map(stage => {
      const first = roster.flatMap(p => p.controls.filter(a => a.stage === stage && a.attemptNo === 1));
      const ended = first.filter(a => a.success != null);
      return bar(first[0].title, ended.filter(a => a.success).length, ended.length);
    }).join('');
    const comparison = stores.map(store => {
      const local = people.filter(p => p.store === store);
      return bar('Магазин «' + store + '»', count(local, "passed"), local.length);
    }).join('');
    const results = roster.map(p => [p.code, p.finished ? 'Да' : 'Пока нет',
      p.passed ? 'Да' : (p.finished ? 'Нет' : 'Пока проходит'), p.hint ? 'Да' : 'Нет']);
    const chart = (type, title, caption, rows) => '<section class="frame chart" data-chart="' + type +
      '"><h3>' + title + '</h3><p class="meta">' + caption + '</p><ul>' + rows + '</ul></section>';
    return '<div class="report dashboard"><div class="header-line">' + heading("Пример отчёта") +
      '<a class="report-link" href="./' + (reviewMode ? '?review=1' : '') + '">К тренажёру</a></div>' +
      '<p class="intro">После тренировки кассиры проводят две покупки самостоятельно. Магазины, участники и результаты в примере вымышлены.</p>' +
      '<div data-fluid-tabs aria-label="Роль в отчёте"><section data-fluid-tab="admin" data-label="Администратор">' +
      '<h2>Кассиры магазина «' + escapeHTML(stores[0]) + '»</h2>' + metrics(roster) +
      chart("cases","Какие покупки кассиры проводят без ошибок","По каждой покупке считаем только завершённые первые попытки.",cases) +
      '<section class="frame"><h3>Как прошёл обучение каждый кассир</h3>' + grid(["Код кассира","Обе покупки завершены","Обе без ошибок с первой попытки","Подсказка на тренировке"],results,"Пока никто не начал.") +
      '</section></section><section data-fluid-tab="director" data-label="Директор филиала"><h2>Северный филиал</h2>' +
      metrics(people) + chart("stores","Как справились магазины филиала","Сравниваем тех, кто с первого раза провёл обе покупки, со всеми, кто начал контроль в магазине.",comparison) +
      Reflection.report(data) + '</section></div></div>';
  };
})();
