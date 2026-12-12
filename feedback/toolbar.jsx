import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Agentation } from "agentation";
import { annotationText, issueDetails, screenContext } from "./issue.js";

function ReviewTools({ desktop }) {
  const [draft, setDraft] = useState(null);
  const [copyStatus, setCopyStatus] = useState("");
  const dialog = useRef(null);
  const fullText = useRef(null);
  const mobileDrafts = useRef(new Map());
  const pending = useRef(null);
  const details = draft && issueDetails(draft.screen, draft.text);

  function openDraft(text, mode) {
    const screen = screenContext(window.location);
    setCopyStatus("");
    setDraft({screen, mode, text: mode === "mobile" ? mobileDrafts.current.get(screen.url) || "" : text});
  }

  function onAgentationSubmit(_formatted, annotations) {
    openDraft(annotationText(annotations), "desktop");
    return new Promise((resolve, reject) => { pending.current = { resolve, reject }; });
  }

  useEffect(() => {
    if (draft && !dialog.current.open) dialog.current.showModal();
  }, [draft]);

  function finishDialog() {
    if (pending.current) {
      pending.current.reject(new Error("Черновик закрыт пользователем."));
      pending.current = null;
    }
    setDraft(null);
  }

  function changeText(value) {
    setDraft({...draft, text: value});
    if (draft.mode === "mobile") mobileDrafts.current.set(draft.screen.url, value);
  }

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(details.body);
      setCopyStatus("Полный текст скопирован.");
    } catch {
      fullText.current.focus();
      fullText.current.select();
      setCopyStatus("Текст выделен. Выберите «Копировать» в меню браузера.");
    }
  }

  return <>
    {desktop ? <>
      <details className="feedback-help">
        <summary>Как отправить замечания в GitHub</summary>
        <p>Откройте Agentation в правом нижнем углу, укажите элемент и добавьте комментарий.
          Команда <b>Send Annotations</b> подготовит черновик GitHub Issue для этого экрана.</p>
      </details>
      <Agentation
        appName="Учебная касса"
        useHashLocation
        onSubmit={onAgentationSubmit}
        identifyingAttributes={["data-action", "data-role", "data-go", "id", "name"]}
      />
    </> :
      <button type="button" className="feedback-mobile" onClick={() => openDraft("", "mobile")}>Замечание к экрану</button>
    }
    <dialog ref={dialog} onClose={finishDialog} className="feedback-dialog" data-feedback-toolbar="" aria-labelledby="feedback-title">
      {draft && <>
        <h2 id="feedback-title">Замечание в GitHub</h2>
        <p>{draft.screen.label}</p>
        <label htmlFor="checkout-feedback-text">Текст замечания</label>
        <textarea id="checkout-feedback-text" value={draft.text} onChange={event => changeText(event.target.value)} />
        <p>Репозиторий публичный. По ссылке текст попадёт в форму GitHub.
          Проверьте его и нажмите <b>Create</b> для публикации. Понадобится аккаунт GitHub.</p>
        {details.requiresPaste && <>
          <p>Текст слишком длинный для ссылки. Скопируйте его целиком и вставьте в описание на GitHub.</p>
          <textarea aria-label="Полный текст для копирования" readOnly ref={fullText} value={details.body} />
          <button type="button" onClick={copyAll}>Скопировать полный текст</button>
          <p role="status">{copyStatus}</p>
        </>}
        <div className="feedback-actions">
          {draft.text.trim() && <a className="button strong" href={details.url} target="_blank" rel="noopener noreferrer"
            onClick={() => { pending.current?.resolve(); pending.current = null; }}>
            Открыть черновик в GitHub
          </a>}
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
    .feedback-help,.feedback-mobile {margin-top:8px;font-size:.88rem}
    .feedback-help summary {min-height:32px}
    .feedback-help p {margin:4px 0 8px}
    .feedback-dialog {width:min(calc(100% - 24px),540px);max-height:90vh;overflow:auto;box-sizing:border-box;border:1px solid #444;color:#171717;background:white;padding:18px}
    .feedback-dialog::backdrop {background:rgb(0 0 0 / 30%)}
    .feedback-dialog h2,.feedback-dialog p,.feedback-dialog label {margin:0 0 9px}
    .feedback-dialog textarea {display:block;width:100%;min-height:5rem;margin:0 0 9px}
    .feedback-actions {display:flex;flex-wrap:wrap;gap:6px}
  `;
  document.head.appendChild(styles);
  const desktop = matchMedia("(min-width: 681px) and (any-hover: hover) and (any-pointer: fine)").matches;
  createRoot(host).render(<ReviewTools desktop={desktop} />);
}
