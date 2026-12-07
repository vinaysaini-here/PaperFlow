
import { useColorScheme } from "react-native";

import { lightColors, darkColors } from "./colors";
import { spacing, radius } from "./spacing";
import { fontSize, fontWeight } from "./typography";

export { spacing, radius, fontSize, fontWeight };

export type ThemeColors = {
  [Key in keyof typeof lightColors]: string;
};

export function useAppTheme() {
  const systemTheme = useColorScheme();
  const isDark = systemTheme === "dark";

  const colors: ThemeColors = isDark
    ? darkColors
    : lightColors;

  return {
    colors,
    spacing,
    radius,
    fontSize,
    fontWeight,
    isDark,
  };
}
