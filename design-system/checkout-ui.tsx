import { useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Tabs, TabsItem } from "@/components/ui/tabs";

type Cleanup = () => void;
const mounted = new WeakMap<HTMLElement, Cleanup[]>();
const selectedTabs = new Map<string, string>();
const tabFocus = new WeakMap<HTMLElement, { label: string | null; key: string }>();
let nextGroupId = 0;

function renderComponent(host: HTMLElement, component: ReactNode) {
  const root = createRoot(host);
  flushSync(() => root.render(<MotionConfig reducedMotion="user">{component}</MotionConfig>));
  return () => root.unmount();
}

// Leave navigation, analytics, submit events and keyboard activation to the
// existing form and delegated listeners, through the library's native button.
function mountButton(original: HTMLButtonElement): Cleanup {
  const props: Record<string, string> = {};
  for (const { name, value } of original.attributes) {
    if (name.startsWith("data-") || name.startsWith("aria-") ||
        ["id", "title", "form", "name", "value"].includes(name)) props[name] = value;
  }
  const host = document.createElement("span");
  host.className = "checkout-button-host";
  const focused = document.activeElement === original;
  original.replaceWith(host);
  const variant = original.dataset.fluidButton as ButtonProps["variant"];
  const unmount = renderComponent(host,
    <Button {...props} variant={variant || "primary"} type={original.type}
      className={original.className} disabled={original.disabled} data-fluid-control="button">
      {original.textContent}
    </Button>
  );
  if (focused) host.querySelector("button")?.focus({ preventScroll: true });
  return () => {
    const restoreFocus = host.contains(document.activeElement);
    unmount();
    host.replaceWith(original);
    if (restoreFocus) original.focus({ preventScroll: true });
  };
}

function ReportTabs({ group, panels, idPrefix }: {
  group: HTMLElement; panels: HTMLElement[]; idPrefix: string;
}) {
  const label = group.getAttribute("aria-label") || "Разделы отчёта";
  const keys = panels.map(panel => panel.dataset.fluidTab!);
  const memoryKey = JSON.stringify([label, ...keys]);
  const [selected, setSelected] = useState(() =>
    Math.max(0, keys.indexOf(selectedTabs.get(memoryKey) ?? group.dataset.defaultTab ?? keys[0]))
  );
  // Panels stay mounted, so switching tabs retains their DOM, form values
  // and any delegated application controls contained in the inactive view.
  useLayoutEffect(() => {
    panels.forEach((panel, index) => {
      panel.id = idPrefix + "-panel-" + index;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", idPrefix + "-tab-" + index);
      panel.hidden = index !== selected;
      panel.tabIndex = 0;
    });
  }, [panels, selected, idPrefix]);
  function select(index: number) {
    selectedTabs.set(memoryKey, keys[index]);
    setSelected(index);
  }
  return <Tabs selectedIndex={selected} onSelect={select} idPrefix={idPrefix}
    aria-label={label} className="checkout-fluid-tabs">
    {panels.map((panel, index) => <TabsItem key={keys[index]} index={index}
      label={panel.dataset.label || keys[index]} data-fluid-tab-trigger={keys[index]} />)}
  </Tabs>;
}

function mountTabList(group: HTMLElement): Cleanup {
  const panels = Array.from(group.querySelectorAll<HTMLElement>(":scope > [data-fluid-tab]"));
  if (!panels.length) return () => {};
  const attrs = ["id", "role", "aria-labelledby", "tabindex", "hidden"];
  const previous = panels.map(panel => attrs.map(attr => panel.getAttribute(attr)));
  const list = document.createElement("div");
  list.className = "checkout-tab-host";
  group.prepend(list);
  const unmount = renderComponent(list,
    <ReportTabs group={group} panels={panels} idPrefix={"checkout-tabs-" + (++nextGroupId)} />
  );
  return () => {
    unmount();
    list.remove();
    panels.forEach((panel, index) => attrs.forEach((attr, i) => {
      const value = previous[index][i];
      if (value === null) panel.removeAttribute(attr);
      else panel.setAttribute(attr, value);
    }));
  };
}

function mount(scope: HTMLElement) {
  if (mounted.has(scope)) return;
  const cleanups = Array.from(scope.querySelectorAll<HTMLElement>("[data-fluid-tabs]"), mountTabList);
  for (const button of scope.querySelectorAll<HTMLButtonElement>("button[data-fluid-button]")) {
    cleanups.push(mountButton(button));
  }
  mounted.set(scope, cleanups);
  const focus = tabFocus.get(scope);
  if (focus) {
    const group = Array.from(scope.querySelectorAll("[data-fluid-tabs]"))
      .find(node => node.getAttribute("aria-label") === focus.label);
    const tab = group?.querySelector<HTMLElement>('[data-fluid-tab-trigger="' + CSS.escape(focus.key) + '"]');
    tab?.focus({ preventScroll: true });
    tabFocus.delete(scope);
  }
}

function dispose(scope: HTMLElement) {
  const active = document.activeElement;
  if (active instanceof HTMLElement && scope.contains(active) && active.dataset.fluidTabTrigger) {
    const label = active.closest("[data-fluid-tabs]")?.getAttribute("aria-label") ?? null;
    tabFocus.set(scope, { label, key: active.dataset.fluidTabTrigger });
  }
  mounted.get(scope)?.forEach(cleanup => cleanup());
  mounted.delete(scope);
}

declare global {
  interface Window { checkoutUI: { mount: typeof mount; dispose: typeof dispose } }
}
window.checkoutUI = { mount, dispose };
