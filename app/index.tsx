import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Dimensions, Image, ImageSourcePropType, TouchableOpacity, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function Home() {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.05, {
        duration: 3000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, [scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scaleY: scale.value }],
    };
  });

  return (
    <View className="flex-1">
      <StatusBar style="auto" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Background Image */}
      <Image
        source={require('../assets/backgrounds/bg_home.png')}
        style={{ position: 'absolute', width: '100%', height: '100%' }}
        resizeMode="cover"
      />

      {/* Main Content */}
      <View className="relative flex-1 items-center justify-center">
        {/* White background glow/cloud shape behind character */}
        <View className="absolute h-[340px] w-[340px] rounded-full bg-white/40 blur-2xl" />

        {/* Character Image */}
        <Animated.Image
          source={require('../assets/characters/yumi/yumi_base.png')}
          style={[{ width: width * 0.8, height: width * 0.8 }, animatedStyle]}
          resizeMode="contain"
        />
      </View>

      {/* Bottom Action Bar */}
      <View className="w-full flex-row items-center justify-evenly px-4 pb-12">
        {/* Sleepy */}
        <ActionButton imageSource={require('../assets/icons/mood/mood_sleepy.png')} />

        {/* Bored */}
        <ActionButton imageSource={require('../assets/icons/mood/mood_bored.png')} />

        {/* Sad */}
        <ActionButton imageSource={require('../assets/icons/mood/mood_sad.png')} />

        {/* Happy */}
        <ActionButton imageSource={require('../assets/icons/mood/mood_happy.png')} />
      </View>
    </View>
  );
}

// Helper component for buttons
const ActionButton = ({ imageSource }: { imageSource: ImageSourcePropType }) => (
  <TouchableOpacity
    className="items-center justify-center rounded-full border-4 border-white/50 shadow-lg"
    activeOpacity={0.7}>
    <Image source={imageSource} style={{ width: 80, height: 80 }} resizeMode="contain" />
  </TouchableOpacity>
);
