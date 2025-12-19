import { Stack } from "expo-router";
import 'react-native-gesture-handler';

export default function RootLayout() {
  return (
      <Stack>
        <Stack.Screen name="settings" options={{ headerShown: false }} />
      </Stack>
  );
}
