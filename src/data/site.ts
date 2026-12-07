// All facts come from veon/client.json (company.contacts, products_services, socials, facts W-F004…W-F007).
// Nothing here is invented: unpublished prices stay "вартість — телефоном".

export const phone = { display: "+38 (067) 675 45 64", href: "tel:+380676754564", e164: "+380676754564" } as const;
export const email = "kinderville@ukr.net";

export const addresses = [
  { street: "вул. Рубчака, 11", full: "м. Львів, вул. Рубчака, 11" },
  { street: "вул. Панаса Мирного, 37", full: "м. Львів, вул. Панаса Мирного, 37" },
] as const;

export const mapsUrl = (full: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(full)}`;

export const socials = [
  { label: "Instagram", handle: "Kinderville_Life", href: "https://www.instagram.com/Kinderville_Life/" },
  { label: "Instagram табору", handle: "kinderville_camp", href: "https://www.instagram.com/kinderville_camp/" },
  { label: "Facebook", handle: "kinderville.lviv", href: "https://www.facebook.com/kinderville.lviv" },
  { label: "YouTube", handle: "канал Кіндервіля", href: "https://www.youtube.com/channel/UC9rgGHBWGAC12q0ApZ9Hqig" },
] as const;

export const nav = [
  { label: "Програми", href: "#programs" },
  { label: "Садок", href: "#kindergarten" },
  { label: "Табори", href: "#seasonal" },
  { label: "Про нас", href: "#approach" },
  { label: "Контакти", href: "#contacts" },
] as const;

/** Age scale of the programme map: 1 … 10 years. */
export const SCALE_MIN = 1;
export const SCALE_MAX = 10;
/** Ages a parent can pick (7+ covers 7–10). */
export const pickAges = [1, 2, 3, 4, 5, 6, 7] as const;

export interface Program {
  id: string;
  name: string;
  kind: string;
  from: number;
  to: number;
  ageLabel: string;
  format?: string;
  price?: string;
  priceNote?: string;
}

export const programs: Program[] = [
  { id: "karapuzyky", name: "Карапузики", kind: "Ранній розвиток", from: 1, to: 2, ageLabel: "1–2 роки" },
  { id: "lepetunchyky", name: "Лепетунчики", kind: "Ранній розвиток", from: 2, to: 3, ageLabel: "2–3 роки" },
  { id: "shkola-intelektu", name: "Школа інтелекту", kind: "Розвиток мислення", from: 3, to: 5, ageLabel: "3–5 років", price: "2300 грн", priceNote: "абонемент" },
  { id: "angliiska", name: "Англійська мова", kind: "Іноземна мова", from: 3, to: 10, ageLabel: "3–10 років", format: "2 заняття по 45 хв на тиждень", price: "2500 грн", priceNote: "абонемент" },
  { id: "robotics", name: "Робототехніка і Лего-конструювання", kind: "Інженерні заняття", from: 4, to: 7, ageLabel: "4–7 років" },
  { id: "stem", name: "STEM Підготовка до школи", kind: "Підготовка до школи", from: 5, to: 6, ageLabel: "5–6 років", format: "2 рази на тиждень по 2 год", price: "3700 грн", priceNote: "абонемент" },
  { id: "logoped", name: "Логопед", kind: "Фахівець центру", from: 1, to: 10, ageLabel: "для будь-якого віку" },
  { id: "psycholog", name: "Практичний психолог, нейропсихолог", kind: "Фахівець центру", from: 1, to: 10, ageLabel: "для будь-якого віку" },
];

export const methods = ["Монтессорі", "Методика Зайцева", "Методика Макото Шичиди", "Ейдетика", "Ментальна арифметика"] as const;

export const socialProjects = [
  "благодійні ярмарки",
  "безкоштовні свята для мешканців міста",
  "акції на підтримку ЗСУ",
  "школа наставників і вихователів",
] as const;
