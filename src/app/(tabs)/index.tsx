import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "../../theme";
import Button from "../../components/ui/Button";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>PaperFlow</Text>
      <Text style={[styles.tagline, { color: colors.textSecondary }]}>
        Your documents, simplified.
      </Text>

      <Button
        title="Image to PDF"
        onPress={() => {
          router.push("/image-to-pdf");
        }}
      />
      <View style={styles.gap} />
      <Button
        title="Scan Document"
        variant="secondary"
        onPress={() => console.log("Scan pressed")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  tagline: {
    fontSize: 16,
    marginTop: 8,
    marginBottom: 32,
  },
  gap: {
    height: 12,
  },
});
