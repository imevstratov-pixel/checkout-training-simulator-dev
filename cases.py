"""Учебные покупки. Клиент получает только доступные ему сведения и действия."""
from copy import deepcopy

PRODUCTS = {
    "rice": ("Рис", 90), "coffee": ("Кофе", 340), "bread": ("Хлеб", 54),
    "yogurt": ("Йогурт", 49), "milk": ("Молоко", 82), "tea": ("Чай", 120),
    "juice": ("Сок", 110), "cookies": ("Печенье", 75),
    "soap": ("Мыло", 69), "napkins": ("Салфетки", 45),
}

CASHIER = [
    dict(title="Покупатель спешит", quote="Я тороплюсь. Можно уже оплатить?",
         receipt={"rice": 2}, basket={"rice": 1}),
    dict(title="Покупка с кофе", quote="Хлеб и кофе. Оплачу картой.",
         receipt={"coffee": 2, "bread": 1}, basket={"coffee": 1, "bread": 1}),
    dict(title="Утренняя покупка", quote="Я всё положила на прилавок. Сколько с меня?",
         receipt={"yogurt": 2, "milk": 0}, basket={"yogurt": 2, "milk": 1}),
]

ADMIN = [
    dict(title="Обращение у кассы", quote="Я взяла одну пачку чая. Проверьте сумму, пожалуйста.",
         receipt={"tea": 2}, bag={"tea": 1}, counter={}, item="tea", procedure="refund"),
    dict(title="Проверка суммы", quote="Я брал один сок и печенье. Почему вышло столько?",
         receipt={"juice": 2, "cookies": 1}, bag={"juice": 1, "cookies": 1}, counter={},
         item="juice", procedure="refund"),
    dict(title="Проверка покупки", quote="В моём пакете один товар, а заплатил я за два.",
         receipt={"napkins": 1, "soap": 1}, bag={"napkins": 1}, counter={"soap": 1},
         item="soap", procedure="hand"),
]

PROCEDURES = {
    "refund": "Оформить возврат суммы за выбранное количество",
    "hand": "Передать уже оплаченный товар с прилавка",
    "charge": "Снова принять оплату за выбранное количество",
}
REPLIES = {
    "hand": "«Эта покупка уже оплачена. Передаю вам товар».",
    "refund": "«Возвращаю сумму за лишнее количество в чеке».",
    "charge": "«Для выдачи товара потребуется ещё одна оплата».",
}


def start(role, stage):
    if role not in ("cashier", "admin") or type(stage) is not int or stage not in (0, 1, 2):
        raise ValueError("Неизвестный сценарий.")
    case = (CASHIER if role == "cashier" else ADMIN)[stage]
    return {
        "role": role, "stage": stage, "counts": dict(case["receipt"]),
        "seen": [], "selected": None, "qty": None, "procedure": None,
        "called": False, "hintUsed": False, "note": "", "outcome": None,
    }


def _case(state):
    return (CASHIER if state["role"] == "cashier" else ADMIN)[state["stage"]]


def _total(counts):
    return sum(PRODUCTS[key][1] * qty for key, qty in counts.items())


def _inventory(counts):
    return ", ".join(f"{PRODUCTS[key][0]} — {qty} шт." for key, qty in counts.items() if qty)


def _action(key, label, group):
    return {"id": key, "label": label, "group": group}


def _cash_actions(state):
    actions = []
    for key, label in (("inspect", "Осмотреть товары"), ("ask", "Уточнить количество у покупателя")):
        if key not in state["seen"]:
            actions.append(_action(key, label, "Сверка покупки"))
    for item, qty in state["counts"].items():
        if qty or state["seen"]:
            label = PRODUCTS[item][0] if qty else f"{PRODUCTS[item][0]} · сканировать"
            actions.append(_action("row:" + item, label, "Выбрать товар"))
        if qty:
            actions.append(_action("dec:" + item, f"Убрать одну штуку · {PRODUCTS[item][0]}", "Количество"))
        if qty < 99 and (qty or state["seen"] or state["selected"] == item):
            actions.append(_action("inc:" + item, f"Добавить одну штуку · {PRODUCTS[item][0]}", "Количество"))
    selected = state["selected"]
    if selected:
        qty = state["counts"][selected]
        group = f"{PRODUCTS[selected][0]} · {qty} шт. в чеке"
        if qty:
            actions.append(_action("minus", "Убрать 1 шт.", group))
        if qty < 99:
            actions.append(_action("plus", "Добавить 1 шт.", group))
    if not state["called"]:
        actions.append(_action("escalate", "Пригласить администратора", "На кассе"))
    actions.append(_action("pay", "Принять оплату", "На кассе"))
    return actions


