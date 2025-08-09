import { Stack } from "expo-router/stack";

export default function InggrisLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="english" options={{ headerShown: false }} />
      <Stack.Screen name="numbers" options={{ headerShown: false }} />
      <Stack.Screen name="number" options={{ headerShown: false }} />
      <Stack.Screen name="colors" options={{ headerShown: false }} />
      <Stack.Screen name="color" options={{ headerShown: false }} />
      <Stack.Screen name="families" options={{ headerShown: false }} />
      <Stack.Screen name="family" options={{ headerShown: false }} />
    </Stack>
  );
}
