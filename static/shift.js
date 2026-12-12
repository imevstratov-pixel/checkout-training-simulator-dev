/* Short, replayable checkouts. The host owns progress, awards and audio. */
(() => {
  "use strict";

  const missions = [
    {id:"clean", title:"Две одинаковые упаковки", description:"Проверьте количество в чеке и примите оплату картой."},
    {id:"refusal", title:"Покупатель передумал", description:"Уберите лишний товар до оплаты и отложите его на полку."},
    {id:"cash", title:"Сдача наличными", description:"Соберите сдачу из купюр и монет."},
  ];
  const variants = {
    clean:[
      {goods:["milk","cookies","milk"]},
      {goods:["tea","tea","bread"]},
      {goods:["juice","rice","juice"]},
    ],
    refusal:[
      {goods:["tea","juice","bread"], refuse:"juice"},
      {goods:["milk","rice","cookies"], refuse:"cookies"},
      {goods:["bread","yogurt","tea"], refuse:"bread"},
    ],
    cash:[
      {goods:["rice","bread"], paid:200},
      {goods:["juice","cookies"], paid:200},
      {goods:["milk","tea"], paid:500},
      {goods:["yogurt","milk"], paid:200},
    ],
  };

  // Pages already has the product catalogue. The server exposes case-specific goods.
  const catalogue = window.checkoutCases?.products ?? {
    rice:["Рис",90], bread:["Хлеб",54], milk:["Молоко",82], tea:["Чай",120],
    juice:["Сок",110], cookies:["Печенье",75], yogurt:["Йогурт",49],
  };
  const tender = [200,100,50,10,5,2,1];
  const label = id => catalogue[id][0];
  const price = id => catalogue[id][1];
  const art = id => '<span aria-hidden="true" class="product-art product-' + id + '"></span>';
  const money = n => n.toLocaleString("ru-RU") + " ₽";
  const sum = values => values.reduce((a,b) => a+b, 0);

  function start(id, previous) {
    const choices = variants[id].map((_,i) => i).filter(i => i !== previous);
    const variant = choices[Math.floor(Math.random() * choices.length)];
    return {
      version:1, id, variant, attemptId:crypto.getRandomValues(new Uint32Array(4)).join("-"), phase:"scan",
      belt:variants[id][variant].goods.slice(), counts:{}, shelf:null, change:[],
      history:[], hintUsed:false, result:null,
    };
  }

  function mount(container, id, {onExit, onResult, play, save}, snapshot) {
    const mission = missions.find(m => m.id === id);
    if (!mission) throw new RangeError("Такого задания нет.");
    const root = document.createElement("section");
    root.className = "shift";
    container.replaceChildren(root);
    let s = snapshot?.id === id && snapshot.version === 1 && variants[id][snapshot.variant]
      ? structuredClone(snapshot) : start(id);
    let help = false;
    const task = () => variants[id][s.variant];
    const total = () => sum(Object.entries(s.counts).map(([item,n]) => price(item) * n));
    const remaining = () => task().goods.filter(item => item !== task().refuse);
    const due = () => sum(remaining().map(price));
    const saveState = () => save?.(structuredClone(s));

    function prompt() {
      if (id === "cash") return "У меня " + money(task().paid) + " наличными. Сдача найдётся?";
      if (id === "clean") return "Сразу всё в один чек, пожалуйста.";
      if (s.belt.length) return "Можно пока без пакета? У меня своя сумка.";
      return label(task().refuse) + " брать не буду. Уберите, пожалуйста.";
    }

    function hint() {
      if (s.belt.length) return "Нажмите на каждую упаковку или перетащите её на сканер.";
      if (id === "clean") return "Сверьте чек с упаковками. Два одинаковых товара в одной строке — это две штуки.";
      if (id === "refusal") return s.shelf ? "Сверьте просьбу покупателя с товаром на полке. Чтобы изменить выбор, нажмите «Отменить»." :
        "Уточните, что покупатель оставляет. Нажмите на этот товар под чеком — касса сама уберёт его из покупки.";
      if (s.phase !== "pay") return "Проверьте, сколько стоит покупка. Вычтите эту сумму из денег покупателя.";
      const change = task().paid - total();
      return "Сдача — " + money(change) + ". Начните с самой крупной купюры или монеты, которая помещается в эту сумму.";
    }

    function conveyor() {
      const goods = s.belt.map((item,index) =>
        '<button class="unit" data-shift-scan="' + index + '" aria-label="Сканировать · ' + label(item) + '">' +
          art(item) + '<span>' + label(item) + '</span></button>').join("");
      const bag = [...new Set(task().goods)].filter(item => item !== s.shelf).map(item =>
        '<span class="bag-item">' + art(item) + '<span>' + label(item) + ' × ' +
        task().goods.filter(i => i === item).length + '</span></span>').join("");
      const scanner = '<button class="shift-scanner" data-shift-next aria-label="Сканировать следующий товар"' +
        (goods ? "" : " disabled") + '><span class="scanner-window"><i></i></span>Сканер</button>';
      return '<div class="goods-station"><div class="counter"><div class="conveyor">' +
        (goods || '<div class="bagged"><b>У покупателя</b><div>' + bag + '</div></div>') +
        '</div>' + scanner + '</div><p class="belt-status">' +
        (goods ? "Нажмите на товар или перетащите его на сканер." :
          s.shelf ? "На полке — " + label(s.shelf).toLowerCase() + ". Сверьте чек." :
          id === "refusal" ? "Покупатель передумал. Что нужно отложить?" : "Сверьте покупку с чеком.") + '</p></div>';
    }

    function shelf() {
      return '<section class="shift-shelf"><h2>Что вернуть на полку?</h2><p>Касса уберёт товар из чека.</p><div>' +
        task().goods.map(item => '<button data-shift-shelf="' + item + '">' + art(item) + label(item) + '</button>').join("") +
        '</div></section>';
    }

    function card() {
      return '<section class="payment-desk"><div class="tap-stage">' +
        '<button class="bank-card" data-shift-card><span class="chip"></span><b>Приложить карту</b></button>' +
        '<button class="reader shift-reader" data-shift-reader aria-label="Оплатить картой">' +
        '<span class="reader-screen"><svg viewBox="0 0 52 48" aria-hidden="true"><path d="M10 19q4 5 0 10m8-16q9 11 0 22m9-27q13 16 0 32m9-37q17 21 0 42"/></svg></span>' +
        '<span class="reader-keys" aria-hidden="true">' + '<i></i>'.repeat(12) + '</span></button></div>' +
        '<p class="belt-status">Нажмите на карту или поднесите её к терминалу.</p></section>';
    }

    function drawer() {
      const chosen = sum(s.change);
      const keys = tender.map(n => {
        const count = s.change.filter(value => value === n).length;
        return '<button data-shift-coin="' + n + '" class="' + (n > 10 ? "shift-note" : "shift-coin") +
          '" aria-label="Добавить ' + money(n) + '">' + money(n) + (count ? '<small>×' + count + '</small>' : '') + '</button>';
      });
      return '<section class="shift-drawer"><h2>Наберите сдачу</h2><div class="shift-notes">' + keys.slice(0,3).join("") +
        '</div><div class="shift-coins">' + keys.slice(3).join("") + '</div><div class="shift-tray"><span>В лотке</span>' +
        '<strong data-shift-tray aria-live="polite">' + money(chosen) + '</strong>' +
        '<button data-shift-clear' + (s.change.length ? "" : " disabled") + '>Очистить</button></div></section>';
    }

    function receipt() {
      const paying = s.phase === "pay";
      const lines = Object.entries(s.counts).filter(([item]) => item !== s.shelf).map(([item,n]) => {
        const adjust = (sign,disabled) => '<button class="adjust" data-shift-adjust="' + item +
          '" data-shift-delta="' + (sign === "+" ? 1 : -1) + '" aria-label="' + (sign === "+" ? "Добавить" : "Убрать") + ' · ' + label(item) + '"' +
          (disabled ? " disabled" : "") + '>' + sign + '</button>';
        const remainingUnits = s.belt.filter(id => id === item).length;
        const stepper = paying ? '<span>× ' + n + '</span>' : '<div class="stepper">' +
          adjust("−",!n) + '<span>' + n + '</span>' + adjust("+",n + remainingUnits >= 9) + '</div>';
        return '<li class="sale-row">' + art(item) + '<div><b>' + label(item) + '</b><small>' + money(price(item)) +
          ' за шт.</small></div>' + stepper + '<strong>' + money(n * price(item)) + '</strong></li>';
      }).join("");
      const bill = total();
      const undoPayment = '<button data-shift-back>К чеку</button>';
      let footer = '<button class="strong" data-shift-pay' + (s.belt.length || !bill ? " disabled" : "") + '>К оплате</button>';
      if (id === "refusal" && !s.shelf && !s.belt.length) footer = shelf();
      if (id === "cash") {
        const short = bill > task().paid;
        footer = '<div class="shift-paid" data-shift-paid="' + task().paid + '"><span>От покупателя</span><strong>' +
          money(task().paid) + '</strong></div>' + (short ? '<p>Денег не хватает. Проверьте количество в чеке.</p>' : paying ?
          '<button class="strong" data-shift-give>Выдать сдачу · ' + money(sum(s.change)) + '</button>' : footer);
      } else if (paying) footer = '<p>Проверьте сумму перед оплатой картой.</p>';
      return '<section class="till"><div class="till-name"><h2>' + (paying ? "К оплате" : "Чек") + '</h2>' +
        (paying ? undoPayment : "") + '</div>' +
        (lines ? '<ul class="sale-lines">' + lines + '</ul>' : '<div class="blank-receipt">Здесь появятся товары с ленты</div>') +
        '<div class="total"><span>Итого</span><strong class="amount" data-shift-total="' + bill + '">' + money(bill) +
        '</strong></div>' + footer + '</section>';
    }

    function evaluate() {
      const expected = due();
      const success = [...new Set(task().goods)].every(item => (s.counts[item] || 0) === remaining().filter(i => i === item).length)
        && (!task().refuse || s.shelf === task().refuse) && (id !== "cash" || sum(s.change) === task().paid - expected);
      return {id, success, attemptId:s.attemptId, hintUsed:s.hintUsed, total:total(), expected};
    }

    function review() {
      const {success, xp, points, gained} = s.result;
      const difference = total() - due();
      const checkout = 'По чеку ' + money(total()) + '. За покупку нужно было взять ' + money(due()) + '.';
      let title = success ? "Всё сошлось" : "Проверьте количество";
      let body = success ? 'Покупатель заплатил ' + money(total()) + '.' : checkout;
      let question = "Когда можно оставить две штуки в одной строке?";
      let rule = "Сначала пересчитайте упаковки. Если их две, оставьте обе в чеке — повторно сканировать ничего не придётся.";
      if (id === "refusal") {
        const refused = label(task().refuse);
        title = success ? "В чеке только то, что берёт покупатель" : "Покупатель отказался от другого товара";
        if (s.shelf === task().refuse && !success) title = "Товар отложен, сумма не сошлась";
        body = (s.shelf === task().refuse ? 'Вы убрали из чека «' + refused + '» до оплаты. ' :
          'Покупатель отказался от товара «' + refused + '». На полке — «' + label(s.shelf) + '». ') + body;
        question = "Что сделать до оплаты, если покупатель передумал?";
        rule = "Отложите товар отдельно и убедитесь, что его убрали из чека. Так не придётся оформлять возврат после оплаты.";
      } else if (id === "cash") {
        const change = task().paid - due();
        title = success ? "Сдача точная" : difference ? "Сначала проверьте чек" : "Сдача не сошлась";
        body = (difference ? checkout + " " : "") + money(task().paid) + ' − ' + money(due()) + ' = ' + money(change) +
          '. Вы выдали ' + money(sum(s.change)) + '.';
        question = "Как проверить сдачу до того, как отдать деньги?";
        rule = "Прибавьте сдачу к сумме чека. Должно получиться ровно столько, сколько дал покупатель.";
      }
      const rewards = [xp && '+' + Number(xp) + ' XP', points && '+' + Number(points) + ' очков',
        ...(gained||[]).map(name=>escapeHTML(name))].filter(Boolean).join(" · ");
      return '<section class="shift-review" data-shift-result="' + (success ? "success" : "error") +
        '"><h1 tabindex="-1">' + title + '</h1><p>' + body + '</p>' + (rewards ? '<strong>' + rewards + '</strong>' : "") +
        '<h2>' + question + '</h2><details><summary>Сверить ответ</summary><p>' + rule + '</p></details>' +
        '<div class="actions"><button class="strong" data-shift-exit>К заданиям</button>' +
        '<button data-shift-retry>Ещё раз</button></div></section>';
    }

    function render(focus) {
      if (s.phase === "done") {
        root.innerHTML = review();
        root.querySelector("h1").focus();
        return;
      }
      const scene = id === "refusal" ? "shot-admin-1" : id === "cash" ? "shot-cashier-2" : "shot-cashier-1";
      const station = s.phase === "scan" ? conveyor() : id === "cash" ? drawer() : card();
      root.innerHTML = '<nav class="shift-nav"><button data-shift-exit>К заданиям</button>' +
        '<button data-shift-undo' + (s.history.length ? "" : " disabled") + '>Отменить</button>' +
        '<button data-shift-hint aria-expanded="' + help + '">Подсказка</button></nav>' +
        (help ? '<p class="shift-help">' + hint() + '</p>' : "") +
        '<div class="shift-work"><div class="counter-side"><section class="shopper"><div class="customer-shot ' +
        scene + '" aria-hidden="true"></div><div class="speech"><h1>' + mission.title + '</h1><p data-shift-request aria-live="polite">«' +
        prompt().replace(/\.$/,"") + '»</p></div></section>' + station + '</div>' + receipt() + '</div>';
      const target = focus && root.querySelector(focus);
      if (target && !target.disabled) {
        target.focus({preventScroll:true});
        const bounds = target.getBoundingClientRect();
        if (bounds.bottom > innerHeight || bounds.top < 0) target.scrollIntoView({block:"nearest"});
      }
    }

    function remember() {
      const {history, ...step} = s;
      history.push(structuredClone(step));
      if (history.length > 40) history.shift();
    }

    function finish() {
      const result = evaluate();
      s.phase = "done";
      s.result = result;
      saveState();
      const earned = onResult(result) || {};
      s.result = {...result, xp:earned.xp, points:earned.points, gained:earned.gained};
      play?.(result.success ? earned.levelUp?"level":"success" : "error");
    }

    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.disabled) return;
      const data = button.dataset;
      if ("shiftExit" in data) return onExit();
      let focus;
      if ("shiftRetry" in data) {
        s = start(id,s.variant);
        help = false;
        focus = "[data-shift-scan]";
      } else if (s.phase === "done") return;
      else if ("shiftHint" in data) {
        help = !help;
        s.hintUsed = true;
        focus = "[data-shift-hint]";
      } else if ("shiftUndo" in data) {
        const hinted = s.hintUsed;
        Object.assign(s,s.history.pop());
        s.hintUsed ||= hinted;
        focus = s.history.length ? "[data-shift-undo]" : "[data-shift-hint]";
      } else {
        remember();
        if ("shiftScan" in data || "shiftNext" in data) {
          window.register?.fly?.("shiftScan" in data ? button : root.querySelector("[data-shift-scan]"),root.querySelector("[data-shift-next]"),false);
          const [item] = s.belt.splice(Number(data.shiftScan || 0),1);
          s.counts[item] = (s.counts[item] || 0) + 1;
          play?.("scan");
          focus = s.belt.length ? "[data-shift-scan]" : id === "refusal" ? "[data-shift-shelf]" : "[data-shift-pay]";
        } else if ("shiftAdjust" in data) {
          s.counts[data.shiftAdjust] += Number(data.shiftDelta);
          focus = '[aria-label="' + button.getAttribute("aria-label") + '"]';
        } else if ("shiftShelf" in data) {
          s.shelf = data.shiftShelf;
          s.counts[s.shelf] = 0;
          focus = "[data-shift-pay]";
        } else if ("shiftPay" in data) {
          s.phase = "pay";
          focus = id === "cash" ? "[data-shift-coin]" : "[data-shift-card]";
        } else if ("shiftBack" in data) {
          s.phase = "scan";
          s.change = [];
          focus = "[data-shift-pay]";
        } else if ("shiftCoin" in data) {
          s.change.push(Number(data.shiftCoin));
          play?.("coin");
          focus = '[data-shift-coin="' + data.shiftCoin + '"]';
        } else if ("shiftClear" in data) {
          s.change = [];
          focus = "[data-shift-coin]";
        } else if ("shiftCard" in data || "shiftReader" in data || "shiftGive" in data) finish();
      }
      saveState();
      render(focus);
    });
    let drag;
    root.addEventListener("pointerdown", event => {
      const source = event.target.closest("[data-shift-scan],[data-shift-card]");
      if (!source || !event.isPrimary || event.button !== 0) return;
      const target = root.querySelector("[data-shift-next],[data-shift-reader]");
      drag = {source,target, pointer:event.pointerId, x:event.clientX, y:event.clientY};
      source.setPointerCapture(event.pointerId);
    });
    root.addEventListener("pointermove",event => {
      if (drag?.pointer !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx,dy) < 7) return;
      drag.moved = true;
      drag.source.style.transform = "translate(" + dx + "px," + dy + "px)";
      drag.source.classList.add("moving");
      const hit = drag.target.getBoundingClientRect();
      drag.over = event.clientX >= hit.left && event.clientX <= hit.right && event.clientY >= hit.top && event.clientY <= hit.bottom;
      drag.target.classList.toggle("aim",drag.over);
    });
    function drop(event) {
      if (drag?.pointer !== event.pointerId) return;
      const {source,target,moved,over} = drag;
      drag = null;
      source.style.transform = "";
      source.classList.remove("moving");
      target.classList.remove("aim");
      if (!moved || event.type !== "pointerup") return;
      const stop = click => { if (click.detail) click.stopImmediatePropagation(); };
      source.addEventListener("click",stop,true);
      setTimeout(() => source.removeEventListener("click",stop,true),0);
      if (over) source.click();
    }
    for (const event of ["pointerup","pointercancel","lostpointercapture"]) root.addEventListener(event,drop);
    saveState();
    render();
  }

  window.extraShift = {mount, missions};
})();
