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
         success="Пачка риса одна. Вы успели убрать лишнюю до оплаты, и возврат не понадобился.",
         basket={"rice": 1}, anomalies={"rice": 2}),
    dict(title="Хлеб и кофе", quote="Кофе взял про запас. Картой можно?",
         success="В чеке остались обе пачки кофе и хлеб. За третью пачку не придётся возвращать 340 ₽.",
         basket={"coffee": 2, "bread": 1}, anomalies={"coffee": 2}, legacyBasket={"coffee": 1, "bread": 1}),
    dict(title="Утренняя покупка", quote="Всё на ленте. Сколько с меня?",
         success="Молоко попало в чек со второго раза. Оба йогурта тоже на месте. Не пришлось просить покупателя доплатить.",
         basket={"yogurt": 2, "milk": 1}, anomalies={"milk": 0}),
]

ADMIN = [
    dict(title="Сколько стоил чай?", quote="Я брала одну пачку чая. Посмотрите, пожалуйста, мой чек.",
         receipt={"tea": 2}, bag={"tea": 1}, counter={}, item="tea", procedure="refund"),
    dict(title="Сколько стоят сок и печенье?", quote="У меня всего бутылка сока и печенье. Откуда такая сумма?",
         receipt={"juice": 2, "cookies": 1}, bag={"juice": 1, "cookies": 1}, counter={},
         item="juice", procedure="refund"),
    dict(title="В пакете один товар", quote="В чеке два товара. Почему в пакете только один?",
         receipt={"napkins": 1, "soap": 1}, bag={"napkins": 1}, counter={"soap": 1},
         item="soap", procedure="hand"),
]

def admin_choices(item, qty):
    label, price = PRODUCTS[item]
    amount = price * qty
    return {
        "procedure": {
            "refund": f"Вернуть {amount} ₽",
            "hand": "Передать товар с прилавка",
            "charge": f"Списать ещё {amount} ₽",
        },
        "say": {
            "hand": f"«{label} уже в чеке. Забирайте, доплачивать не нужно»",
            "refund": f"«За {label.lower()} с вас взяли лишнее. Верну вам {amount} ₽»",
            "charge": f"«За {label.lower()} нужно доплатить {amount} ₽»",
        },
    }


def start(role, stage):
    if role not in ("cashier", "admin") or type(stage) is not int or stage not in (0, 1, 2):
        raise ValueError("Такой покупки нет. Откройте тренажёр и выберите роль.")
    case = (CASHIER if role == "cashier" else ADMIN)[stage]
    state = {
        "role": role, "stage": stage,
        "seen": [], "selected": None, "qty": None, "procedure": None,
        "called": False, "hintUsed": False, "note": "", "outcome": None,
    }
    if role == "cashier":
        state.update(counts=dict.fromkeys(case["basket"], 0), remaining=dict(case["basket"]),
                     anomalies=dict(case.get("anomalies", {})), scanResult=None)
    else:
        state["counts"] = dict(case["receipt"])
    return state


def _case(state):
    return (CASHIER if state["role"] == "cashier" else ADMIN)[state["stage"]]


def _basket(state):
    case = _case(state)
    # Open attempts predating the belt had one pack of coffee and a prefilled receipt.
    if "remaining" not in state and "legacyBasket" in case:
        return case["legacyBasket"]
    return case["basket"]


def _remaining(state):
    if "remaining" in state:
        return state["remaining"]
    return {item: qty for item, qty in _basket(state).items() if not state["counts"].get(item)}


def _rows(counts):
    return [{"id": item, "label": PRODUCTS[item][0], "qty": qty, "price": PRODUCTS[item][1]}
            for item, qty in counts.items() if qty > 0]


def _scan_quantity(state, item):
    # A configured fault occurs once, on the last physical unit of this product.
    if state.get("remaining", {}).get(item) == 1:
        return state["anomalies"].get(item, 1)
    return 1


def _total(counts):
    return sum(PRODUCTS[key][1] * qty for key, qty in counts.items())


def _inventory(counts):
    return ", ".join(f"{PRODUCTS[key][0]} — {qty} шт." for key, qty in counts.items() if qty)


