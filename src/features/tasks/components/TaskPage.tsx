import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { type PropsWithChildren, useId, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { dateKey, formatDay } from '../domain/taskRules';
import { useTasks } from '../hooks/useTasks';
import { palette, ui } from '../styles/styles';

const glows = [
  ['5%', '5%', '#C9F5D9'], ['48%', '24%', '#E1D5FF'], ['100%', '47%', '#FFF8A8'],
  ['0%', '69%', '#C8F2FA'], ['52%', '95%', '#FFE4CC'],
];

export function TaskPage({ children, tab }: PropsWithChildren<{ tab?: boolean }>) {
  const prefix = useId();
  return (
    <View style={ui.page}>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none" width="100%" height="100%">
        <Defs>
          {glows.map(([, , color], i) => (
            <RadialGradient key={color} id={`${prefix}glow${i}`} cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={color} stopOpacity={0.42} />
              <Stop offset="100%" stopColor={color} stopOpacity={0} />
            </RadialGradient>
          ))}
        </Defs>
        {glows.map(([cx, cy], i) => (
          <Circle key={cx} cx={cx} cy={cy} r="37%" fill={`url(#${prefix}glow${i})`} />
        ))}
      </Svg>
      <SafeAreaView style={ui.content} edges={tab ? ['top', 'left', 'right'] : undefined}>
        {children}
      </SafeAreaView>
    </View>
  );
}

export function DueTasks() {
  const [visible, setVisible] = useState(false);
  const { tasks, loading, loadError } = useTasks();
  const today = dateKey();
  const due = tasks.filter(task => !task.completed && task.dueDate <= today);

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel="Due and overdue tasks" style={ui.icon} onPress={() => setVisible(true)}>
        <Ionicons name="notifications" size={22} color={palette.ink} />
        {!!due.length && <View style={styles.dot} />}
      </Pressable>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
        <View style={ui.overlay}>
          <View style={ui.dialog}>
            <View style={ui.between}>
              <Text style={ui.title}>Due and overdue</Text>
              <Pressable style={ui.icon} accessibilityRole="button" accessibilityLabel="Close" onPress={() => setVisible(false)}>
                <Ionicons name="close" size={22} />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{ gap: 14 }}>
              {!!loadError && <Text style={ui.error}>{loadError}</Text>}
              {loading && <Text style={ui.text}>Checking tasks…</Text>}
              {!loading && !loadError && !due.length && <Text style={ui.text}>You’re all caught up.</Text>}
              {due.map(task => (
                <View key={task.id}>
                  <Text style={ui.text}>{task.title}</Text>
                  <Text style={ui.label}>{formatDay(task.dueDate)}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

export function TaskHeader({ title, back }: { title: string; back?: () => void }) {
  return (
    <View style={[ui.between, { paddingHorizontal: 14, paddingVertical: 8 }]}>
      <Pressable accessibilityLabel="Back" accessibilityRole="button" style={ui.icon}
        onPress={back ?? (() => router.canGoBack() ? router.back() : router.replace('/tasks'))}>
        <Ionicons name="arrow-back" size={23} color={palette.ink} />
      </Pressable>
      <Text accessibilityRole="header" numberOfLines={1} style={[ui.title, { flexShrink: 1 }]}>{title}</Text>
      <DueTasks />
    </View>
  );
}

const styles = StyleSheet.create({
  dot: { position: 'absolute', right: 9, top: 8, width: 9, height: 9, borderRadius: 5, backgroundColor: palette.purple, borderWidth: 1.5, borderColor: 'white' },
});
