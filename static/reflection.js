/* Learning prompts and short, optional feedback after a checkout scenario. */
(() => {
  "use strict";

  const practice = {
    cashier: [
      {
        question:"Покупатель уже достал карту. В чеке две пачки риса. Что сверите до оплаты?",
        answer:"Сколько пачек риса на ленте.",
        why:"Если пачка одна, нажмите «−» один раз. Чек сойдётся до оплаты, и возврат не понадобится."
      },
      {
        question:"У следующего покупателя в чеке две пачки кофе. Как понять, нужно ли убрать одну?",
        answer:"Сначала пересчитайте пачки на ленте.",
        why:"Если покупатель берёт обе, оставьте количество как есть. Если одну, уберите лишнюю штуку. Строка с кофе останется в чеке."
      },
      {
        question:"Сканер пикнул. Как проверить молоко, пока покупатель не убрал бутылку в пакет?",
        answer:"Найдите молоко в чеке и сверьте количество бутылок.",
        why:"Если строки нет, отсканируйте бутылку и посмотрите, появилась ли она на экране."
      }
    ],
    admin: [
      {
        question:"«Кажется, за чай вышло дороговато». Покупка уже оплачена. С чего начнёте?",
        answer:"Найдите чай в чеке.",
        why:"Пересчитайте пачки в пакете и на прилавке. Сравните количество со строкой чая — весь чек перебирать не придётся."
      },
      {
        question:"В чеке две бутылки сока по 110 ₽. Покупатель взял одну. Как объясните возврат?",
        answer:"«Вы взяли одну бутылку сока, а в чеке две. Вернём вам 110 ₽».",
        why:"Назовите товар и сумму возврата. Так не придётся разбирать весь чек, пока очередь ждёт."
      },
      {
        question:"Мыло есть в оплаченном чеке, а в пакете его нет. Что проверите?",
        answer:"Посмотрите, осталось ли мыло на прилавке.",
        why:"Если оно там, передайте его покупателю. Деньги за мыло уже списаны."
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
      '</p><p class="meta">Сначала ответьте про себя.</p><details class="recall-rule"' +
      (revealed.has(answerKey(s)) ? ' open' : '') + '><summary>Сверить свой ответ</summary><p class="recall-explanation">' +
      '<strong>' + q.answer + '</strong> ' + q.why + '</p></details></section>';
  }
  function moduleSurvey(s) {
    const current = s.moduleRatings?.[s.stage];
    return '<section class="frame module-feedback"><h2>Как вам это задание?</h2><p>Можно пропустить.</p>' +
      '<div class="module-scale" role="group" aria-label="Оцените задание от 1 до 5">' +
      [1,2,3,4,5].map(i => '<button type="button" data-module-score="' + i + '" aria-label="Оценка ' + i +
        ' из 5" aria-pressed="' + (i === current) + '">' + i + '</button>').join('') +
      '</div><div class="scale-ends"><span>Совсем не понравилось</span><span>Очень понравилось</span></div>' +
      '<p class="survey-status" aria-live="polite">' + (current ? 'Сохранили вашу оценку — ' + current + ' из 5.' : '') + '</p></section>';
  }

  const clock = seconds => Math.floor(seconds/60) + ':' + String(seconds % 60).padStart(2,'0');
  const voiceStart = '<button data-voice="start" type="button">Попробовать голосовой отзыв</button>' +
    '<p class="meta">Таймер работает до минуты. Микрофон выключен.</p>';
  function finalSurvey(s) {
    if (s.surveySent) return '<p role="status">Ответ сохранён.</p>';
    return '<form id="course-feedback" class="frame course-feedback"><h2>Как вам тренажёр?</h2>' +
      '<p>Можно пропустить любой вопрос.</p>' +
      '<fieldset><legend>Посоветовали бы вы этот тренажёр новому коллеге?</legend>' +
      '<div class="course-scale">' + Array.from({length:11}, (_,i) =>
        '<label class="rating-option"><input class="sr" type="radio" name="nps" value="' + i +
        '"><span>' + i + '</span></label>').join('') +
      '</div><div class="scale-ends"><span>0 — точно нет</span><span>10 — точно да</span></div></fieldset>' +
      '<label for="reflection">Вспомните смену, когда у вас в последний раз не сошёлся чек. Что вы проверили первым делом?</label>' +
      '<textarea id="reflection" name="text" maxlength="2000" rows="2" placeholder="Можно в двух словах"></textarea>' +
      '<div class="voice-demo" data-voice-seconds="0">' + voiceStart + '</div>' +
      '<p role="status" class="survey-status" data-survey-message></p><button class="strong" data-go="survey" type="submit">Отправить отзыв</button></form>';
  }

  function report(data) {
    const metrics = data.feedbackMetrics;
    if (!metrics) return '';
    const nps = metrics.nps;
    const csiRows = names.map((name, stage) => {
      const row = metrics.csi.find(x => x.stage === stage);
      return '<li>' + name + ' — ' + (row ? '<strong>' + row.score.toLocaleString('ru-RU') + '</strong> из 100. Оценок — ' + row.count : 'пока без оценок') + '</li>';
    });
    const voices = (data.surveys || []).filter(r => r.voiceSeconds).map(r =>
      '<li>' + String(r.code).replace(/[^а-яА-ЯёЁa-zA-Z0-9-]/g, '') + ' — ' + clock(r.voiceSeconds) + '</li>');
    return '<section class="frame feedback-report"><h2>Как участники оценили тренажёр</h2><h3>NPS — готовность рекомендовать тренажёр</h3>' +
      '<p>' + (nps.count ? '<strong>' + nps.score.toLocaleString('ru-RU') + '</strong>. Оценок — ' + nps.count : 'Пока без оценок.') +
      '</p><p class="meta">Из доли оценок 9–10 вычитаем долю оценок 0–6. Обе доли считаем в процентах от всех оценок. Шкала — от −100 до 100.</p>' +
      '<h3>CSI — насколько участники довольны каждым заданием</h3><ul>' + csiRows.join('') +
      '</ul><p class="meta">По каждому заданию берём последнюю оценку участника. Из средней оценки вычитаем 1 и умножаем разницу на 25.</p>' +
      (voices.length ? '<h3>Кто попробовал голосовой отзыв</h3><ul>' + voices.join('') + '</ul><p class="meta">Время указано в минутах и секундах. Сохраняется только длительность.</p>' : '') + '</section>';
  }

  function voiceDemo(box, command) {
    function idle(seconds) {
      const inside = box.contains(document.activeElement);
      box.dataset.voiceSeconds = String(seconds);
      delete box.dataset.voiceStarted;
      box.innerHTML = seconds
        ? '<p>Пробная запись — ' + clock(seconds) + '</p><button data-voice="remove" type="button">Удалить пробную запись</button>'
        : voiceStart;
      if (inside) box.querySelector("button")?.focus({preventScroll:true});
    }
    function elapsed() {
      return Math.max(0, Math.min(60, Math.floor((Date.now() - Number(box.dataset.voiceStarted)) / 1000)));
    }
    if (command === 'stop') idle(Math.max(1, elapsed()));
    else if (command === 'cancel' || command === 'remove') idle(0);
    else if (command === 'start') {
      box.dataset.voiceStarted = Date.now();
      box.innerHTML = '<div>Пробная запись <output>0:00</output> / 1:00</div><div class="actions">' +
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
        message.textContent = 'Сначала остановите пробную запись.';
        return;
      }
      const voiceSeconds = Number(box.dataset.voiceSeconds);
      if (nps === null && !text && !voiceSeconds) {
        message.textContent = 'Выберите оценку, напишите ответ или добавьте пробную запись.';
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
