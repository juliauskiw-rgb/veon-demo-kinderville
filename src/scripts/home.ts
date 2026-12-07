// Homepage behaviour: anchor scrolling, age filter of the programme map (hero ruler and map axis are one scale),
// mobile menu, call bar, one-time "grow" of scales.
// Everything degrades: without JS all programmes are listed and anchors jump natively.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Age filter ---------- */
const map = document.querySelector<HTMLElement>("[data-map]");
const rows = Array.from(document.querySelectorAll<HTMLElement>(".prog"));
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-pick]"));
const status = document.querySelector<HTMLElement>("[data-age-status]");
const SCALE_MIN = 1;
const TOP = 7;
const HINT = "Оберіть вік на шкалі, і лінія покаже, які заняття підходять.";

const yearsWord = (n: number): string => (n === 1 ? "рік" : n < 5 ? "роки" : "років");
const programsWord = (n: number): string => (n >= 5 ? "занять" : "заняття");
const linePos = (age: number): string => String(((Math.min(age, TOP) - SCALE_MIN) / (TOP - SCALE_MIN)) * 100);

function setAge(value: string): void {
  if (!map) return;
  const all = value === "all";
  const age = all ? 0 : Number(value);
  let count = 0;
  for (const row of rows) {
    const from = Number(row.dataset.from);
    const to = Number(row.dataset.to);
    const match = all || (age >= TOP ? to >= TOP : from <= age && age <= to);
    row.classList.toggle("is-dim", !match);
    if (match) count++;
  }
  for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.pick === value));
  map.classList.toggle("has-age", !all);
  if (!all) map.style.setProperty("--line", linePos(age));
  if (status) {
    status.textContent = all
      ? HINT
      : `${age >= TOP ? "7 років і старше" : `${age} ${yearsWord(age)}`}: ${count} ${programsWord(count)} підходять, решту приглушено.`;
  }
}

for (const b of buttons) {
  b.addEventListener("click", () => setAge(b.dataset.pick ?? "all"));
  // Preview: while nothing is picked, the hint line follows the pointer / focus on the axis.
  const preview = (): void => {
    if (map && !map.classList.contains("has-age") && b.dataset.pick !== "all") map.style.setProperty("--line", linePos(Number(b.dataset.pick)));
  };
  b.addEventListener("pointerenter", preview);
  b.addEventListener("focus", preview);
}

/* ---------- Anchor scrolling: own smooth scroll that always arrives ---------- */
const headerH = (): number => document.querySelector<HTMLElement>("[data-header]")?.offsetHeight ?? 0;
const targetY = (el: HTMLElement): number => Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerH());

function goTo(el: HTMLElement, hash: string): void {
  window.scrollTo({ top: targetY(el), behavior: reduce ? "auto" : "smooth" });
  history.pushState(null, "", hash);
  // Arrival check: if anything interrupts or moves the layout during the scroll, finish at the right place.
  let done = false;
  const settle = (): void => {
    if (done) return;
    done = true;
    if (Math.abs(targetY(el) - window.scrollY) > 4) window.scrollTo({ top: targetY(el), behavior: "auto" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };
  if ("onscrollend" in window) window.addEventListener("scrollend", settle, { once: true });
  window.setTimeout(settle, reduce ? 50 : 1500);
}

document.addEventListener("click", (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const hash = a.getAttribute("href") ?? "";
  if (hash.length < 2 || hash === "#main") return;
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  if (a.dataset.age) setAge(a.dataset.age);
  goTo(el, hash);
});

/* ---------- Mobile menu (<details>) ---------- */
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector<HTMLElement>("summary")?.focus();
    }
  });
  menu.addEventListener("toggle", () => document.documentElement.classList.toggle("menu-open", menu.open));
  window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => { if (e.matches) menu.open = false; });
}

/* ---------- Call bar after the first screen (phones) ---------- */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting);
  }, { threshold: 0 }).observe(hero);
}

/* ---------- One-time grow of scales (programme bars, day scale) ---------- */
const growers = document.querySelectorAll<HTMLElement>("[data-grow]");
if (reduce || !("IntersectionObserver" in window)) {
  growers.forEach((el) => el.classList.add("is-grown"));
} else {
  document.documentElement.classList.add("can-grow");
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-grown");
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.2 });
  growers.forEach((el) => io.observe(el));
}