def _admin_actions(state):
    actions = []
    for key, label in (("bag", "Проверить пакет"), ("counter", "Осмотреть прилавок")):
        if key not in state["seen"]:
            actions.append(_action(key, label, "Сверка покупки"))
    item = state["selected"]
    if not item:
        for key in state["counts"]:
            actions.append(_action("row:" + key, PRODUCTS[key][0], "Выбрать строку чека"))
        return actions
    if not state["qty"]:
        for qty in range(1, state["counts"][item] + 1):
            actions.append(_action(f"qty:{qty}", f"{qty} шт.", "Указать количество"))
    elif not state["procedure"]:
        for key, label in PROCEDURES.items():
            actions.append(_action("procedure:" + key, label, "Решение по оплаченному чеку"))
    else:
        for key, label in REPLIES.items():
            actions.append(_action("say:" + key, label, "Ответить покупателю и завершить"))
    actions.append(_action("reselect", "Изменить выбор", "Строка чека"))
    return actions


def view(state):
    case = _case(state)
    cashier = state["role"] == "cashier"
    evidence = []
    for key in state["seen"]:
        if key == "inspect":
            label, detail = "На прилавке", _inventory(case["basket"])
        elif key == "ask":
            label, detail = "Покупатель уточнил количество", _inventory(case["basket"])
        elif key == "bag":
            label, detail = "В пакете", _inventory(case["bag"])
        else:
            label = "На прилавке"
            detail = _inventory(case["counter"]) or "Товаров этого покупателя не осталось."
        evidence.append({"label": label, "text": detail})
    if state["outcome"]:
        actions = []
    else:
        actions = _cash_actions(state) if cashier else _admin_actions(state)
        if state["stage"] == 0:
            actions.append(_action("hint", "Взять подсказку", "Тренировка"))
    rows = [{"id": item, "label": PRODUCTS[item][0], "qty": qty, "price": PRODUCTS[item][1]}
            for item, qty in state["counts"].items() if qty > 0]
    return {
        "title": case["title"], "quote": case["quote"],
        "receiptTitle": "Открытый чек" if cashier else "Оплаченный чек",
        "receipt": rows, "total": _total(state["counts"]), "evidence": evidence,
        "actions": actions, "selectedRow": state["selected"], "note": state["note"], "hintUsed": state["hintUsed"],
        "outcome": state["outcome"], "canUndo": bool(state.get("_undo")) and not state["outcome"],
    }


def _hint(state):
    if state["role"] == "cashier":
        if not state["seen"]:
            return "Осмотрите покупку или спросите покупателя о количестве. Сравните его с чеком."
        if state["counts"] != _case(state)["basket"]:
            return "На прилавке одна пачка риса. Измените количество в чеке кнопками «−» и «+», чтобы в нём осталась одна пачка."
        return "Сумма за одну пачку риса — 90 ₽. Если количество совпадает, примите оплату."
    if set(state["seen"]) != {"bag", "counter"}:
        return "Проверьте пакет и прилавок. Сопоставьте количество пачек с оплаченным чеком."
    return "Покупатель получил одну пачку чая. Выберите строку чая, лишнюю единицу и объясните возврат."


def _finish_cashier(state):
    basket = _case(state)["basket"]
    charged, expected = _total(state["counts"]), _total(basket)
    excess = charged - expected
    if excess > 0:
        title, text = "Покупатель переплатил", f"Списано {charged} ₽ вместо {expected} ₽. Переплата — {excess} ₽."
    elif excess < 0:
        title, text = "Часть покупки не оплачена", f"Списано {charged} ₽ из {expected} ₽. Не учтено {abs(excess)} ₽."
    elif state["counts"] != basket:
        title, text = "Позиции чека расходятся с покупкой", f"Сумма — {expected} ₽, но состав чека отличается."
    elif not state["seen"]:
        title, text = "Количество осталось без сверки", f"Списано верно — {charged} ₽. Перед оплатой сверьте чек с покупкой."
    else:
        return {"success": True, "title": "Покупка оплачена верно",
                "text": f"{_inventory(basket)} Покупатель заплатил {charged} ₽. В чеке все товары, количество совпало."}
    return {"success": False, "title": title, "text": text + " В покупке: " + _inventory(basket)}


