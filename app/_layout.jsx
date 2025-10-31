import { Stack } from "expo-router";
import { Platform } from "react-native";
import "../app/global.css"

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "red" }, // neutral-950
      }}
    >
      {/* Tabs group */}
      <Stack.Screen name="(tabs)" />

      {/* Restaurant details page */}
      <Stack.Screen
        name="restaurant/[id]"
        options={{
          presentation: "card",
          headerShown: false,
        }}
      />

      {/* Cart as modal / bottom sheet */}
      <Stack.Screen
        name="cart"
        options={{
          presentation: Platform.OS === "ios" ? "modal" : "transparentModal",
          animation: "slide_from_bottom",
          headerShown: false,
          contentStyle: {
            backgroundColor: "#0a0a0a",
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
          },
        }}
      />
    </Stack>
  );
}
