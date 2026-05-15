import { layout, placeholderColor, typography } from "@/shared/theme/typography";

export { placeholderColor };

export const authInputClassName = `${layout.inputMinHeight} rounded-xl border bg-slate-50 ${layout.inputPadding} ${typography.input}`;

export const authLabelClassName = `mb-2 ${typography.label}`;

export const authErrorClassName = `mt-2 ${typography.error}`;

export const authFieldSpacing = layout.fieldGap;
