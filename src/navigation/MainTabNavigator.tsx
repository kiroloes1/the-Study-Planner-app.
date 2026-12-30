import React from 'react';
import HomeScreen from '../features/home/screen/homeScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import TasksScreen from '../features/tasks/screen/TasksScreen';
import PlannerScreen from '../features/planner/screen/PlannerScreen';
import CategoriesScreen from '../features/categories/screen/CategoriesScreen';
import ProgressScreen from '../features/progress/screen/ProgressScreen';

export type MainTabParamList = {
  Tasks: undefined;
  Planner: undefined;
  Categories: undefined;
  Progress: undefined;
  Home: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          height: 66,
          paddingTop: 7,
          paddingBottom: 7,
          borderTopColor: '#E8EAF0',
          backgroundColor: '#FFFFFF',
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
            Tasks: focused ? 'checkbox' : 'checkbox-outline',
            Planner: focused ? 'calendar' : 'calendar-outline',
            Categories: focused ? 'grid' : 'grid-outline',
            Progress: focused ? 'stats-chart' : 'stats-chart-outline',
            Home: focused ? 'home' : 'home-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Planner" component={PlannerScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />


    </Tab.Navigator>
  );
}
