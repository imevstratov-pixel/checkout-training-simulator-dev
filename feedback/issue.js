const issueForm = "https://github.com/imevstratov-pixel/checkout-training-simulator-dev/issues/new";
const demo = "https://imevstratov-pixel.github.io/checkout-training-simulator-dev/";
const roleNames = { cashier: "Кассир", admin: "Администратор" };
const stages = ["тренировка", "первая покупка", "вторая покупка"];
const views = { case: "работа с чеком", review: "разбор", finish: "итог" };

// Construct shareable screen links from a short allowlist. Browser addresses and
// Agentation's raw output can contain private query parameters or local URLs.
export function screenContext(location) {
  const page = new URL(demo);
  page.searchParams.set("review", "1");
  if (new URLSearchParams(location.search).get("example") === "report") {
    page.searchParams.set("example", "report");
    return { label: "Пример отчёта", url: page.href };
  }
  if (location.hash === "#completed") {
    page.hash = "#completed";
    return { label: "Обучение закончено", url: page.href };
  }
  const extra = new Map([
    ["#login", "Вход ученика"], ["#tour", "Первое сканирование"], ["#tour/levels", "Опыт и награды"],
    ["#practice/clean", "Похожие товары"], ["#practice/refusal", "Покупатель передумал"],
    ["#practice/cash", "Сдача наличными"],
  ]);
  if (extra.has(location.hash)) {
    page.hash = location.hash;
    return { label: extra.get(location.hash), url: page.href };
  }
  const route = /^#(cashier|admin)\/([012])\/(case|review|finish)$/.exec(location.hash);
  if (!route) {
    page.hash = "#welcome";
    return { label: "Выбор роли", url: page.href };
  }
  const [, role, stage, view] = route;
  page.hash = route[0];
  const label = view === "finish" ? [roleNames[role], views[view]] : [roleNames[role], stages[stage], views[view]];
  return { label: label.join(" · "), url: page.href };
}


export function annotationElement(note) {
  const values = note.attributes || {};
  const key = ["data-action", "data-role", "data-go"].find(key => /^[a-z0-9:_-]{1,60}$/i.test(values[key] || ""));
  return key ? key + "=" + values[key] : String(note.elementPath || "").slice(0, 130);
}

export function issueDetails(notes) {
  const byScreen = new Map();
  for (const note of notes) {
    if (!byScreen.has(note.screen.url)) byScreen.set(note.screen.url, []);
    byScreen.get(note.screen.url).push(note);
  }
  const blocks = [];
  for (const group of byScreen.values()) {
    const {label, url} = group[0].screen;
    const items = group.map((note, i) => (i + 1) + ". " + (note.element ? "[" + note.element + "] " : "") + note.text);
    blocks.push("## " + label + "\n" + url + "\n\n" + items.join("\n\n"));
  }
  const body = blocks.join("\n\n---\n\n");
  const url = new URL(issueForm);
  const title = byScreen.size === 1 ? notes[0].screen.label : "Правки к тренажёру";
  url.searchParams.set("title", "[Прототип] " + title);
  url.searchParams.set("body", body);
  const requiresPaste = url.href.length > 3600;
  if (requiresPaste) url.searchParams.set("body", "Вставьте сюда список правок из тренажёра.");
  return {url: url.href, body, requiresPaste};
}