def _action(key, label, group):
    return {"id": key, "label": label, "group": group}


def _cash_actions(state):
    actions = []
    for item, remaining in _remaining(state).items():
        if remaining and state["counts"][item] + _scan_quantity(state, item) <= 99:
            actions.append(_action("scan:" + item, "Сканировать · " + PRODUCTS[item][0], "Сканер"))
    for key, label in (("inspect", "Пересчитать товары"), ("ask", "Уточнить количество у покупателя")):
        if key not in state["seen"]:
            actions.append(_action(key, label, "Сверка покупки"))
    for item, qty in state["counts"].items():
        can_adjust = qty or ("remaining" not in state and (state["seen"] or state["selected"] == item))
        if can_adjust:
            label = PRODUCTS[item][0] if qty else f"{PRODUCTS[item][0]} · сканировать"
            actions.append(_action("row:" + item, label, "Выбрать товар"))
        if qty:
            actions.append(_action("dec:" + item, f"Убрать 1 шт. · {PRODUCTS[item][0]}", "Количество"))
        if qty < 99 and can_adjust:
            actions.append(_action("inc:" + item, f"Добавить 1 шт. · {PRODUCTS[item][0]}", "Количество"))
    selected = state["selected"]
    if selected:
        qty = state["counts"][selected]
        group = f"{PRODUCTS[selected][0]} · {qty} шт. в чеке"
        if qty:
            actions.append(_action("minus", "Убрать 1 шт.", group))
        if qty < 99 and (qty or "remaining" not in state):
            actions.append(_action("plus", "Добавить 1 шт.", group))
    if not state["called"]:
        actions.append(_action("escalate", "Позвать администратора", "На кассе"))
    if any(state["counts"].values()):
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
    else:
        step = "say" if state["procedure"] else "procedure"
        question = "Что скажете покупателю?" if step == "say" else "Что сделаете на кассе?"
        for key, label in admin_choices(item, state["qty"])[step].items():
            actions.append(_action(step + ":" + key, label, question))
    actions.append(_action("reselect", "Выбрать другой товар", "Строка чека"))
    return actions


def view(state):
    case = _case(state)
    cashier = state["role"] == "cashier"
    evidence = []
    for key in state["seen"]:
        if key == "inspect":
            label, detail = "В покупке", _inventory(_basket(state))
        elif key == "ask":
            label, detail = "Со слов покупателя", _inventory(_basket(state))
        elif key == "bag":
            label, detail = "В пакете", _inventory(case["bag"])
        else:
            label = "На прилавке"
            detail = _inventory(case["counter"]) or "Товаров этого покупателя не осталось."
        fact = {"id": key, "label": label, "text": detail}
        if not cashier:
            fact["items"] = _rows(case[key])
        evidence.append(fact)
    if state["outcome"]:
        actions = []
    else:
        actions = _cash_actions(state) if cashier else _admin_actions(state)
        if state["stage"] == 0:
            actions.append(_action("hint", "Посмотреть подсказку", "Тренировка"))
    return {
        "title": case["title"], "quote": case["quote"],
        "receiptTitle": "Открытый чек" if cashier else "Оплаченный чек",
        "receipt": _rows(state["counts"]), "total": _total(state["counts"]), "evidence": evidence,
        "belt": _rows(_remaining(state)) if cashier else [],
        "basket": _rows(_basket(state)) if cashier else [],
        "scanResult": state.get("scanResult"), "selectedQty": state["qty"], "procedure": state["procedure"],
        "actions": actions, "selectedRow": state["selected"], "note": state["note"], "hintUsed": state["hintUsed"],
        "outcome": state["outcome"], "canUndo": bool(state.get("_undo")) and not state["outcome"],
    }


