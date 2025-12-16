import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { useState } from 'react';
import { Switch, Text, View } from 'react-native';

export default function Settings() {
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <Stack.Screen options={{ headerShown: false }} />
      {/* Header Section with Cloud and Gear */}
      <View className="items-center rounded-b-[50px] bg-[#E0F2FE] pb-8 pt-16">
        <View className="items-center justify-center">
          {/* Cloud shape simulation */}
          <View className="absolute bottom-0 h-24 w-40 rounded-full bg-white opacity-80" />
          <View className="z-10 rounded-full bg-white p-4 shadow-sm">
            <Ionicons name="settings-outline" size={40} color="#9CA3AF" />
          </View>
        </View>
        {/* Title is hidden in the design or just the icon? Image suggests Icon in cloud. */}
      </View>

      <View className="flex-1 px-8 pt-10">
        {/* Music Setting */}
        <SettingItem
          icon="musical-notes"
          iconColor="#F472B6"
          bgColor="#E0F2FE"
          label="Music"
          value={musicEnabled}
          onValueChange={setMusicEnabled}
          trackColor="#A7F3D0"
          thumbColor="#FBCFE8"
        />

        {/* Sound Effects Setting */}
        <SettingItem
          icon="volume-high"
          iconColor="#A78BFA"
          bgColor="#E0F2FE"
          label="Sound Effects"
          value={sfxEnabled}
          onValueChange={setSfxEnabled}
          trackColor="#FBCFE8"
          thumbColor="#FDE68A"
        />

        {/* Notifications Setting */}
        <SettingItem
          icon="notifications"
          iconColor="#FBBF24"
          bgColor="#E0F2FE"
          label="Notifications"
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor="#FED7AA"
          thumbColor="#9CA3AF"
        />
      </View>
    </View>
  );
}

// Helper Component for Setting Row
const SettingItem = ({
  icon,
  iconColor,
  bgColor,
  label,
  value,
  onValueChange,
  trackColor,
  thumbColor,
}: {
  icon: any;
  iconColor: string;
  bgColor: string;
  label: string;
  value: boolean;
  onValueChange: (val: boolean) => void;
  trackColor: string;
  thumbColor: string;
}) => (
  <View className="mb-8 flex-row items-center justify-between">
    <View className="flex-row items-center">
      <View
        style={{ backgroundColor: bgColor }}
        className="mr-4 h-16 w-16 items-center justify-center rounded-full">
        <Ionicons name={icon} size={32} color={iconColor} />
      </View>
      <Text className="text-xl font-bold text-slate-500">{label}</Text>
    </View>

    <Switch
      trackColor={{ false: '#E5E7EB', true: trackColor }}
      thumbColor={value ? thumbColor : '#f4f3f4'}
      ios_backgroundColor="#E5E7EB"
      onValueChange={onValueChange}
      value={value}
      style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
    />
  </View>
);
