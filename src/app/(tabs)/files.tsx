import { useCallback, useState } from "react";
import { View, Text, FlatList, Pressable, Alert, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import * as Sharing from "expo-sharing";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../theme";
import Card from "../../components/ui/Card";
import {
  listPdfs,
  deletePdf,
  SavedFile,
} from "../../services/file-system-service";

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FilesScreen() {
  const { colors } = useAppTheme();
  const [files, setFiles] = useState<SavedFile[]>([]);

  useFocusEffect(
    useCallback(() => {
      setFiles(listPdfs());
    }, [])
  );

  const shareFile = async (file: SavedFile) => {
    try {
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(file.uri, {
          mimeType: "application/pdf",
          UTI: "com.adobe.pdf",
        });
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not share this file.");
    }
  };

  const confirmDelete = (file: SavedFile) => {
    Alert.alert("Delete file", `Delete ${file.name}?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deletePdf(file.uri);
          setFiles(listPdfs());
        },
      },
    ]);
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>Files</Text>

      {files.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="folder-open-outline"
            size={48}
            color={colors.textSecondary as string}
          />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Abhi koi PDF save nahi hui
          </Text>
        </View>
      ) : (
        <FlatList
          data={files}
          keyExtractor={(item) => item.uri}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Ionicons
                name="document-text"
                size={28}
                color={colors.primary as string}
              />
              <View style={styles.info}>
                <Text
                  numberOfLines={1}
                  style={[styles.name, { color: colors.text }]}
                >
                  {item.name}
                </Text>
                <Text style={[styles.size, { color: colors.textSecondary }]}>
                  {formatSize(item.size)}
                </Text>
              </View>
              <Pressable onPress={() => shareFile(item)} style={styles.action}>
                <Ionicons
                  name="share-outline"
                  size={22}
                  color={colors.primary as string}
                />
              </Pressable>
              <Pressable onPress={() => confirmDelete(item)} style={styles.action}>
                <Ionicons
                  name="trash-outline"
                  size={22}
                  color={colors.error as string}
                />
              </Pressable>
            </Card>
          )}
        />
      )}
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
    paddingHorizontal: 16,
    gap: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
  },
  size: {
    fontSize: 13,
    marginTop: 2,
  },
  action: {
    padding: 6,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
  },
});