def _hint(state):
    if state["role"] == "cashier":
        if any(_remaining(state).values()):
            return "Нажмите на рис или перетащите пачку на сканер. Сверьте количество в чеке."
        if "remaining" not in state and not state["seen"]:
            return "Пересчитайте пачки или уточните количество у покупателя. Затем проверьте чек."
        if state["counts"] != _basket(state):
            return "Пачка одна. Нажмите «−» в строке с рисом, пока в чеке не останется одна пачка."
        return "Одна пачка стоит 90 ₽. В чеке тоже одна. Теперь можно принять оплату."
    if set(state["seen"]) != {"bag", "counter"}:
        return "Сколько пачек чая в пакете? Посмотрите, не осталось ли ещё одной на прилавке, и сверьтесь с чеком."
    return "В пакете одна пачка чая, в чеке две. Выберите чай и верните деньги за одну пачку. Скажите покупателю, за что вернёте деньги."


def _finish_cashier(state):
    basket = _basket(state)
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
    elif any(_remaining(state).values()):
        return {"success": False, "title": "На ленте остался товар",
                "text": "Сумма совпала, но часть товаров ещё на ленте. Проведите каждый через сканер и сверьте чек."}
    elif "remaining" not in state and not state["seen"]:
        return {"success": False, "title": "Сумма совпала без проверки",
                "text": f"Покупатель заплатил {charged} ₽. Перед оплатой пересчитайте товары или уточните количество у покупателя."}
    else:
        detail = _case(state)["success"] if "remaining" in state else "Вы сверили товары до оплаты."
        return {"success": True, "title": "Чек совпал с покупкой",
                "text": f"{detail} К оплате — {charged} ₽."}

    differences = [
        f"«{PRODUCTS[item][0]}» — по чеку {state['counts'].get(item, 0)} шт., в покупке {basket.get(item, 0)} шт."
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
        state.pop("scanResult", None)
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
        before = {key: deepcopy(value) for key, value in state.items() if key != "_undo"}
        state.setdefault("_undo", []).append(before)
    if "scanResult" in state:
        state["scanResult"] = None
    if verb == "hint":
        state["hintUsed"] = True
        state["note"] = _hint(state)
    elif verb in ("inspect", "ask", "bag", "counter"):
        state["seen"].append(verb)
        state["note"] = {"inspect": "Вы пересчитали товары.", "ask": "Покупатель назвал количество.",
                         "bag": "Вы проверили пакет.", "counter": "Вы осмотрели прилавок."}[verb]
    elif verb == "scan":
        added = _scan_quantity(state, value)
        if added != 1:
            del state["anomalies"][value]
        if added:
            if "remaining" in state:
                state["remaining"][value] -= 1
            state["counts"][value] += added
        qty = state["counts"][value]
        label = PRODUCTS[value][0]
        state["scanResult"] = dict(id=value, label=label, status="read" if added else "miss",
                                   added=added, qty=qty)
        state["note"] = f"{label} — {qty} шт. в чеке." if added else f"Сканер не считал штрихкод. {label} осталось на ленте."
    elif verb == "row":
        state["selected"] = value
        state["note"] = f"Вы выбрали строку «{PRODUCTS[value][0]}». В чеке {state['counts'][value]} шт."
    elif verb in ("plus", "minus", "inc", "dec"):
        if verb in ("inc", "dec"):
            state["selected"] = value
        item = state["selected"]
        state["counts"][item] += 1 if verb in ("plus", "inc") else -1
        if "remaining" in state and not state["counts"][item]:
            state["remaining"][item] = _basket(state)[item]
            state["selected"] = None
            state["note"] = f"Строка «{PRODUCTS[item][0]}» удалена. Товар снова на ленте."
            return
        confirmed = "Администратор подтвердил изменение. " if state["called"] else ""
        state["note"] = f"{confirmed}{PRODUCTS[item][0]} — {state['counts'][item]} шт. в чеке."
    elif verb == "escalate":
        state["called"] = True
        state["note"] = "Администратор у кассы."
    elif verb == "pay":
        state["outcome"] = _finish_cashier(state)
    elif verb == "reselect":
        state.update(selected=None, qty=None, procedure=None, note="")
    elif verb == "qty":
        state["qty"] = int(value)
        state["note"] = f"Вы выбрали {value} шт. по строке «{PRODUCTS[state['selected']][0]}»."
    elif verb == "procedure":
        state["procedure"] = value
        state["note"] = admin_choices(state["selected"], state["qty"])["procedure"][value]
    elif verb == "say":
        state["outcome"] = _finish_admin(state, value)
