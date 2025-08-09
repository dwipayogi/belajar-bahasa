import { Stack } from "expo-router/stack";

export default function InggrisLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="indonesia" options={{ headerShown: false }} />
      <Stack.Screen name="materi" options={{ headerShown: false }} />
      <Stack.Screen name="video" options={{ headerShown: false }} />
      <Stack.Screen name="tujuan" options={{ headerShown: false }} />
      <Stack.Screen name="contoh" options={{ headerShown: false }} />
      <Stack.Screen name="latihan" options={{ headerShown: false }} />
      <Stack.Screen name="quiz" options={{ headerShown: false }} />
      <Stack.Screen name="latihan/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
