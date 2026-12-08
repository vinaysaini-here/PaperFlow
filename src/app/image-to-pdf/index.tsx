import { useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  Alert,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Sharing from "expo-sharing";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../theme";
import Button from "../../components/ui/Button";
import { createPdfFromImages } from "../../features/image-to-pdf/services/image-to-pdf-service";

type PickedImage = {
  id: string;
  uri: string;
  base64: string;
  mimeType: string;
};

const COLUMNS = 3;
const GAP = 8;
const PADDING = 16;

export default function ImageToPdfScreen() {
  const { colors, radius } = useAppTheme();
  const { width } = useWindowDimensions();
  const [images, setImages] = useState<PickedImage[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  const size = (width - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS;

  const pickImages = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 1,
      base64: true,
    });

    if (result.canceled) return;

    const picked = result.assets
      .filter((asset) => asset.base64)
      .map((asset, index) => ({
        id: `${asset.uri}-${index}-${Date.now()}`,
        uri: asset.uri,
        base64: asset.base64 as string,
        mimeType: asset.mimeType ?? "image/jpeg",
      }));

    setImages((prev) => [...prev, ...picked]);
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const createPdf = async () => {
    if (images.length === 0 || isCreating) return;

    try {
      setIsCreating(true);
      const pdfUri = await createPdfFromImages(images);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(pdfUri, {
          mimeType: "application/pdf",
          UTI: "com.adobe.pdf",
          dialogTitle: "Share PDF",
        });
      } else {
        console.log("Something went wrong");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not create the PDF.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {images.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="images-outline"
            size={48}
            color={colors.textSecondary as string}
          />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Koi image select nahi hui
          </Text>
        </View>
      ) : (
        <FlatList
          data={images}
          keyExtractor={(item) => item.id}
          numColumns={COLUMNS}
          columnWrapperStyle={{ gap: GAP }}
          contentContainerStyle={{ padding: PADDING, gap: GAP }}
          renderItem={({ item }) => (
            <View style={{ width: size, height: size }}>
              <Image
                source={{ uri: item.uri }}
                style={[styles.image, { borderRadius: radius.md }]}
              />
              <Pressable
                onPress={() => removeImage(item.id)}
                style={styles.removeButton}
              >
                <Ionicons name="close" size={16} color="#FFFFFF" />
              </Pressable>
            </View>
          )}
        />
      )}

      <View style={styles.footer}>
        <Text style={[styles.count, { color: colors.textSecondary }]}>
          {images.length} image(s) selected
        </Text>
        <Button title="Add Images" variant="secondary" onPress={pickImages} />
        {images.length > 0 && (
          <Button
            title={isCreating ? "Creating PDF..." : "Create PDF"}
            onPress={createPdf}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  image: {
    width: "100%",
    height: "100%",
  },
  removeButton: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    padding: 16,
    gap: 12,
  },
  count: {
    textAlign: "center",
    fontSize: 14,
  },
});
