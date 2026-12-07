import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAppTheme } from "@/theme";

type ToolCardProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
};

function ToolCard({
  title,
  subtitle,
  icon,
  onPress,
}: ToolCardProps) {
  const { colors, radius, spacing } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.toolCard,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.lg,
          padding: spacing.lg,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.toolIcon,
          {
            backgroundColor: colors.primaryLight,
            borderRadius: radius.md,
          },
        ]}
      >
        <Ionicons name={icon} size={23} color={colors.primary} />
      </View>

      <Text style={[styles.toolTitle, { color: colors.text }]}>
        {title}
      </Text>

      <Text style={[styles.toolSubtitle, { color: colors.textSecondary }]}>
        {subtitle}
      </Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { colors, spacing, radius } = useAppTheme();

  const openTools = () => router.push("/(tabs)/tools");
  const openSettings = () => router.push("/(tabs)/settings");

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        padding: spacing.lg,
        paddingBottom: 35,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.logo, { color: colors.primary }]}>
            PaperFlow
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
            Your document workspace
          </Text>
        </View>

        <Pressable
          onPress={openSettings}
          style={[
            styles.headerButton,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.full,
            },
          ]}
        >
          <Ionicons name="settings-outline" size={22} color={colors.text} />
        </Pressable>
      </View>

      {/* Welcome */}
      <View style={{ marginTop: 30, marginBottom: 22 }}>
        <Text style={[styles.heading, { color: colors.text }]}>
          Your documents,{"\n"}simplified.
        </Text>

        <Text
          style={{
            color: colors.textSecondary,
            fontSize: 14,
            marginTop: 8,
          }}
        >
          Create, manage and organize your PDFs easily.
        </Text>
      </View>

      {/* Main action */}
      <Pressable
        onPress={openTools}
        style={({ pressed }) => [
          styles.featureCard,
          {
            backgroundColor: colors.primary,
            borderRadius: radius.xl,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.featureLabel}>QUICK ACTION</Text>

          <Text style={styles.featureTitle}>
            Image to PDF
          </Text>

          <Text style={styles.featureSubtitle}>
            Convert your photos into PDF documents.
          </Text>

          <View style={styles.featureButton}>
            <Text style={styles.featureButtonText}>Get started</Text>
            <Ionicons name="arrow-forward" size={16} color="#2563EB" />
          </View>
        </View>

        <View style={styles.featureIcon}>
          <Ionicons name="document-text" size={45} color="#FFFFFF" />
        </View>
      </Pressable>

      {/* Tools */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Quick Tools
        </Text>

        <Pressable onPress={openTools}>
          <Text style={{ color: colors.primary, fontWeight: "600" }}>
            See all
          </Text>
        </Pressable>
      </View>

      <View style={styles.toolsGrid}>
        <ToolCard
          title="Merge PDF"
          subtitle="Combine files"
          icon="git-merge-outline"
          onPress={openTools}
        />

        <ToolCard
          title="Split PDF"
          subtitle="Separate pages"
          icon="cut-outline"
          onPress={openTools}
        />

        <ToolCard
          title="Compress PDF"
          subtitle="Reduce file size"
          icon="archive-outline"
          onPress={openTools}
        />

        <ToolCard
          title="Scan Document"
          subtitle="Scan with camera"
          icon="scan-outline"
          onPress={openTools}
        />
      </View>

      {/* Recent Files */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Recent Files
        </Text>

        <Pressable onPress={() => router.push("/(tabs)/files")}>
          <Text style={{ color: colors.primary, fontWeight: "600" }}>
            View all
          </Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.emptyCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
          },
        ]}
      >
        <Ionicons
          name="document-outline"
          size={36}
          color={colors.textSecondary}
        />

        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          No documents yet
        </Text>

        <Text
          style={[
            styles.emptySubtitle,
            { color: colors.textSecondary },
          ]}
        >
          Your created PDFs will appear here.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    fontSize: 23,
    fontWeight: "800",
  },
  headerButton: {
    width: 43,
    height: 43,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 29,
    fontWeight: "800",
    lineHeight: 37,
  },
  featureCard: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 185,
  },
  featureLabel: {
    color: "#DBEAFE",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  featureTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
    marginTop: 9,
  },
  featureSubtitle: {
    color: "#DBEAFE",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
    maxWidth: 205,
  },
  featureButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
    marginTop: 17,
  },
  featureButtonText: {
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 12,
  },
  featureIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 29,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  toolsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  toolCard: {
    width: "48%",
    flexGrow: 1,
    borderWidth: 1,
    minHeight: 135,
  },
  toolIcon: {
    width: 43,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  toolTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  toolSubtitle: {
    fontSize: 11,
    marginTop: 4,
  },
  emptyCard: {
    borderWidth: 1,
    padding: 25,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 155,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
});
