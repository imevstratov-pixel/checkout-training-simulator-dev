/* Learning prompts and short, optional feedback after a checkout scenario. */
(() => {
  "use strict";

  const practice = {
    cashier: [
      {
        question:"Очередь ждёт. В строке риса стоит «2». Что проверить до оплаты?",
        answer:"Сколько пачек у покупателя",
        why:"Сканер может дважды считать одну пачку. Сверьте пачки со строкой сейчас — не придётся разбирать оплаченный чек."
      },
      {
        question:"У следующего покупателя в чеке два кофе. Сразу убрать один?",
        answer:"Сначала пересчитать пачки",
        why:"Две пачки по одной цене — обычная покупка. Пересчитайте их и поправьте только лишнее. Тогда не придётся заново искать удалённую строку."
      },
      {
        question:"Бутылка прошла мимо сканера со звуком. Как понять, что её можно отдать?",
        answer:"Увидеть бутылку в чеке и сверить количество",
        why:"Если строки нет, проведите товар ещё раз и проверьте количество. Тогда не придётся искать бутылку в уже собранном пакете."
      }
    ],
    admin: [
      {
        question:"После оплаты вас зовут из-за суммы. С какого вопроса начать?",
        answer:"Попросите показать товар и строку в чеке",
        why:"Найдите один и тот же товар в покупке и в чеке. Затем разбирайте конкретное количество — спор о всей сумме обычно уже не нужен."
      },
      {
        question:"Кассу ждёт очередь. Одну бутылку пробили дважды. Как объяснить возврат одной фразой?",
        answer:"«Вернём сумму за одну лишнюю бутылку»",
        why:"Назовите лишний товар и что с ним сделаете. Так вам не придётся проговаривать весь чек с начала, пока очередь ждёт."
      },
      {
        question:"В пакете не хватает товара. Прежде чем открывать возврат, куда посмотреть?",
        answer:"На прилавок и в оплаченный чек",
        why:"Если оплаченный товар остался у кассы, его можно просто передать. На один возврат и одно повторное списание меньше."
      }
    ]
  };
  const names = ["Тренировка", "Первая покупка", "Вторая покупка"];
  const revealed = new Set();

  function questionFor(s) { return practice[s.role][s.stage]; }
  function answerKey(s) { return [s.participantCode,s.role,s.stage,s.attemptNo].join("/"); }
  function recall(s) {
    const q = questionFor(s);
    return '<section class="frame learn-recall"><h2>Если такое повторится</h2><p>' + q.question +
      '</p><p class="meta">Сначала ответьте себе, как на смене.</p><details class="recall-rule"' +
      (revealed.has(answerKey(s)) ? ' open' : '') + '><summary>Сверить свой ответ</summary><p class="recall-explanation">' +
      '<strong>' + q.answer + '.</strong> ' + q.why + '</p></details></section>';
  }
  function moduleSurvey(s) {
    const current = s.moduleRatings?.[s.stage];
    return '<section class="frame module-feedback"><h2>Как вам этот случай?</h2><p>Оценка по желанию.</p>' +
      '<div class="module-scale" role="group" aria-label="Насколько вы довольны этим случаем? От 1 до 5">' +
      [1,2,3,4,5].map(i => '<button type="button" data-module-score="' + i + '" aria-label="Оценка ' + i +
        ' из 5" aria-pressed="' + (i === current) + '">' + i + '</button>').join('') +
      '</div><div class="scale-ends"><span>Совсем не доволен</span><span>Полностью доволен</span></div>' +
      '<p class="survey-status" aria-live="polite">' + (current ? 'Ваша оценка сохранена: ' + current + ' из 5.' : '') + '</p></section>';
  }

  const clock = seconds => Math.floor(seconds/60) + ':' + String(seconds % 60).padStart(2,'0');
  function finalSurvey(s) {
    if (s.surveySent) return '<p role="status">Ответ сохранён.</p>';
    return '<form id="course-feedback" class="frame course-feedback"><h2>Пара вопросов после тренажёра</h2>' +
      '<p>Можно ответить на любой вопрос или сразу закончить обучение.</p>' +
      '<fieldset><legend>Посоветовали бы вы тренажёр новому коллеге на такой же кассе?</legend>' +
      '<div class="course-scale">' + Array.from({length:11}, (_,i) =>
        '<label class="rating-option"><input class="sr" type="radio" name="nps" value="' + i +
        '"><span>' + i + '</span></label>').join('') +
      '</div><div class="scale-ends"><span>0 — точно нет</span><span>10 — точно да</span></div></fieldset>' +
      '<label for="reflection">Вспомните последний раз, когда чек не сошёлся. Что вы проверили первым?</label>' +
      '<textarea id="reflection" name="text" maxlength="2000" rows="2" placeholder="Можно в двух словах"></textarea>' +
      '<div class="voice-demo" data-voice-seconds="0"><button data-voice="start" type="button">Записать голосом · демо</button>' +
      '<p class="meta">Микрофон выключен. Здесь можно попробовать кнопку и таймер.</p></div>' +
      '<p role="status" class="survey-status" data-survey-message></p><button class="strong" data-go="survey" type="submit">Отправить отзыв</button></form>';
  }

  function report(data) {
    const metrics = data.feedbackMetrics;
    if (!metrics) return '';
    const nps = metrics.nps;
    const csiRows = names.map((name, stage) => {
      const row = metrics.csi.find(x => x.stage === stage);
      return '<li>' + name + ' — ' + (row ? '<strong>' + row.score + '</strong> из 100 · ответов ' + row.count : 'пока без оценок') + '</li>';
    });
    const voices = (data.surveys || []).filter(r => r.voiceSeconds).map(r =>
      '<li>' + String(r.code).replace(/[^а-яА-ЯёЁa-zA-Z0-9-]/g, '') + ' — демозапись ' + clock(r.voiceSeconds) + '</li>');
    return '<section class="frame feedback-report"><h2>Оценки участников</h2><h3>Готовность рекомендовать · NPS</h3>' +
      '<p>' + (nps.count ? '<strong>' + nps.score + '</strong> · ответов ' + nps.count : 'Пока без оценок.') +
      '</p><p class="meta">Доля поставивших 9–10 минус доля поставивших 0–6, в процентных пунктах. Диапазон от −100 до 100.</p>' +
      '<h3>Удовлетворённость модулем · CSI</h3><ul>' + csiRows.join('') +
      '</ul><p class="meta">Проектный индекс от 0 до 100: (средняя оценка модуля − 1) × 25. В каждом модуле одна действующая оценка от участника. Пропуски исключены.</p>' +
      (voices.length ? '<h3>Попробовали голосовой ответ</h3><ul>' + voices.join('') + '</ul><p class="meta">В деморежиме сохраняется только длительность.</p>' : '') + '</section>';
  }

  function voiceDemo(box, command) {
    function idle(seconds) {
      const inside = box.contains(document.activeElement);
      box.dataset.voiceSeconds = String(seconds);
      delete box.dataset.voiceStarted;
      box.innerHTML = seconds
        ? '<p>Демозапись · ' + clock(seconds) + '</p><button data-voice="remove" type="button">Удалить демозапись</button>'
        : '<button data-voice="start" type="button">Записать голосом · демо</button><p class="meta">Микрофон выключен. Здесь можно попробовать кнопку и таймер.</p>';
      if (inside) box.querySelector("button")?.focus({preventScroll:true});
    }
    function elapsed() {
      return Math.max(0, Math.min(60, Math.floor((Date.now() - Number(box.dataset.voiceStarted)) / 1000)));
    }
    if (command === 'stop') idle(Math.max(1, elapsed()));
    else if (command === 'cancel' || command === 'remove') idle(0);
    else if (command === 'start') {
      box.dataset.voiceStarted = Date.now();
      box.innerHTML = '<div>Демозапись <output>0:00</output> / 1:00</div><div class="actions">' +
        '<button data-voice="stop" type="button">Остановить</button><button data-voice="cancel" type="button">Отменить запись</button></div>';
      box.querySelector("[data-voice=stop]").focus({preventScroll:true});
      const start = box.dataset.voiceStarted;
      const timer = setInterval(() => {
        if (!box.isConnected || box.dataset.voiceStarted !== start) return clearInterval(timer);
        const seconds = elapsed();
        if (seconds >= 60) { idle(seconds); clearInterval(timer); }
        else box.querySelector('output').textContent = clock(seconds);
      }, 250);
    }
  }

  function bind({getState, request, render, guarded}) {
    document.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const {moduleScore, voice} = button.dataset;
      if (moduleScore !== undefined) {
        void guarded(async () => {
          render(await request('module-rating', {score:Number(moduleScore),revision:getState().revision}));
          document.querySelector('[data-module-score="' + moduleScore + '"]')?.focus({preventScroll:true});
        });
      } else if (voice) {
        voiceDemo(button.closest('.voice-demo'), voice);
      }
    });
    document.addEventListener('toggle', event => {
      if (!event.target.classList?.contains('recall-rule')) return;
      const s = getState();
      if (!s || s.screen !== 'review') return;
      if (event.target.open) revealed.add(answerKey(s));
      else revealed.delete(answerKey(s));
    }, true);
    document.addEventListener('submit', event => {
      const form = event.target;
      if (form.id !== 'course-feedback') return;
      event.preventDefault();
      event.stopPropagation();
      const data = new FormData(form);
      const nps = data.get('nps');
      const text = data.get('text').trim();
      const box = form.querySelector('.voice-demo');
      const message = form.querySelector('[data-survey-message]');
      if (box.dataset.voiceStarted) {
        message.textContent = 'Сначала остановите демозапись.';
        return;
      }
      const voiceSeconds = Number(box.dataset.voiceSeconds);
      if (nps === null && !text && !voiceSeconds) {
        message.textContent = 'Чтобы отправить отзыв, выберите оценку или добавьте комментарий.';
        return;
      }
      void guarded(async () => {
        render(await request('survey', {text, nps:nps === null ? null : Number(nps), voiceSeconds, revision:getState().revision}));
        document.querySelector('[data-go=reset]')?.focus();
      });
    }, true);
  }
  window.Reflection = {recall, moduleSurvey, finalSurvey, report, bind};
})();
