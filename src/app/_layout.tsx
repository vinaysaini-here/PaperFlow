import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="image-to-pdf/index"
        options={{ headerShown: true, title: "Image to PDF" }}
      />
    </Stack>
  );
}