import { Ionicons } from '@expo/vector-icons';
import { Tabs, router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette, shadow } from '../../../features/tasks/styles/styles';

const links = [
  { route: 'tasks', label: 'Tasks', icon: 'home' },
  { route: 'planner', label: 'Planner', icon: 'calendar' },
  { route: 'progress', label: 'Progress', icon: 'pie-chart' },
  { route: 'categories', label: 'Categories', icon: 'folder-open' },
] as const;

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => (
        <View style={[styles.bar, { paddingBottom: Math.max(8, bottom) }]}>
          <View pointerEvents="none" style={styles.background} />
          {links.map(({ route, label, icon }) => {
            const selected = state.routes[state.index].name === route;
            return (
              <Pressable
                key={route}
                accessibilityRole="tab"
                accessibilityLabel={label}
                aria-selected={selected}
                onPress={() => router.navigate(`/${route}`)}
                style={[styles.tab, route === 'planner' && { marginRight: 68 }]}
              >
                <Ionicons name={icon} size={23} color={selected ? palette.purple : '#B5A2F1'} />
              </Pressable>
            );
          })}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add task"
            onPress={() => router.push('/task/new')}
            style={({ pressed }) => [styles.add, pressed && { opacity: 0.8 }]}
          >
            <Ionicons name="add" color="white" size={30} />
          </Pressable>
        </View>
      )}
    >
      {links.map(link => <Tabs.Screen key={link.route} name={link.route} options={{ title: link.label }} />)}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingTop: 29, marginTop: -24,
  },
  background: {
    position: 'absolute', left: 0, right: 0, bottom: 0, top: 24, backgroundColor: '#F0EAFF',
    borderTopLeftRadius: 20, borderTopRightRadius: 20,
  },
  tab: { flex: 1, height: 48, alignItems: 'center', justifyContent: 'center' },
  add: {
    ...shadow, position: 'absolute', top: 0, left: '50%', marginLeft: -26,
    width: 52, height: 52, borderRadius: 26, backgroundColor: palette.purple,
    alignItems: 'center', justifyContent: 'center', shadowOpacity: 0.28, elevation: 6,
  },
});
