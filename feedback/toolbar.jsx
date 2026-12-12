import React, {useEffect, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {Agentation} from "agentation";
import {issueDetails, screenContext} from "./issue.js";
import {dropNote, fromElement, isQueueKey, isTemporaryQueue, nativeId, putNote, readNotes} from "./queue.js";

function ReviewTools({desktop}) {
  const [notes, setNotes] = useState(readNotes);
  const [panel, setPanel] = useState("");
  const [text, setText] = useState("");
  const [screen, setScreen] = useState(null);
  const [status, setStatus] = useState("");
  const dialog = useRef(null);
  const copyField = useRef(null);
  const drafts = useRef(new Map());
  const details = issueDetails(notes);

  function refresh() { setNotes(readNotes()); }

  useEffect(() => {
    const changed = event => { if (isQueueKey(event.key)) refresh(); };
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }, []);

  useEffect(() => {
    if (panel && !dialog.current.open) dialog.current.showModal();
  }, [panel]);

  function openBatch() {
    refresh();
    setStatus("");
    setPanel("batch");
  }

  function openNote() {
    const here = screenContext(location);
    setScreen(here);
    setText(drafts.current.get(here.url) || "");
    setStatus("");
    setPanel("write");
  }

  function addText(event) {
    event.preventDefault();
    if (!text.trim()) return;
    putNote({id:"screen:" + crypto.randomUUID(), time:Date.now(), screen, element:"", text:text.trim()});
    drafts.current.delete(screen.url);
    refresh();
    dialog.current.close();
    setStatus("Замечание в списке. Можно перейти к следующему экрану.");
  }

  function addAnnotation(annotation) {
    putNote(fromElement(annotation));
    refresh();
  }

  function updateAnnotation(annotation) {
    const saved = readNotes().find(note => note.id === nativeId(annotation));
    if (saved) {
      putNote({...saved, text:annotation.comment, element:fromElement(annotation).element});
      refresh();
    }
  }

  function remove(id) {
    dropNote(id);
    refresh();
  }

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(details.body);
      setStatus("Список скопирован. Вставьте его в описание задачи на GitHub.");
    } catch {
      copyField.current.focus();
      copyField.current.select();
      setStatus("Список выделен. Нажмите «Копировать» в меню браузера.");
    }
  }

  return <>
    <div className="feedback-bar">
      <button type="button" onClick={openNote}>Добавить замечание</button>
      <button type="button" className="feedback-send" onClick={openBatch}
        data-review-send="">Посмотреть правки · {notes.length}</button>
    </div>
    <div className="sr" role="status">{status}</div>
    {desktop && <Agentation appName="Учебная касса" useHashLocation
      identifyingAttributes={["data-action","data-role","data-go","id","name"]}
      onAnnotationAdd={addAnnotation} onAnnotationUpdate={updateAnnotation}
      onAnnotationDelete={annotation => remove(nativeId(annotation))}
      onAnnotationsClear={annotations => {
        for (const note of annotations) dropNote(nativeId(note));
        refresh();
      }}
    />}
    <dialog ref={dialog} onClose={() => setPanel("")} className="feedback-dialog"
      data-feedback-toolbar="" aria-labelledby="feedback-title">
      {panel === "write" && <form onSubmit={addText}>
        <h2 id="feedback-title">Замечание к экрану</h2>
        <p>{screen.label}</p>
        <label htmlFor="checkout-feedback-text">Что здесь поправить?</label>
        <textarea id="checkout-feedback-text" value={text} autoFocus onChange={event => {
          drafts.current.set(screen.url, event.target.value);
          setText(event.target.value);
        }} />
        <div className="feedback-actions">
          <button type="submit" className="strong" disabled={!text.trim()}>Сохранить замечание</button>
          <button type="button" onClick={() => dialog.current.close()}>Закрыть</button>
        </div>
      </form>}
      {panel === "batch" && <>
        <h2 id="feedback-title">Все правки к прототипу</h2>
        {isTemporaryQueue() && <p>Браузер не сохраняет новые замечания. Перенесите их в GitHub перед обновлением или закрытием страницы.</p>}
        {notes.length ? <>
          <ul className="feedback-list">{notes.map(note =>
            <li key={note.id}>
              <div><strong>{note.screen.label}</strong>{note.element && <span className="meta"> · {note.element}</span>}</div>
              <p>{note.text}</p>
              <button type="button" onClick={() => remove(note.id)}>Убрать из списка</button>
            </li>
          )}</ul>
          {details.requiresPaste && <>
            <p>Список не помещается в ссылку. Скопируйте его и вставьте в описание задачи на GitHub.</p>
            <textarea aria-label="Полный список правок" readOnly ref={copyField} value={details.body} />
            <button type="button" onClick={copyAll}>Скопировать все правки</button>
            <p role="status">{status}</p>
          </>}
          <p>В GitHub проверьте список и нажмите «Create issue». Замечания и ссылки на экраны станут публичными.</p>
        </> : <p>На нужном экране нажмите «Добавить замечание».{desktop && " Чтобы отметить конкретную кнопку или надпись, включите Agentation справа внизу."}</p>}
        <div className="feedback-actions">
          {notes.length > 0 && <a className="button strong" href={details.url} target="_blank" rel="noopener noreferrer">Открыть черновик в GitHub</a>}
          <button type="button" onClick={() => dialog.current.close()}>Закрыть</button>
        </div>
      </>}
    </dialog>
  </>;
}

if (new URLSearchParams(location.search).get("review") === "1" &&
    !document.getElementById("checkout-feedback-root")) {
  const host = document.createElement("div");
  host.id = "checkout-feedback-root";
  host.className = "wrap";
  host.setAttribute("data-feedback-toolbar", "");
  const main = document.querySelector("main");
  if (main) main.before(host);
  else document.body.prepend(host);
  const styles = document.createElement("style");
  styles.textContent = `
    #checkout-feedback-root {position:sticky;top:0;z-index:10}
    .feedback-bar {display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding:5px 0;background:white}
    .feedback-bar button {font-size:.84rem;padding:6px 10px}
    .feedback-send {font-weight:650}
    .feedback-dialog {width:min(calc(100% - 24px),560px);max-height:88vh;overflow:auto;box-sizing:border-box;border:1px solid #444;color:#171717;background:white;padding:18px;border-radius:12px}
    .feedback-dialog::backdrop {background:rgb(0 0 0 / 35%)}
    .feedback-dialog h2,.feedback-dialog p,.feedback-dialog label {margin:0 0 9px}
    .feedback-dialog textarea {display:block;width:100%;min-height:5rem;margin:0 0 9px}
    .feedback-actions {display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
    .feedback-list {list-style:none;padding:0;max-height:40vh;overflow:auto;overscroll-behavior:contain}
    .feedback-list li {border-bottom:1px solid #ccc;padding:8px 0;overflow-wrap:anywhere}
    .feedback-list p {white-space:pre-wrap;margin:4px 0}
    .feedback-list button {font-size:.83rem;min-height:36px}
    @media (max-width:680px) {.feedback-bar {justify-content:start}.feedback-bar button {min-height:44px}}
  `;
  document.head.appendChild(styles);
  const desktop = matchMedia("(min-width: 681px) and (any-hover: hover) and (any-pointer: fine)").matches;
  createRoot(host).render(<ReviewTools desktop={desktop} />);
}
