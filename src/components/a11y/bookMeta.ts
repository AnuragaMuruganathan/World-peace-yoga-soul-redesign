/** PDF file sizes for the free reading list, keyed by a normalised book title. */
const SIZES: Record<string, string> = {
  "yoga anatomy": "5.3 MB",
  "asana pranayama mudra bandha": "12.7 MB",
  "daily life of a yogi": "11.8 MB",
  "himalayan tradition": "1.2 MB",
  "himalayan tradition of yoga meditation": "1.2 MB",
  "mantra book": "7.0 MB",
  "meditation and its methods": "0.8 MB",
  "patanjali yoga sutras": "1.2 MB",
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Returns e.g. "PDF · 5.3 MB", or just "PDF" for unknown titles. */
export function pdfLabel(title: string) {
  const t = norm(title);
  const size = SIZES[t] ?? Object.entries(SIZES).find(([k]) => t.startsWith(k))?.[1];
  return size ? `PDF · ${size}` : "PDF";
}
