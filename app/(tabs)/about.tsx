import { Stack } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../context/SettingsContext';

export default function About() {
  const { darkMode } = useSettings();

  return (
    <SafeAreaView className={`flex-1 items-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView>
        {/* Header Section */}
        <Text
          className="mt-4 text-center text-3xl text-slate-600"
          style={{ fontFamily: 'CherryBombOne_400Regular' }}>
          About
        </Text>

        <Text className="mb-4 text-2xl font-bold text-slate-600">Yumi</Text>
        <Text className="px-10 text-center leading-6 text-gray-500">
          Yumi is your cute mental wellness companion!
        </Text>

        <View className="mt-10">
          <Text className="text-sm text-gray-400">Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
