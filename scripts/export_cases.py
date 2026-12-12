"""Generate demo scenario data and admin decisions from the same cases as the server."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import cases


def admin_decisions(stage):
    """Outcomes depend on the selected row, quantity, procedure, evidence and reply."""
    scenario = cases.ADMIN[stage]
    outcomes = []
    decisions = {}
    choices = {}
    for item, quantity in scenario["receipt"].items():
        for number in range(1, quantity + 1):
            options = cases.admin_choices(item, number)
            choices[f"{item}/{number}"] = options
            for procedure in options["procedure"]:
                for checked in (False, True):
                    for reply in options["say"]:
                        state = cases.start("admin", stage)
                        state.update(selected=item, qty=number, procedure=procedure,
                                     seen=["bag", "counter"] if checked else [])
                        outcome = cases._finish_admin(state, reply)
                        if outcome not in outcomes:
                            outcomes.append(outcome)
                        key = f"{item}/{number}/{procedure}/{int(checked)}/{reply}"
                        decisions[key] = outcomes.index(outcome)
    return dict(decisions=decisions, outcomes=outcomes, choices=choices)


def case_data(role, stage):
    state = cases.start(role, stage)
    scenario = cases._case(state)
    evidence = {}
    for step in (["inspect", "ask"] if role == "cashier" else ["bag", "counter"]):
        inspected = cases.start(role, stage)
        cases.act(inspected, step)
        evidence[step] = dict(fact=cases.view(inspected)["evidence"][0], note=inspected["note"])
    record = dict(scenario=scenario, initial=state, evidence=evidence)
    if role == "admin":
        record.update(admin_decisions(stage))
    elif "legacyBasket" in scenario:
        legacy = {key: value for key, value in state.items() if key != "remaining"}
        legacy["seen"] = list(evidence)
        record["legacyEvidence"] = dict(zip(evidence, cases.view(legacy)["evidence"]))
    if stage == 0:
        record["hintStart"] = cases._hint(state)
        state_checked = {**state, "seen": list(evidence)}
        if role == "cashier":
            state_checked["remaining"] = {}
            state_checked["counts"] = {"rice": 2}
            record["hintLegacy"] = cases._hint({"role": role, "stage": stage, "seen": [], "counts": {"rice": 2}})
            record["hintCorrect"] = cases._hint({**state_checked, "counts": scenario["basket"]})
        record["hintChecked"] = cases._hint(state_checked)
    return record


def main():
    data = dict(products=cases.PRODUCTS)
    for role in ["cashier", "admin"]:
        data[role] = [case_data(role, stage) for stage in range(3)]
    print("// Generated from cases.py by scripts/export_cases.py.")
    print("window.checkoutCases = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";")


if __name__ == "__main__":
    main()
