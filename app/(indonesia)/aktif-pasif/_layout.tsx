import { Stack } from "expo-router/stack";

export default function AktifPasifLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="materi" options={{ headerShown: false }} />
      <Stack.Screen name="video" options={{ headerShown: false }} />
      <Stack.Screen name="latihan/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="latihan/susun" options={{ headerShown: false }} />
      <Stack.Screen name="latihan/pilihan" options={{ headerShown: false }} />
      <Stack.Screen name="quiz/index" options={{ headerShown: false }} />
      <Stack.Screen name="quiz/susun" options={{ headerShown: false }} />
      <Stack.Screen name="quiz/pilihan" options={{ headerShown: false }} />
      <Stack.Screen name="quiz/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
