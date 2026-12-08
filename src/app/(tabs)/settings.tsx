import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "@/theme";

export default function SettingsScreen() {

  const {colors , fontSize} = useAppTheme()
  return (
    <View style={[styles.container , {backgroundColor: colors.background }]}>
      <Text style={[styles.title , {color: colors.text}]}>Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
  },
});