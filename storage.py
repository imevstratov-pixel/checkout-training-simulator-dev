"""Store a learner's active simulation and its assessment history together."""
import hashlib
import json
import re
import secrets
import sqlite3

import cases

ROLES = ("cashier", "admin")
CASE_VERSION = "simulator-2"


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
        CREATE TABLE IF NOT EXISTS module_ratings(
            learner INTEGER NOT NULL REFERENCES learners(id),
            stage INTEGER NOT NULL CHECK(stage BETWEEN 0 AND 2),
            score INTEGER NOT NULL CHECK(score BETWEEN 1 AND 5),
            PRIMARY KEY(learner, stage)
        );
        CREATE TABLE IF NOT EXISTS course_ratings(
            learner INTEGER PRIMARY KEY REFERENCES learners(id),
            nps INTEGER CHECK(nps BETWEEN 0 AND 10),
            voice_seconds INTEGER NOT NULL DEFAULT 0 CHECK(voice_seconds BETWEEN 0 AND 60)
        );
        CREATE TABLE IF NOT EXISTS staff_sessions(
            token TEXT PRIMARY KEY,
            account TEXT NOT NULL,
            expires INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS practice_attempts(
            id TEXT PRIMARY KEY,
            mission TEXT NOT NULL,
            success INTEGER NOT NULL,
            hint INTEGER NOT NULL,
            finished TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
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
                  case=None, summary=[], moduleRatings={}, surveySent=False, revision=0)
    if learner is None:
        return result
    current = db.execute("SELECT * FROM attempts WHERE id=?", (learner["current_attempt"],)).fetchone()
    result.update(screen=learner["screen"], role=learner["role"], stage=current["stage"],
                  attemptNo=current["number"], participantCode=learner["code"],
                  surveySent=learner["survey"] is not None, revision=learner["revision"])
    result["moduleRatings"] = {
        str(row["stage"]): row["score"] for row in
        db.execute("SELECT stage,score FROM module_ratings WHERE learner=?", (learner["id"],))
    }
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
        raise RequestError(400, "Выберите роль — кассир или администратор.")
    if learner:
        if learner["role"] != role:
            raise RequestError(409, "Вы уже проходите обучение в другой роли. Вернитесь к текущему шагу.")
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
        raise RequestError(409, "Данные изменились. Обновите страницу и повторите действие.")
    screen = learner["screen"]
    current = db.execute("SELECT * FROM attempts WHERE id=?", (learner["current_attempt"],)).fetchone()
    learner_id = learner["id"]
    if route == "module-rating":
        if screen != "review":
            raise RequestError(409, "Оценить покупку можно на экране разбора.")
        score = payload.get("score")
        if type(score) is not int or not 1 <= score <= 5:
            raise RequestError(400, "Выберите оценку от 1 до 5.")
        db.execute("""INSERT INTO module_ratings(learner,stage,score) VALUES (?,?,?)
                      ON CONFLICT(learner,stage) DO UPDATE SET score=excluded.score""",
                   (learner_id, current["stage"], score))
        db.execute("UPDATE learners SET revision=revision+1 WHERE id=?", (learner_id,))
        return
    if route == "survey":
        if screen != "finish":
            raise RequestError(409, "Ответить на опрос можно после двух самостоятельных покупок.")
        answer = payload.get("text", "")
        nps = payload.get("nps")
        seconds = payload.get("voiceSeconds", 0)
        if not isinstance(answer, str) or len(answer.strip()) > 2000:
            raise RequestError(400, "Сократите ответ до 2 000 символов.")
        if nps is not None and (type(nps) is not int or not 0 <= nps <= 10):
            raise RequestError(400, "Выберите оценку от 0 до 10.")
        if type(seconds) is not int or not 0 <= seconds <= 60:
            raise RequestError(400, "Длительность демозаписи — до 60 секунд.")
        if not answer.strip() and nps is None and not seconds:
            raise RequestError(400, "Поставьте оценку, напишите отзыв или добавьте демозапись.")
        if learner["survey"] is None:
            db.execute("UPDATE learners SET survey=?, revision=revision+1 WHERE id=?", (answer.strip(), learner_id))
            db.execute("INSERT INTO course_ratings VALUES (?,?,?)", (learner_id, nps, seconds))
        return
    if route in ("retry", "next"):
        if screen != "review":
            raise RequestError(409, "Повторить покупку или перейти дальше можно на экране разбора.")
        stage = current["stage"] + int(route == "next")
        if stage == 3:
            db.execute("UPDATE learners SET screen='finish', revision=revision+1 WHERE id=?", (learner_id,))
        else:
            open_attempt(db, learner_id, learner["role"], stage)
        return
    if screen != "case":
        raise RequestError(409, "Вы уже закончили эту покупку.")
    state = json.loads(current["state"])
    action = payload.get("id")
    available = {item["id"]: item["label"] for item in cases.view(state)["actions"]}
    if cases.view(state)["canUndo"]:
        available["undo"] = "Отменить последнее действие"
    if not isinstance(action, str) or action not in available:
        raise RequestError(400, "Выберите одно из действий на экране.")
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


def history_view(db, learner):
    """Return read-only screens from this participant's own attempts."""
    welcome = state_view(db, None)
    if learner is None:
        return {"views": [welcome]}
    live = state_view(db, learner)
    views = [welcome]
    rows = db.execute("SELECT id,stage,number,state FROM attempts WHERE learner=? ORDER BY id", (learner["id"],))
    for row in rows:
        status = json.loads(row["state"])
        base = dict(live, stage=row["stage"], attemptNo=row["number"])
        if status["outcome"]:
            # Committing a payment or reply changes the outcome only. This is
            # the receipt and evidence as the trainee last saw them before committing.
            views.append(dict(base, screen="case", case=cases.view({**status, "outcome": None})))
            views.append(dict(base, screen="review", case=cases.view(status)))
        else:
            views.append(dict(base, screen="case", case=cases.view(status)))
    if live["screen"] == "finish":
        views.append(live)
    return {"views": views}


def record_practice(db, payload):
    """Keep anonymous, client-reported practice metrics separate from assessed work."""
    identifier = payload.get("attemptId")
    mission = payload.get("id")
    success, hint = payload.get("success"), payload.get("hintUsed")
    if not (isinstance(identifier, str) and re.fullmatch(r"[0-9]{1,10}(?:-[0-9]{1,10}){3}", identifier)
            and mission in ("clean", "refusal", "cash") and type(success) is bool and type(hint) is bool):
        raise RequestError(400, "Проверьте данные учебной попытки.")
    db.execute("""INSERT INTO practice_attempts(id,mission,success,hint) VALUES (?,?,?,?)
                  ON CONFLICT(id) DO NOTHING""", (identifier, mission, int(success), int(hint)))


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
    surveys = [dict(row) for row in db.execute("""SELECT l.code,l.survey AS text,
               COALESCE(c.voice_seconds,0) AS voiceSeconds FROM learners l LEFT JOIN course_ratings c
               ON c.learner=l.id WHERE l.survey IS NOT NULL AND (l.survey<>'' OR c.voice_seconds>0)
               ORDER BY l.id DESC""")]
    module_rows = [dict(row) for row in db.execute("""SELECT stage,COUNT(*) AS count,
                   ROUND(25*(AVG(score)-1),1) AS score FROM module_ratings GROUP BY stage ORDER BY stage""")]
    nps_row = db.execute("""SELECT COUNT(nps) AS count,
           ROUND(100.0*(SUM(nps>=9)-SUM(nps<=6))/NULLIF(COUNT(nps),0),1) AS score FROM course_ratings""").fetchone()
    metrics = dict(csi=module_rows, nps=dict(nps_row))
    events = []
    for row in db.execute("""SELECT l.code,l.role,a.stage,a.number AS attemptNo,e.label AS choice,
                                    e.time,e.outcome,ROW_NUMBER() OVER (PARTITION BY a.id ORDER BY e.id) AS step
                             FROM events e JOIN attempts a ON a.id=e.attempt JOIN learners l ON l.id=a.learner
                             ORDER BY e.id DESC LIMIT 100"""):
        event = dict(row)
        if event["outcome"] is not None:
            event["outcome"] = bool(event["outcome"])
        events.append(event)
    practice = [dict(row) for row in db.execute("""SELECT mission,COUNT(*) AS attempts,
                SUM(success) AS correct,SUM(hint) AS hints FROM practice_attempts GROUP BY mission ORDER BY mission""")]
    return dict(account=account, roles=roles, cases=[counts[k] for k in sorted(counts)], practice=practice,
                attempts=attempts, surveys=surveys, events=events, feedbackMetrics=metrics)
