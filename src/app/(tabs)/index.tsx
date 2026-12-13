import { useCallback, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../theme";
import Card from "../../components/ui/Card";
import ToolCard from "../../components/tools/ToolCard";
import { listPdfs, SavedFile } from "../../services/file-system-service";
import { formatSize } from "../../utils/format";

const RECENT_LIMIT = 3;

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const [recent, setRecent] = useState<SavedFile[]>([]);

  useFocusEffect(
    useCallback(() => {
      setRecent(listPdfs().slice(0, RECENT_LIMIT));
    }, [])
  );

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>PaperFlow</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>
          Your documents, simplified.
        </Text>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Quick actions
        </Text>
        <View style={styles.row}>
          <ToolCard
            title="Image to PDF"
            icon="images-outline"
            onPress={() => router.push("/image-to-pdf")}
          />
          <ToolCard
            title="Scan Document"
            icon="scan-outline"
            onPress={() => console.log("Scanner not built yet")}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recent files
          </Text>
          {recent.length > 0 && (
            <Pressable onPress={() => router.push("/files")}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>
                See all
              </Text>
            </Pressable>
          )}
        </View>

        {recent.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Ionicons
              name="document-outline"
              size={32}
              color={colors.textSecondary as string}
            />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Abhi koi file nahi. Pehla PDF banao!
            </Text>
          </Card>
        ) : (
          <View style={styles.list}>
            {recent.map((file) => (
              <Card key={file.uri} style={styles.fileCard}>
                <Ionicons
                  name="document-text"
                  size={28}
                  color={colors.primary as string}
                />
                <View style={styles.fileInfo}>
                  <Text
                    numberOfLines={1}
                    style={[styles.fileName, { color: colors.text }]}
                  >
                    {file.name}
                  </Text>
                  <Text
                    style={[styles.fileSize, { color: colors.textSecondary }]}
                  >
                    {formatSize(file.size)}
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  tagline: {
    fontSize: 16,
    marginTop: 4,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
  },
  list: {
    gap: 10,
  },
  emptyCard: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 24,
  },
  emptyText: {
    fontSize: 14,
  },
  fileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 15,
    fontWeight: "600",
  },
  fileSize: {
    fontSize: 13,
    marginTop: 2,
  },
});