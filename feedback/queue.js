import {annotationElement, screenContext} from "./issue.js";

// Each note has its own key so writing from another tab never replaces a whole batch.
const prefix = "checkout-training-simulator:review:note-v1:";
const migration = "checkout-training-simulator:review:migrated-v1";
const memory = new Map();
let storageUnavailable = false;

function write(id, note) {
  if (note) memory.set(id, note);
  else memory.delete(id);
  try {
    if (note) localStorage.setItem(prefix + id, JSON.stringify(note));
    else localStorage.removeItem(prefix + id);
  } catch {
    storageUnavailable = true;
  }
}

export function nativeId(annotation) {
  return "agent:" + annotation.id;
}

export function fromElement(annotation, screen = screenContext(location)) {
  return {
    id: nativeId(annotation),
    screen,
    text: annotation.comment || "",
    element: annotationElement(annotation),
    time: annotation.timestamp || Date.now()
  };
}

function migratePreviousAnnotations() {
  // Agentation v3 used a separate list per route before the project-wide queue.
  // Import just this app's known paths once, so an excluded note stays excluded.
  if (localStorage.getItem(migration)) return;
  const legacy = "feedback-annotations-" + location.pathname;
  const keys = Object.keys(localStorage).filter(key => key === legacy ||
    (key.startsWith(legacy + "#") && /^#(welcome|(cashier|admin)\/[012]\/(case|review|finish))$/.test(key.slice(legacy.length))));
  for (const key of keys) {
    let list;
    try { list = JSON.parse(localStorage.getItem(key)); } catch { continue; }
    if (!Array.isArray(list)) continue;
    for (const annotation of list) {
      if (!annotation?.id || !annotation.comment?.trim()) continue;
      const screen = screenContext({hash:key.slice(legacy.length),search:""});
      const note = fromElement(annotation, screen);
      if (!localStorage.getItem(prefix + note.id)) write(note.id, note);
    }
  }
  localStorage.setItem(migration, "1");
}

export function readNotes() {
  if (!storageUnavailable) {
    try {
      migratePreviousAnnotations();
      const saved = new Map();
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix)) continue;
        let item;
        try { item = JSON.parse(localStorage.getItem(key)); } catch { continue; }
        if (item?.id && item.screen?.url && typeof item.text === "string") saved.set(item.id, item);
      }
      if (!storageUnavailable) {
        memory.clear();
        for (const [id, item] of saved) memory.set(id, item);
      }
    } catch { storageUnavailable = true; }
  }
  return [...memory.values()].sort((a,b) => a.time - b.time);
}

export function isTemporaryQueue() { return storageUnavailable; }
export function isQueueKey(key) { return !key || key.startsWith(prefix); }
export function putNote(note) { write(note.id, note); }
export function dropNote(id) { write(id, null); }
