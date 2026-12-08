import { Pressable, Text, StyleSheet } from "react-native";
import { useAppTheme } from "../../theme";

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

export default function Button({
  title,
  onPress,
  variant = "primary",
}: ButtonProps) {
  const { colors, radius, spacing } = useAppTheme();
  const isPrimary = variant === "primary";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: isPrimary ? colors.primary : colors.primaryLight,
          borderRadius: radius.lg,
          paddingVertical: spacing.md + 2,
          paddingHorizontal: spacing["2xl"],
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: isPrimary ? colors.white : colors.primary },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});