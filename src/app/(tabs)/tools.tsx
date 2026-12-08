import { View, Text, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../theme";
import ToolCard from "../../components/tools/ToolCard";
import { useRouter } from "expo-router";

type Tool = {
  id: string;
  title: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
};

const TOOLS: Tool[] = [
  { id: "image-to-pdf", title: "Image to PDF", icon: "images-outline" },
  { id: "scan", title: "Scan Document", icon: "scan-outline" },
  { id: "merge", title: "Merge PDF", icon: "git-merge-outline" },
  { id: "split", title: "Split PDF", icon: "cut-outline" },
  { id: "compress", title: "Compress PDF", icon: "contract-outline" },
  { id: "organize", title: "Organize PDF", icon: "layers-outline" },
  { id: "pdf-to-text", title: "PDF to Text", icon: "document-text-outline" },
  { id: "text-to-pdf", title: "Text to PDF", icon: "text-outline" },
];

export default function ToolsScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>Tools</Text>

      <FlatList
        data={TOOLS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ToolCard
            title={item.title}
            icon={item.icon}
            onPress={() => {
              if (item.id === "image-to-pdf") {
                router.push("/image-to-pdf");
              } else {
                console.log(item.title, "pressed");
              }
            }}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  list: {
    paddingHorizontal: 12,
  },
});
