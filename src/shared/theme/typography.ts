/**
 * Mobile-first typography scale — minimum readable sizes on small phones.
 * Use these tokens instead of ad-hoc text-* classes for consistency.
 */
export const typography = {
  /** Screen / modal titles */
  pageTitle: "text-3xl font-extrabold text-slate-900 leading-tight",
  /** Major section headings */
  sectionTitle: "text-2xl font-bold text-slate-900 leading-snug",
  /** Card titles, form panel titles */
  cardTitle: "text-xl font-semibold text-slate-900 leading-snug",
  /** Emphasized secondary headings */
  subtitle: "text-lg font-semibold text-slate-800 leading-relaxed",
  /** Default body copy */
  body: "text-base text-slate-800 leading-6",
  /** Intro paragraphs, hero body */
  bodyLarge: "text-lg text-slate-700 leading-7",
  /** Form field labels */
  label: "text-base font-semibold text-slate-700",
  /** Small supporting text — still readable (no text-xs for content) */
  caption: "text-sm text-slate-600 leading-5",
  /** Secondary / helper text */
  muted: "text-base text-slate-600 leading-6",
  /** Tappable footer / inline links */
  link: "text-base font-semibold text-indigo-600",
  linkSecondary: "text-base font-medium text-slate-600",
  /** Validation errors */
  error: "text-sm font-medium text-red-600 leading-5",
  /** Primary / secondary buttons */
  button: "text-base font-bold leading-6",
  /** Pills, badges, tags */
  badge: "text-sm font-bold uppercase tracking-wider text-indigo-700",
  /** Auth marketing hero */
  heroTitle: "text-3xl font-extrabold text-slate-900 leading-tight text-center",
  heroBody: "text-base text-slate-700 leading-7 text-center",
  heroFooter: "text-base text-slate-700 leading-6",
  /** Text inputs */
  input: "text-lg text-slate-900 leading-6",
  /** App header bar */
  headerTitle: "text-xl font-bold text-slate-900",
  /** Drawer header */
  drawerEyebrow: "text-sm font-bold uppercase tracking-wide text-indigo-600",
  drawerName: "text-xl font-bold text-slate-900 leading-snug",
  drawerEmail: "text-base text-slate-600 leading-6",
  /** List rows */
  listTitle: "text-lg font-semibold text-slate-900 leading-snug",
  listMeta: "text-base text-slate-600 leading-6",
  /** Role chips, status pills */
  chip: "text-sm font-semibold leading-5",
  /** Uppercase section labels (e.g. "Account settings") */
  sectionEyebrow: "text-sm font-semibold uppercase tracking-wider text-slate-500",
  /** Name on colored profile / card headers */
  profileHeroName: "text-2xl font-bold text-white leading-snug",
} as const;

/** Touch-friendly layout spacing paired with typography */
export const layout = {
  fieldGap: "mb-4",
  sectionGap: "mb-6",
  inputMinHeight: "min-h-[56px]",
  buttonMinHeight: "min-h-[56px]",
  inputPadding: "px-4 py-4",
  buttonPadding: "py-4 px-5",
} as const;

/** Placeholder color — sufficient contrast on slate-50 inputs */
export const placeholderColor = "#64748b";
