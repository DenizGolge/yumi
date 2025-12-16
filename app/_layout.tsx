import '../global.css';
import '../src/i18n';

import { CherryBombOne_400Regular } from '@expo-google-fonts/cherry-bomb-one';
import { Jua_400Regular, useFonts } from '@expo-google-fonts/jua';
import { Stack } from 'expo-router';
import { SettingsProvider } from './context/SettingsContext';

export default function Layout() {
  const [loaded] = useFonts({
    Jua_400Regular,
    CherryBombOne_400Regular,
  });

  if (!loaded) {
    return null;
  }

  return (
    <SettingsProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </SettingsProvider>
  );
}
