"""Store a learner's active simulation and its assessment history together."""
import hashlib
import json
import secrets
import sqlite3

import cases

ROLES = ("cashier", "admin")
CASE_VERSION = "wireframe-1"


class RequestError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def token_hash(token):
    return hashlib.sha256(token.encode()).hexdigest()


def connect(path):
    db = sqlite3.connect(path, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    return db


def initialize(db):
    db.executescript("""
        PRAGMA journal_mode=WAL;
        CREATE TABLE IF NOT EXISTS learners(
            id INTEGER PRIMARY KEY,
            code TEXT UNIQUE NOT NULL,
            session TEXT UNIQUE NOT NULL,
            role TEXT NOT NULL,
            screen TEXT NOT NULL,
            current_attempt INTEGER,
            revision INTEGER NOT NULL DEFAULT 0,
            survey TEXT
        );
        CREATE TABLE IF NOT EXISTS attempts(
            id INTEGER PRIMARY KEY,
            learner INTEGER NOT NULL REFERENCES learners(id),
            stage INTEGER NOT NULL,
            number INTEGER NOT NULL,
            title TEXT NOT NULL,
            case_version TEXT NOT NULL,
            state TEXT NOT NULL,
            success INTEGER,
            hint INTEGER NOT NULL DEFAULT 0,
            UNIQUE(learner, stage, number)
        );
        CREATE TABLE IF NOT EXISTS events(
            id INTEGER PRIMARY KEY,
            attempt INTEGER NOT NULL REFERENCES attempts(id),
            time TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
            action TEXT NOT NULL,
            label TEXT NOT NULL,
            outcome INTEGER
        );
        CREATE INDEX IF NOT EXISTS event_attempt ON events(attempt,id);
        CREATE TABLE IF NOT EXISTS staff_sessions(
            token TEXT PRIMARY KEY,
            account TEXT NOT NULL,
            expires INTEGER NOT NULL
        );
    """)


def lookup(db, token):
    return db.execute("SELECT * FROM learners WHERE session=?", (token_hash(token),)).fetchone()


def open_attempt(db, learner_id, role, stage):
    state = cases.start(role, stage)
    title = cases.view(state)["title"]
    number = db.execute("SELECT COALESCE(MAX(number),0)+1 FROM attempts WHERE learner=? AND stage=?",
                        (learner_id, stage)).fetchone()[0]
    attempt = db.execute("""INSERT INTO attempts(learner,stage,number,title,case_version,state)
                            VALUES (?,?,?,?,?,?)""",
                         (learner_id, stage, number, title, CASE_VERSION, json.dumps(state))).lastrowid
    db.execute("UPDATE learners SET current_attempt=?, screen='case', revision=revision+1 WHERE id=?",
               (attempt, learner_id))
    db.execute("INSERT INTO events(attempt,action,label) VALUES (?,'start','Начало попытки')", (attempt,))


def state_view(db, learner):
    result = dict(screen="welcome", role=None, stage=None, attemptNo=None, participantCode=None,
                  case=None, summary=[], surveySent=False, revision=0)
    if learner is None:
        return result
    current = db.execute("SELECT * FROM attempts WHERE id=?", (learner["current_attempt"],)).fetchone()
    result.update(screen=learner["screen"], role=learner["role"], stage=current["stage"],
                  attemptNo=current["number"], participantCode=learner["code"],
                  surveySent=learner["survey"] is not None, revision=learner["revision"])
    if learner["screen"] in ("review", "case"):
        result["case"] = cases.view(json.loads(current["state"]))
    rows = db.execute("""SELECT stage,title,success FROM attempts WHERE learner=? AND stage>0
                         ORDER BY stage,number""", (learner["id"],))
    for row in rows:
        stage = row["stage"]
        success = bool(row["success"]) if row["success"] is not None else None
        if not result["summary"] or result["summary"][-1]["stage"] != stage:
            result["summary"].append(dict(stage=stage, title=row["title"], firstSuccess=success,
                                          attempts=0, lastSuccess=None))
        result["summary"][-1]["lastSuccess"] = success
        result["summary"][-1]["attempts"] += 1
    return result


def start(db, learner, role):
    if role not in ROLES:
        raise RequestError(400, "Выберите роль сотрудника.")
    if learner:
        if learner["role"] != role:
            raise RequestError(409, "Сначала завершите текущее прохождение.")
        return None
    token = secrets.token_urlsafe(32)
    learner_id = db.execute("""INSERT INTO learners(code,session,role,screen) VALUES (?,?,?,'case')""",
                            ("У-" + secrets.token_hex(4).upper(), token_hash(token), role)).lastrowid
    open_attempt(db, learner_id, role, 0)
    return token


def update(db, learner, route, payload):
    if learner is None:
        raise RequestError(409, "Сначала выберите роль.")
    if "revision" in payload and payload["revision"] != learner["revision"]:
        raise RequestError(409, "Этот экран уже изменился. Обновите его.")
    screen = learner["screen"]
    current = db.execute("SELECT * FROM attempts WHERE id=?", (learner["current_attempt"],)).fetchone()
    learner_id = learner["id"]
    if route == "survey":
        if screen != "finish":
            raise RequestError(409, "Опрос доступен после контрольных кейсов.")
        answer = payload.get("text")
        if not isinstance(answer, str) or not 1 <= len(answer.strip()) <= 2000:
            raise RequestError(400, "Введите ответ длиной от 1 до 2 000 символов.")
        if learner["survey"] is None:
            db.execute("UPDATE learners SET survey=?, revision=revision+1 WHERE id=?", (answer.strip(), learner_id))
        return
    if route in ("retry", "next"):
        if screen != "review":
            raise RequestError(409, "Сначала завершите текущую попытку.")
        stage = current["stage"] + int(route == "next")
        if stage == 3:
            db.execute("UPDATE learners SET screen='finish', revision=revision+1 WHERE id=?", (learner_id,))
        else:
            open_attempt(db, learner_id, learner["role"], stage)
        return
    if screen != "case":
        raise RequestError(409, "Эта попытка уже завершена.")
    state = json.loads(current["state"])
    action = payload.get("id")
    available = {item["id"]: item["label"] for item in cases.view(state)["actions"]}
    if not isinstance(action, str) or action not in available:
        raise RequestError(400, "Такое действие сейчас недоступно.")
    try:
        cases.act(state, action)
    except ValueError as exc:
        raise RequestError(400, str(exc)) from exc
    snapshot = cases.view(state)
    outcome = snapshot.get("outcome")
    success = int(outcome["success"]) if outcome is not None else None
    db.execute("UPDATE attempts SET state=?, success=?, hint=? WHERE id=?",
               (json.dumps(state), success, int(snapshot["hintUsed"]), current["id"]))
    db.execute("INSERT INTO events(attempt,action,label,outcome) VALUES (?,?,?,?)",
               (current["id"], action, available[action], success))
    db.execute("UPDATE learners SET screen=?,revision=revision+1 WHERE id=?",
               ("review" if outcome is not None else "case", learner_id))


def report(db, account):
    rows = db.execute("""SELECT l.code,l.role,a.stage,a.number AS attemptNo,a.title,a.success,
                                a.hint AS hintUsed,a.case_version AS caseVersion,
                                (SELECT e.label FROM events e WHERE e.attempt=a.id ORDER BY e.id DESC LIMIT 1) AS lastStep
                         FROM attempts a JOIN learners l ON l.id=a.learner ORDER BY a.id DESC""")
    attempts = []
    subjects = {role: {} for role in ROLES}
    counts = {}
    for row in rows:
        item = dict(row)
        role, stage = item["role"], item["stage"]
        success = item["success"] = bool(item["success"]) if item["success"] is not None else None
        item["hintUsed"] = bool(item["hintUsed"])
        attempts.append(item)
        if stage == 0:
            continue
        if item["attemptNo"] == 1:
            subjects[role].setdefault(item["code"], {})[stage] = success
        key = (role, stage)
        if key not in counts:
            counts[key] = dict(role=role, stage=stage, title=item["title"], attempts=0, errors=0)
        counts[key]["attempts"] += 1
        counts[key]["errors"] += int(success is False)
    roles = []
    for role, people in subjects.items():
        started = len(people)
        passed = sum(person.get(1) is True and person.get(2) is True for person in people.values())
        unfinished = sum(person.get(1) is None or person.get(2) is None for person in people.values())
        roles.append(dict(role=role, started=started, passed=passed, unfinished=unfinished,
                          percent=round(100 * passed / started) if started else 0))
    surveys = [dict(row) for row in db.execute("SELECT code,survey AS text FROM learners WHERE survey IS NOT NULL ORDER BY id DESC")]
    events = []
    for row in db.execute("""SELECT l.code,l.role,a.stage,a.number AS attemptNo,e.label AS choice,
                                    e.time,e.outcome,ROW_NUMBER() OVER (PARTITION BY a.id ORDER BY e.id) AS step
                             FROM events e JOIN attempts a ON a.id=e.attempt JOIN learners l ON l.id=a.learner
                             ORDER BY e.id DESC LIMIT 100"""):
        event = dict(row)
        if event["outcome"] is not None:
            event["outcome"] = bool(event["outcome"])
        events.append(event)
    return dict(account=account, roles=roles, cases=[counts[k] for k in sorted(counts)],
                attempts=attempts, surveys=surveys, events=events)
