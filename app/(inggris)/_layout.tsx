import { Stack } from "expo-router/stack";

export default function InggrisLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="english" options={{ headerShown: false }} />
      <Stack.Screen name="number" options={{ headerShown: false }} />
      <Stack.Screen name="number/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="number/quiz/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="color" options={{ headerShown: false }} />
      <Stack.Screen name="color/[id]" options={{ headerShown: false }} />
      <Stack.Screen
        name="color/quiz/answer/[id]"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="color/quiz/fill" options={{ headerShown: false }} />
      <Stack.Screen name="color/quiz/drag" options={{ headerShown: false }} />
      <Stack.Screen name="family" options={{ headerShown: false }} />
      <Stack.Screen name="family/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
