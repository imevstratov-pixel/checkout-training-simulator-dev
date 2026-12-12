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
    for item, quantity in scenario["receipt"].items():
        for number in range(1, quantity + 1):
            for procedure in cases.PROCEDURES:
                for checked in (False, True):
                    for reply in cases.REPLIES:
                        state = cases.start("admin", stage)
                        state.update(selected=item, qty=number, procedure=procedure,
                                     seen=["bag", "counter"] if checked else [])
                        outcome = cases._finish_admin(state, reply)
                        if outcome not in outcomes:
                            outcomes.append(outcome)
                        key = f"{item}/{number}/{procedure}/{int(checked)}/{reply}"
                        decisions[key] = outcomes.index(outcome)
    return dict(decisions=decisions, outcomes=outcomes)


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
    if stage == 0:
        record["hintStart"] = cases._hint(state)
        state_checked = {**state, "seen": list(evidence)}
        record["hintChecked"] = cases._hint(state_checked)
        if role == "cashier":
            record["hintCorrect"] = cases._hint({**state_checked, "counts": scenario["basket"]})
    return record


def main():
    data = dict(products=cases.PRODUCTS, procedures=cases.PROCEDURES, replies=cases.REPLIES)
    for role in ["cashier", "admin"]:
        data[role] = [case_data(role, stage) for stage in range(3)]
    print("// Generated from cases.py by scripts/export_cases.py.")
    print("window.checkoutCases = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";")


if __name__ == "__main__":
    main()
