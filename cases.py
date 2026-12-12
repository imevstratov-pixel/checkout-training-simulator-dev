"""Учебные покупки. Клиент получает только доступные ему сведения и действия."""
from copy import deepcopy

PRODUCTS = {
    "rice": ("Рис", 90), "coffee": ("Кофе", 340), "bread": ("Хлеб", 54),
    "yogurt": ("Йогурт", 49), "milk": ("Молоко", 82), "tea": ("Чай", 120),
    "juice": ("Сок", 110), "cookies": ("Печенье", 75),
    "soap": ("Мыло", 69), "napkins": ("Салфетки", 45),
}

CASHIER = [
    dict(title="Покупатель спешит", quote="Я спешу. Уже можно приложить карту?",
         receipt={"rice": 2}, basket={"rice": 1}),
    dict(title="Хлеб и кофе", quote="У меня хлеб и кофе. Картой можно?",
         receipt={"coffee": 2, "bread": 1}, basket={"coffee": 1, "bread": 1}),
    dict(title="Утренняя покупка", quote="Я всё выложила. Сколько с меня?",
         receipt={"yogurt": 2, "milk": 0}, basket={"yogurt": 2, "milk": 1}),
]

ADMIN = [
    dict(title="Сколько стоил чай?", quote="Я брала одну пачку чая. Посмотрите, пожалуйста, мой чек.",
         receipt={"tea": 2}, bag={"tea": 1}, counter={}, item="tea", procedure="refund"),
    dict(title="Сколько стоят сок и печенье?", quote="У меня всего бутылка сока и печенье. Откуда такая сумма?",
         receipt={"juice": 2, "cookies": 1}, bag={"juice": 1, "cookies": 1}, counter={},
         item="juice", procedure="refund"),
    dict(title="В пакете один товар", quote="Я заплатил за два товара. Почему в пакете только один?",
         receipt={"napkins": 1, "soap": 1}, bag={"napkins": 1}, counter={"soap": 1},
         item="soap", procedure="hand"),
]

PROCEDURES = {
    "refund": "Вернуть деньги",
    "hand": "Отдать товар с прилавка",
    "charge": "Взять оплату ещё раз",
}
REPLIES = {
    "hand": "«Вот ваш товар. Вы уже за него заплатили»",
    "refund": "«За этот товар с вас взяли лишнее. Я верну разницу»",
    "charge": "«Чтобы забрать товар, оплатите его ещё раз»",
}


def start(role, stage):
    if role not in ("cashier", "admin") or type(stage) is not int or stage not in (0, 1, 2):
        raise ValueError("Такой покупки нет. Откройте тренажёр и выберите роль.")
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
    for key, label in (("inspect", "Пересчитать товары"), ("ask", "Уточнить количество у покупателя")):
        if key not in state["seen"]:
            actions.append(_action(key, label, "Сверка покупки"))
    for item, qty in state["counts"].items():
        if qty or state["seen"]:
            label = PRODUCTS[item][0] if qty else f"{PRODUCTS[item][0]} · сканировать"
            actions.append(_action("row:" + item, label, "Выбрать товар"))
        if qty:
            actions.append(_action("dec:" + item, f"Убрать 1 шт. · {PRODUCTS[item][0]}", "Количество"))
        if qty < 99 and (qty or state["seen"] or state["selected"] == item):
            actions.append(_action("inc:" + item, f"Добавить 1 шт. · {PRODUCTS[item][0]}", "Количество"))
    selected = state["selected"]
    if selected:
        qty = state["counts"][selected]
        group = f"{PRODUCTS[selected][0]} · {qty} шт. в чеке"
        if qty:
            actions.append(_action("minus", "Убрать 1 шт.", group))
        if qty < 99:
            actions.append(_action("plus", "Добавить 1 шт.", group))
    if not state["called"]:
        actions.append(_action("escalate", "Позвать администратора", "На кассе"))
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
            actions.append(_action("procedure:" + key, label, "Что сделаете на кассе?"))
    else:
        for key, label in REPLIES.items():
            actions.append(_action("say:" + key, label, "Что скажете покупателю?"))
    actions.append(_action("reselect", "Выбрать другой товар", "Строка чека"))
    return actions


def view(state):
    case = _case(state)
    cashier = state["role"] == "cashier"
    evidence = []
    for key in state["seen"]:
        if key == "inspect":
            label, detail = "На прилавке", _inventory(case["basket"])
        elif key == "ask":
            label, detail = "Со слов покупателя", _inventory(case["basket"])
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
            actions.append(_action("hint", "Посмотреть подсказку", "Тренировка"))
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
            return "Пересчитайте пачки или спросите покупателя, сколько он взял. Затем проверьте количество в чеке."
        if state["counts"] != _case(state)["basket"]:
            return "На прилавке одна пачка риса. Кнопками «−» и «+» оставьте в чеке одну пачку."
        return "Одна пачка стоит 90 ₽. В чеке тоже одна. Теперь можно принять оплату."
    if set(state["seen"]) != {"bag", "counter"}:
        return "Сколько пачек чая в пакете? Посмотрите, не осталось ли ещё одной на прилавке, и сверьтесь с чеком."
    return "В пакете одна пачка чая, в чеке две. Выберите чай и верните деньги за одну пачку. Скажите покупателю, за что вернёте деньги."


