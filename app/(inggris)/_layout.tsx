import { Stack } from "expo-router/stack";

export default function InggrisLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="english" options={{ headerShown: false }} />
      <Stack.Screen name="numbers" options={{ headerShown: false }} />
      <Stack.Screen name="number/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="number/quiz/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="colors" options={{ headerShown: false }} />
      <Stack.Screen name="color/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="color/quiz/answer/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="color/quiz/fill" options={{ headerShown: false }} />
      <Stack.Screen name="color/quiz/drag" options={{ headerShown: false }} />
      <Stack.Screen name="families" options={{ headerShown: false }} />
      <Stack.Screen name="family/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="family/quiz/answer/drag" options={{ headerShown: false }} />
    </Stack>
  );
}
