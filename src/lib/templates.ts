// Shared definition of the Te Aronga template types.
// Each template is represented by its initials (e.g. "CR" for Care Request)
// rather than a pictorial icon, so the same badge reads identically wherever
// it appears — beside a question in the plan, and in the Generate Template dialog.
export type TemplateDef = {
  id: string;
  label: string;
  initials: string;
  /** Tailwind classes for the badge: text colour + matching soft background. */
  colorClass: string;
};

export const TEMPLATES: TemplateDef[] = [
  {
    id: "multi-agency",
    label: "Multi-agency Team Meeting",
    initials: "MTM",
    colorClass: "text-sky-700 bg-sky-100/70 dark:text-sky-300 dark:bg-sky-900/40",
  },
  {
    id: "roit",
    label: "ROIT",
    initials: "ROIT",
    colorClass: "text-amber-700 bg-amber-100/70 dark:text-amber-300 dark:bg-amber-900/40",
  },
  {
    id: "care-request",
    label: "Care Request",
    initials: "CR",
    colorClass: "text-emerald-700 bg-emerald-100/70 dark:text-emerald-300 dark:bg-emerald-900/40",
  },
  {
    id: "youth-justice-admission",
    label: "Youth Justice Admission Form",
    initials: "YJAF",
    colorClass: "text-violet-700 bg-violet-100/70 dark:text-violet-300 dark:bg-violet-900/40",
  },
];

/**
 * Deterministic pseudo-random assignment seeded by the field label so the same
 * question always shows the same set of template badges across renders.
 */
const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};

export const getTemplatesForLabel = (label: string): TemplateDef[] => {
  const h = hash(label);
  // 1 or 2 badges per field
  const count = (h % 2) + 1;
  const start = h % TEMPLATES.length;
  const picks: TemplateDef[] = [];
  for (let i = 0; i < count; i++) {
    picks.push(TEMPLATES[(start + i * 2 + 1) % TEMPLATES.length]);
  }
  return picks;
};
