import { Stack } from 'expo-router';
import { Image, Text, View } from 'react-native';

import { useSettings } from '../context/SettingsContext';

export default function About() {
  const { darkMode } = useSettings();

  return (
    <View className={`flex-1 items-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header Section */}
      <View className="mb-10 w-full items-center rounded-b-[50px] bg-[#E0F2FE] pb-8 pt-16">
        <View className="rounded-full bg-white p-4 shadow-sm">
          <Image
            source={require('../../assets/icons/tab/icon_about.png')}
            style={{ width: 40, height: 40 }}
            resizeMode="contain"
          />
        </View>
      </View>

      <Text className="mb-4 text-2xl font-bold text-slate-600">About MizuPom</Text>
      <Text className="px-10 text-center leading-6 text-gray-500">
        MizuPom is your cute hydration companion using Aiko to keep you motivated!
      </Text>

      <View className="mt-10">
        <Text className="text-sm text-gray-400">Version 1.0.0</Text>
      </View>
    </View>
  );
}
