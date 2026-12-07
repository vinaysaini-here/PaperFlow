import { View, Text, Pressable, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PaperFlow</Text>
      <Text style={styles.tagline}>Your documents, simplified.</Text>

      <Pressable
        style={styles.button}
        onPress={() => console.log("Image to PDF pressed")}
      >
        <Text style={styles.buttonText}>Image to PDF</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0F172A",
  },
  tagline: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 8,
    marginBottom: 32,
  },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});