def _finish_admin(state, reply):
    case = _case(state)
    item, qty, procedure = state["selected"], state["qty"], state["procedure"]
    amount = PRODUCTS[item][1] * qty
    target = case["item"]
    if (item, qty, procedure) != (target, 1, case["procedure"]):
        if procedure == "charge":
            effect = f"Покупатель заплатил ещё {amount} ₽ по уже оплаченному чеку."
        elif procedure == "refund":
            effect = f"Оформлен возврат на {amount} ₽ за «{PRODUCTS[item][0]}», {qty} шт."
        else:
            effect = f"Запрошена выдача «{PRODUCTS[item][0]}», {qty} шт. Такой выдачей расхождение не устранено."
        needed = (f"Лишняя единица в чеке — «{PRODUCTS[target][0]}», {PRODUCTS[target][1]} ₽."
                  if case["procedure"] == "refund" else
                  f"На прилавке остался оплаченный товар «{PRODUCTS[target][0]}». Покупателю нужно его передать.")
        return {"success": False, "title": "Обращение осталось нерешённым", "text": effect + " " + needed}
    if set(state["seen"]) != {"bag", "counter"}:
        return {"success": False, "title": "Решение принято без полной сверки",
                "text": f"Выбрана верная операция на сумму {amount} ₽. Для проверки основания осмотрите пакет и прилавок."}
    if reply != procedure:
        return {"success": False, "title": "Покупатель получил другое объяснение",
                "text": f"Операция на сумму {amount} ₽ выбрана верно. Реплика обещает другое действие. Объясните, что покупатель получит."}
    if procedure == "hand":
        text = f"Покупатель получил товар «{PRODUCTS[item][0]}». Обе покупки у него, дополнительная оплата — 0 ₽."
    else:
        text = f"Лишняя единица в строке «{PRODUCTS[item][0]}» проверена. Оформлен возврат {amount} ₽. Покупателю объяснили следующий шаг."
    return {"success": True, "title": "Обращение решено", "text": text}


def act(state, action_id):
    if action_id == "undo":
        if state["outcome"] or not state.get("_undo"):
            raise ValueError("На этом экране нечего отменить.")
        used_hint = state["hintUsed"]
        previous = state["_undo"].pop()
        state.update(previous)
        state["hintUsed"] = state["hintUsed"] or used_hint
        return
    available = {action["id"] for action in view(state)["actions"]}
    if not isinstance(action_id, str) or action_id not in available:
        raise ValueError("Это действие недоступно на текущем шаге.")
    verb, _, value = action_id.partition(":")
    if verb in ("pay", "say"):
        state.pop("_undo", None)
    else:
        before = {key: deepcopy(state[key]) for key in
                  ("counts", "seen", "selected", "qty", "procedure", "called", "hintUsed", "note")}
        state.setdefault("_undo", []).append(before)
    if verb == "hint":
        state["hintUsed"] = True
        state["note"] = _hint(state)
    elif verb in ("inspect", "ask", "bag", "counter"):
        state["seen"].append(verb)
        state["note"] = {"inspect": "Товары осмотрены.", "ask": "Количество уточнено у покупателя.",
                         "bag": "Содержимое пакета проверено.", "counter": "Прилавок осмотрен."}[verb]
    elif verb == "row":
        state["selected"] = value
        state["note"] = f"Выбран товар «{PRODUCTS[value][0]}». В чеке {state['counts'][value]} шт."
    elif verb in ("plus", "minus", "inc", "dec"):
        if verb in ("inc", "dec"):
            state["selected"] = value
        item = state["selected"]
        state["counts"][item] += 1 if verb in ("plus", "inc") else -1
        confirmed = "Администратор подтвердил изменение. " if state["called"] else ""
        state["note"] = f"{confirmed}{PRODUCTS[item][0]} — {state['counts'][item]} шт. в чеке."
    elif verb == "escalate":
        state["called"] = True
        state["note"] = "Администратор подошёл для подтверждения. Укажите товар и нужное изменение количества."
    elif verb == "pay":
        state["outcome"] = _finish_cashier(state)
    elif verb == "reselect":
        state.update(selected=None, qty=None, procedure=None, note="")
    elif verb == "qty":
        state["qty"] = int(value)
        state["note"] = f"К рассмотрению: {PRODUCTS[state['selected']][0]}, {value} шт."
    elif verb == "procedure":
        state["procedure"] = value
        state["note"] = f"{PRODUCTS[state['selected']][0]}, {state['qty']} шт. Выбрано: {PROCEDURES[value].lower()}."
    elif verb == "say":
        state["outcome"] = _finish_admin(state, value)
