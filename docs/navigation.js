/* A past screen is a read-only view. Only the server's unfinished case can be edited. */
(() => {
  "use strict";
  let live;
  let draw;
  let requestState;
  let notify;
  let archive = null;
  let cursor = -1;
  let busy = false;

  function key(s) {
    return s.screen === "welcome" ? "welcome" : [s.role, s.stage, s.attemptNo, s.screen].join("/");
  }

  function marker(screen, archived) {
    return {checkoutScreen:key(screen), checkoutParticipant:live.participantCode, checkoutArchive:archived};
  }

  function display(screen, archived, push) {
    const next = {...history.state, ...marker(screen, archived)};
    if (push) history.pushState(next, "", location.href);
    else history.replaceState(next, "", location.href);
    draw(screen, archived);
  }

  function current() {
    cursor = -1;
    display(live, false, false);
  }

  async function views() {
    if (!archive) {
      const expected = live;
      const result = await requestState("history");
      if (live !== expected) return null;
      archive = result.views;
    }
    return archive;
  }

  async function visitKey(wanted, push) {
    if (!wanted || wanted === key(live) || !live.role) {
      current();
      return;
    }
    const items = await views();
    if (!items) return;
    const index = items.findIndex(entry => key(entry) === wanted);
    if (index < 0 || index === items.length - 1) {
      current();
      return;
    }
    cursor = index;
    display(items[index], true, push);
  }

  async function go(direction) {
    if (busy) return;
    busy = true;
    try {
      if (direction === "undo") {
        const updated = await requestState("action", {id:"undo", revision:live.revision});
        show(updated, draw, requestState, notify);
        document.getElementById("announce").textContent = "Последнее действие отменено.";
        return;
      }
      if (direction === "resume") {
        cursor = -1;
        display(live, false, true);
        return;
      }
      if (direction === "restart") {
        const updated = await requestState("reset", {revision:live.revision});
        show(updated, draw, requestState, notify);
        return;
      }
      const items = await views();
      if (!items) return;
      const at = cursor < 0 ? items.length - 1 : cursor;
      const next = at + (direction === "forward" ? 1 : -1);
      if (next < 0 || next >= items.length) return;
      if (next === items.length - 1) {
        cursor = -1;
        display(live, false, true);
      } else {
        cursor = next;
        display(items[next], true, true);
      }
    } catch (error) {
      if (error.status === 409) {
        const updated = await requestState("state");
        show(updated, draw, requestState, notify);
      }
      notify(error);
    } finally { busy = false; }
  }

  function show(next, renderer, request, onError, replaceEntry = false) {
    const old = live;
    live = next;
    draw = renderer;
    requestState = request;
    notify = onError;
    archive = null;
    cursor = -1;
    const saved = history.state;
    if (!old && saved?.checkoutArchive && saved.checkoutParticipant === live.participantCode) {
      void visitKey(saved.checkoutScreen, false).catch(error => { current(); notify(error); });
      return;
    }
    const moved = !!old && key(old) !== key(live);
    display(live, false, moved && !replaceEntry);
  }

  function button(action, label, title) {
    const el = document.createElement("button");
    el.type = "button";
    el.dataset.nav = action;
    el.textContent = label;
    if (title) el.title = title;
    return el;
  }

  function decorate(app) {
    if (!live || (!live.role && cursor === -1)) return;
    const nav = document.createElement("nav");
    nav.className = "step-navigation";
    nav.setAttribute("aria-label", "Переход между шагами");
    if (cursor === -1) {
      if (app.querySelector("[data-confirm-payment]")) {
        nav.append(button("cancel", "Назад", "Вернуться к чеку"));
      } else {
        const undo = live.screen === "case" && live.case?.canUndo;
        nav.append(button(undo ? "previous" : "back", "Назад", "Посмотреть предыдущий экран"));
        if (undo) nav.append(button("undo", "Отменить шаг", "Отменить последнее действие"));
      }
    } else {
      for (const control of app.querySelectorAll("button,input,textarea,select")) control.disabled = true;
      const info = document.createElement("p");
      info.className = "step-navigation-note";
      info.textContent = "Вы смотрите пройденный шаг. Чтобы продолжить, вернитесь к текущему.";
      nav.append(info);
      if (cursor > 0) nav.append(button("back", "Предыдущий экран"));
      if (cursor < archive.length - 2) nav.append(button("forward", "Следующий экран"));
      nav.append(button("resume", "Вернуться к текущему шагу"));
      if (archive[cursor].screen === "welcome") {
        nav.append(button("restart", "Начать заново с выбора роли"));
      }
    }
    nav.addEventListener("click", event => {
      const action = event.target.closest("[data-nav]")?.dataset.nav;
      if (!action) return;
      event.stopPropagation();
      if (action === "cancel") app.querySelector("[data-cancel-payment]").click();
      else void go(action);
    });
    const row = app.querySelector(".session-row");
    if (row && cursor === -1) row.prepend(nav);
    else app.prepend(nav);
  }

  window.addEventListener("popstate", event => {
    if (!live || window.Student?.hasRoute() || window.Student?.practising()) return;
    const target = event.state;
    const samePerson = target?.checkoutParticipant === live.participantCode;
    if (target?.checkoutScreen && !samePerson && target.checkoutScreen !== "welcome" &&
        window.checkoutNavigation.openSharedScreen) {
      window.checkoutNavigation.openSharedScreen();
    } else if (target?.checkoutScreen === "welcome" || samePerson) {
      void visitKey(target.checkoutScreen, false).catch(notify);
    } else if (target?.checkoutScreen) current();
  });

  window.checkoutNavigation = {show, decorate};
})();
