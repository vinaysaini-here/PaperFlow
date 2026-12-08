import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../theme";
import Card from "../ui/Card";

type ToolCardProps = {
  title: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  onPress: () => void;
};

export default function ToolCard({ title, icon, onPress }: ToolCardProps) {
  const { colors, radius, spacing } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.wrapper,
        { margin: spacing.xs, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <Card style={styles.card}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: colors.primaryLight,
              borderRadius: radius.md,
              marginBottom: spacing.md,
            },
          ]}
        >
          <Ionicons name={icon} size={24} color={colors.primary as string} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    alignItems: "flex-start",
  },
  iconBox: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
});