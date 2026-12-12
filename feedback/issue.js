const issueForm = "https://github.com/imevstratov-pixel/checkout-training-simulator-dev/issues/new";
const demo = "https://imevstratov-pixel.github.io/checkout-training-simulator-dev/";
const roleNames = { cashier: "Кассир", admin: "Администратор" };
const stages = ["тренировка", "покупка 1", "покупка 2"];
const views = { case: "сценарий", review: "разбор", finish: "итог" };

// Construct shareable screen links from a short allowlist. Browser addresses and
// Agentation's raw output can contain private query parameters or local URLs.
export function screenContext(location) {
  const page = new URL(demo);
  page.searchParams.set("review", "1");
  if (new URLSearchParams(location.search).get("example") === "report") {
    page.searchParams.set("example", "report");
    return { label: "Пример отчёта", url: page.href };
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

export function annotationText(notes) {
  return notes.map((note, i) => {
    const attributes = note.attributes || {};
    const control = ["data-action", "data-role", "data-go"].find(key => /^[a-z0-9:_-]{1,60}$/i.test(attributes[key] || ""));
    // The element path identifies a control without copying surrounding learner text.
    const element = control ? control + "=" + attributes[control] : String(note.elementPath || "").slice(0, 130);
    const header = "Замечание " + (i + 1) + (element ? " (" + element + ")" : "");
    return header + "\n" + (note.comment || "");
  }).join("\n\n");
}

export function issueDetails(screen, text) {
  const title = "[Прототип] " + screen.label;
  const header = "Экран: " + screen.label + "\n" + screen.url;
  const body = header + "\n\n" + text.trim();
  const url = new URL(issueForm);
  url.searchParams.set("title", title);
  url.searchParams.set("body", body);
  // Long comments are copied whole rather than cut mid-sentence or mid-character.
  const requiresPaste = url.href.length > 3600;
  if (requiresPaste) url.searchParams.set("body", header + "\n\nВставьте сюда полный текст замечаний из прототипа.");
  return { url: url.href, body, requiresPaste };
}
