import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import type { MainTabParamList } from '../../../navigation/MainTabNavigator';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLoader from '../../../components/common/AppLoader';
import { AppIcon, type IconName } from '../../../components/common/AppIcon';
import { AppText } from '../../../components/common/AppText';
import { AppBackdrop } from '../../../components/layout/AppBackdrop';
import { CardShadow, Palette } from '../../../constants/design';
import { useHomeOverview } from '../hooks/useHomeOverview';
import type { HomeCategory, HomeTask } from '../types/public.types';
// created by Nat3y
const CATEGORY_COLORS = [Palette.chipPink, Palette.chipLavender, Palette.chipPeach, Palette.chipYellow];
const CATEGORY_ICONS: IconName[] = ['briefcase', 'userOctagon', 'bookOrange', 'bookYellow'];

function CountBadge({ count }: { count: number }) {
  return (
    <View style={styles.countBadge}>
      <AppText size={11} color={Palette.primary} lineHeight={14}>
        {String(count)}
      </AppText>
    </View>
  );
}

function taskCountForCategory(tasks: HomeTask[], categoryId: string | number) {
  return tasks.filter(t => String(t.category_id) === String(categoryId)).length;
}

type HomeNavigation = NavigationProp<MainTabParamList>;

function openCategory(navigation: HomeNavigation, _categoryId: string | number) {
  navigation.navigate('Tasks');
}

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const { overview, loading, error, refresh } = useHomeOverview();
  const { stats, categories, tasks, userName } = overview;
  const [refreshing, setRefreshing] = useState(false);

  const refreshRef = useRef(refresh);
  useEffect(() => {
    refreshRef.current = refresh;
  }, [refresh]);

  useFocusEffect(
    useCallback(() => {
      void refreshRef.current(true);
    }, [])
  );

  const onPullRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh(true);
    setRefreshing(false);
  }, [refresh]);

  const allTasks = tasks ?? [];
  const activeCount = allTasks.filter(t => !t.is_completed).length;
  const cats: HomeCategory[] = categories ?? [];
  const percent = stats?.percent ?? 0;
  const displayName = userName && userName !== 'USER' ? userName : 'USER';

  if (loading) {
    return (
      <View style={styles.container}>
        <AppLoader message="Loading your dashboard…" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppBackdrop variant="app" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onPullRefresh} tintColor={Palette.primary} />
          }
        >
          {/* header */}
          <View style={styles.header}>
            <Image
              source={require('../../../../assets/figma/Ellipse_15_d9d9d9_46x46.png')}
              style={styles.avatar}
            />
            <View style={styles.greeting}>
              <AppText size={14} color={Palette.textPrimary} lineHeight={18}>
                Hello!
              </AppText>
              <AppText weight="semiBold" size={19} color={Palette.textPrimary} lineHeight={24} numberOfLines={1}>
                {displayName.toUpperCase()}
              </AppText>
            </View>
            <AppIcon name="notification" size={24} />
          </View>

          {error && (
            <View style={styles.errorBox}>
              <AppText size={13} color={Palette.danger} style={{ textAlign: 'center' }}>
                {error}
              </AppText>
            </View>
          )}

          {/* progress card */}
          <View style={[styles.progressCard, CardShadow]}>
            <View style={styles.progressLeft}>
              <AppText size={14} color={Palette.white} lineHeight={18}>
                {percent >= 100 ? 'All Done!' : 'Your Today is\nAlmost Done!'}
              </AppText>
              <Pressable style={styles.viewTasks} onPress={() => navigation.navigate('Tasks')}>
                <AppText weight="semiBold" size={14} color={Palette.primary} lineHeight={18}>
                  View Tasks
                </AppText>
              </Pressable>
            </View>
            <View style={styles.ringOuter}>
              <View style={styles.ringInner}>
                <AppText weight="semiBold" size={14} color={Palette.primary}>
                  {`${percent}%`}
                </AppText>
              </View>
            </View>
            <AppIcon name="more" size={24} style={styles.moreIcon} />
          </View>

          {/* in progress */}
          <View style={styles.sectionRow}>
            <AppText weight="semiBold" size={19} color={Palette.textPrimary} lineHeight={24}>
              In Progress
            </AppText>
            <CountBadge count={activeCount} />
          </View>
          {cats.length === 0 ? (
            <AppText size={13} color={Palette.textSecondary} style={{ marginTop: 12 }}>
              {loading ? 'Loading categories…' : 'No categories yet — add a task to get started.'}
            </AppText>
          ) : (
            <View style={styles.duoRow}>
              {cats.slice(0, 2).map((c, i) => (
                <Pressable
                  key={String(c.id)}
                  style={[styles.duoCard, { backgroundColor: i % 2 === 0 ? Palette.cardBlue : Palette.cardPeach }]}
                  onPress={() => openCategory(navigation, c.id)}
                >
                  <View style={[styles.miniChip, { backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }]}>
                    <AppIcon name={CATEGORY_ICONS[i % CATEGORY_ICONS.length]} size={14} />
                  </View>
                  <AppText size={11} color={Palette.textSecondary} lineHeight={14} style={{ marginTop: 8 }} numberOfLines={1}>
                    {c.name}
                  </AppText>
                  <AppText size={14} color={Palette.black} lineHeight={18} style={{ marginTop: 4 }}>
                    {taskCountForCategory(allTasks, c.id)} tasks
                  </AppText>
                </Pressable>
              ))}
            </View>
          )}

          {/* task groups */}
          <View style={[styles.sectionRow, { marginTop: 16 }]}>
            <AppText weight="semiBold" size={19} color={Palette.textPrimary} lineHeight={24}>
              Task Groups
            </AppText>
            <CountBadge count={cats.length} />
          </View>
          <View style={styles.groups}>
            {cats.map((c, i) => (
              <Pressable
                key={String(c.id)}
                style={[styles.groupCard, CardShadow]}
                onPress={() => openCategory(navigation, c.id)}
              >
                <View style={[styles.groupIcon, { backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }]}>
                  <AppIcon name={CATEGORY_ICONS[i % CATEGORY_ICONS.length]} size={20} />
                </View>
                <View style={styles.groupText}>
                  <AppText size={14} color={Palette.textPrimary} lineHeight={18} numberOfLines={1}>
                    {c.name}
                  </AppText>
                  <AppText size={11} color={Palette.textSecondary} lineHeight={14} style={{ marginTop: 4 }}>
                    {taskCountForCategory(allTasks, c.id)} Tasks
                  </AppText>
                </View>
              </Pressable>
            ))}
            {!loading && cats.length === 0 && (
              <AppText size={13} color={Palette.textSecondary} style={{ paddingVertical: 12 }}>
                No task groups yet.
              </AppText>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 16,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  greeting: {
    flex: 1,
  },
  errorBox: {
    marginTop: 16,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  progressCard: {
    marginTop: 24,
    height: 146,
    borderRadius: 24,
    backgroundColor: Palette.primary,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressLeft: {
    flex: 1,
    gap: 18,
  },
  viewTasks: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEE9FF',
    borderRadius: 9,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  ringOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#8764FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: Palette.primarySoftAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  countBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Palette.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  duoRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  duoCard: {
    flex: 1,
    minHeight: 101,
    borderRadius: 19,
    padding: 16,
  },
  miniChip: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groups: {
    marginTop: 16,
    gap: 16,
  },
  groupCard: {
    minHeight: 66,
    borderRadius: 15,
    backgroundColor: Palette.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  groupIcon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupText: {
    flex: 1,
  },
});
