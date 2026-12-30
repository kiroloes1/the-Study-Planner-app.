import React from 'react';
import {
  ActivityIndicator, Image, Pressable, StatusBar, StyleSheet, Text, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import {
  useFonts, Lexend_400Regular, Lexend_600SemiBold, Lexend_700Bold,
} from '@expo-google-fonts/lexend';
import { router } from 'expo-router';

const ui = {
  primary: '#5F33E1',
  inputBg: '#D9CCFF',
  inputBorder: '#A992F5',
  placeholder: '#A38EE0',
  iconCircle: '#B39DF0',
  text: '#000000',
  subtext: '#46424F',
  muted: '#77737F',
  divider: '#8F8F8F',
  danger: '#CE2424',
  white: '#FFFFFF',
};

const fonts = {
  regular: 'Lexend_400Regular',
  semi: 'Lexend_600SemiBold',
  bold: 'Lexend_700Bold',
};

const glows = [
  { id: 'yellow', color: '#FBF3A8', cx: '82%', cy: '6%', r: '38%' },
  { id: 'green', color: '#C9F5D9', cx: '4%', cy: '22%', r: '42%' },
  { id: 'blue', color: '#CFE3FF', cx: '100%', cy: '24%', r: '36%' },
  { id: 'peach', color: '#FFE4CC', cx: '0%', cy: '2%', r: '30%' },
];

const dots = [
  { cx: '30%', cy: '4%', r: 3, color: '#F2E338' },
  { cx: '81%', cy: '3.5%', r: 3, color: '#63C7E6' },
  { cx: '54%', cy: '13%', r: 2, color: '#8C7BEF' },
];

function SoftBackground() {
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" pointerEvents="none">
      <Defs>
        {glows.map((g) => (
          <RadialGradient key={g.id} id={g.id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={g.color} stopOpacity="0.65" />
            <Stop offset="1" stopColor={g.color} stopOpacity="0" />
          </RadialGradient>
        ))}
      </Defs>
      <Rect width="100%" height="100%" fill="#FFFFFF" />
      {glows.map((g) => (
        <Circle key={g.id} cx={g.cx} cy={g.cy} r={g.r} fill={`url(#${g.id})`} />
      ))}
      {dots.map((d, i) => (
        <Circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={d.color} />
      ))}
    </Svg>
  );
}

function ArrowIcon() {
  return (
    <View style={arrowStyles.row}>
      <View style={arrowStyles.line} />
      <Ionicons name="play" size={16} color={ui.white} />
    </View>
  );
}

const arrowStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  line: { width: 8, height: 2.5, backgroundColor: ui.white, marginRight: -1 },
});

type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  rightIcon?: React.ReactNode;
};

function AppButton({ title, onPress, loading, disabled, rightIcon }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        buttonStyles.button,
        pressed && buttonStyles.pressed,
        disabled && buttonStyles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={ui.white} />
      ) : (
        <>
          <Text style={buttonStyles.title}>{title}</Text>
          {rightIcon && <View style={buttonStyles.icon}>{rightIcon}</View>}
        </>
      )}
    </Pressable>
  );
}

const buttonStyles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 14,
    backgroundColor: ui.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: ui.primary,
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
  title: { fontFamily: fonts.semi, fontSize: 18, color: ui.white },
  icon: { position: 'absolute', right: 24 },
});

export default function OnboardingScreen() {
  const [fontsLoaded] = useFonts({ Lexend_400Regular, Lexend_600SemiBold, Lexend_700Bold });
  const insets = useSafeAreaInsets();

  if (!fontsLoaded) return null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <SoftBackground />

      <View
        style={[
          styles.content,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 },
        ]}
      >
        <View style={styles.imageBox}>
          <Image
            source={require('../../../../assets/images/onboarding.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Task Management &{'\n'}To-Do List</Text>
        <Text style={styles.description}>
          This productive tool is designed to help{'\n'}
          you better manage your task{'\n'}
          project-wise conveniently!
        </Text>

        <AppButton
          title="Let’s Start"
          onPress={() => router.push('/login')}
          rightIcon={<ArrowIcon />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 24 },
  imageBox: { flex: 1, marginBottom: 24 },
  image: { width: '100%', height: '100%' },
  title: {
    fontFamily: fonts.bold, fontSize: 23, lineHeight: 30,
    textAlign: 'center', color: ui.text,
  },
  description: {
    fontFamily: fonts.regular, fontSize: 13, lineHeight: 18,
    textAlign: 'center', color: ui.muted,
    marginTop: 20, marginBottom: 32,
  },
});
