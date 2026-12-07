
export const lightColors = {
  primary: "#2563EB",
  primaryLight: "#EFF6FF",
  background: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceSecondary: "#F1F5F9",
  text: "#0F172A",
  textSecondary: "#64748B",
  border: "#E2E8F0",
  success: "#16A34A",
  warning: "#D97706",
  error: "#DC2626",
  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(15, 23, 42, 0.45)",
} as const;

export const darkColors = {
  primary: "#60A5FA",
  primaryLight: "#172554",
  background: "#0F172A",
  surface: "#1E293B",
  surfaceSecondary: "#334155",
  text: "#F8FAFC",
  textSecondary: "#94A3B8",
  border: "#334155",
  success: "#4ADE80",
  warning: "#FBBF24",
  error: "#F87171",
  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(0, 0, 0, 0.65)",
} as const;

export type ThemeColors = {
  [Key in keyof typeof lightColors]: string;
};