def _finish_cashier(state):
    basket = _case(state)["basket"]
    charged, expected = _total(state["counts"]), _total(basket)
    excess = charged - expected
    if excess > 0:
        title = "Покупатель переплатил"
        text = f"Покупатель заплатил {charged} ₽. Покупка стоила {expected} ₽. Переплата — {excess} ₽."
    elif excess < 0:
        title = "Часть покупки не попала в чек"
        text = f"Чек на {charged} ₽. Покупка стоила {expected} ₽. Осталось оплатить {abs(excess)} ₽."
    elif state["counts"] != basket:
        title = "Сумма совпала, товары в чеке отличаются"
        text = f"Итого {expected} ₽. Проверьте каждую строку чека."
    elif not state["seen"]:
        return {"success": False, "title": "Сумма совпала без проверки",
                "text": f"Покупатель заплатил {charged} ₽. Перед оплатой пересчитайте товары или уточните количество у покупателя."}
    else:
        return {"success": True, "title": "Чек совпал с покупкой",
                "text": f"Вы сверили товары до оплаты. Покупатель заплатил ровно {charged} ₽."}

    differences = [
        f"«{PRODUCTS[item][0]}» — по чеку {state['counts'].get(item, 0)} шт., на прилавке {basket.get(item, 0)} шт."
        for item in dict.fromkeys([*state["counts"], *basket])
        if state["counts"].get(item, 0) != basket.get(item, 0)
    ]
    return {"success": False, "title": title, "text": " ".join([text, *differences])}


def _finish_admin(state, reply):
    case = _case(state)
    item, qty, procedure = state["selected"], state["qty"], state["procedure"]
    amount = PRODUCTS[item][1] * qty
    target = case["item"]
    if (item, qty, procedure) != (target, 1, case["procedure"]):
        if procedure == "charge":
            title, effect = "Покупатель заплатил дважды", f"Покупатель снова заплатил за товар — ещё {amount} ₽."
        elif procedure == "refund":
            title, effect = "Возврат не совпал с покупкой", f"Вы вернули {amount} ₽ по строке «{PRODUCTS[item][0]}» за {qty} шт."
        else:
            title, effect = "Вы выбрали выдачу товара", f"Вы собирались отдать товар по строке «{PRODUCTS[item][0]}», {qty} шт."
        if case["procedure"] == "refund":
            needed = (f"В строке «{PRODUCTS[target][0]}» — {case['receipt'][target]} шт., в пакете — {case['bag'][target]} шт. "
                      f"Вернуть нужно {PRODUCTS[target][1]} ₽.")
        else:
            needed = "Покупатель уже заплатил за мыло. Оно осталось на прилавке — его можно отдать."
        return {"success": False, "title": title, "text": effect + " " + needed}
    if set(state["seen"]) != {"bag", "counter"}:
        return {"success": False, "title": "Осталось сверить покупку",
                "text": "Вы выбрали верное действие. Перед решением сверьте чек с пакетом и посмотрите, что осталось на прилавке."}
    if reply != procedure:
        explanation = (f"Вы выбрали возврат. Объясните, за что вернёте {amount} ₽." if procedure == "refund" else
                       "Вы решили отдать мыло. Скажите, что оно уже оплачено и его можно забрать.")
        return {"success": False, "title": "Покупатель услышал другое", "text": explanation}
    if procedure == "hand":
        return {"success": True, "title": "Покупатель забрал мыло",
                "text": "Мыло осталось на прилавке. Вы нашли его по чеку и отдали покупателю. Доплата — 0 ₽."}
    return {"success": True, "title": "Вы вернули переплату",
            "text": f"Товар из строки «{PRODUCTS[item][0]}» пробили дважды. Вы сверили чек и вернули {amount} ₽."}


def act(state, action_id):
    if action_id == "undo":
        if state["outcome"] or not state.get("_undo"):
            raise ValueError("В этой покупке пока нечего отменять.")
        used_hint = state["hintUsed"]
        previous = state["_undo"].pop()
        state.update(previous)
        state["hintUsed"] = state["hintUsed"] or used_hint
        return
    available = {action["id"] for action in view(state)["actions"]}
    if not isinstance(action_id, str) or action_id not in available:
        raise ValueError("Выберите одно из действий на экране.")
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
        state["note"] = {"inspect": "Вы пересчитали товары.", "ask": "Покупатель назвал количество.",
                         "bag": "Вы проверили пакет.", "counter": "Вы осмотрели прилавок."}[verb]
    elif verb == "row":
        state["selected"] = value
        state["note"] = f"Вы выбрали строку «{PRODUCTS[value][0]}». В чеке {state['counts'][value]} шт."
    elif verb in ("plus", "minus", "inc", "dec"):
        if verb in ("inc", "dec"):
            state["selected"] = value
        item = state["selected"]
        state["counts"][item] += 1 if verb in ("plus", "inc") else -1
        confirmed = "Администратор подтвердил изменение. " if state["called"] else ""
        state["note"] = f"{confirmed}{PRODUCTS[item][0]} — {state['counts'][item]} шт. в чеке."
    elif verb == "escalate":
        state["called"] = True
        state["note"] = "Администратор у кассы. Измените количество кнопками «−» и «+»."
    elif verb == "pay":
        state["outcome"] = _finish_cashier(state)
    elif verb == "reselect":
        state.update(selected=None, qty=None, procedure=None, note="")
    elif verb == "qty":
        state["qty"] = int(value)
        state["note"] = f"Вы выбрали {value} шт. по строке «{PRODUCTS[state['selected']][0]}»."
    elif verb == "procedure":
        state["procedure"] = value
        state["note"] = f"Вы решили {PROCEDURES[value].lower()}. Строка «{PRODUCTS[state['selected']][0]}», {state['qty']} шт."
    elif verb == "say":
        state["outcome"] = _finish_admin(state, value)
