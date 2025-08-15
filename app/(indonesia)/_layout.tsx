import { Stack } from "expo-router/stack";

export default function IndonesiaLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="indonesia" options={{ headerShown: false }} />
      <Stack.Screen name="materi" options={{ headerShown: false }} />
      <Stack.Screen name="video/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="tujuan" options={{ headerShown: false }} />
      <Stack.Screen name="contoh" options={{ headerShown: false }} />
      <Stack.Screen name="latihan/pilihan" options={{ headerShown: false }} />
      <Stack.Screen name="latihan/susun" options={{ headerShown: false }} />
      <Stack.Screen name="quiz/index" options={{ headerShown: false }} />
      <Stack.Screen name="quiz/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
