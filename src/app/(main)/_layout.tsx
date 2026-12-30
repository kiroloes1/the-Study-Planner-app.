import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { Redirect, Stack } from 'expo-router';
import { useFonts, Lexend_400Regular, Lexend_500Medium, Lexend_600SemiBold, Lexend_700Bold } from '@expo-google-fonts/lexend';
import { TasksContext, useTaskStore } from '../../features/tasks/hooks/useTasks';
import { tasksService } from '../../features/tasks/service/tasks.service';
import { tokenStorage } from '../../services/storage/tokenStorage';

function TaskRoutes() {
  const store = useTaskStore(tasksService);
  return (
    <TasksContext.Provider value={store}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </TasksContext.Provider>
  );
}

export default function MainLayout() {
  const [signedIn, setSignedIn] = useState<boolean>();
  const [loaded, error] = useFonts({
    Lexend_400Regular, Lexend_500Medium, Lexend_600SemiBold, Lexend_700Bold,
  });

  useEffect(() => {
    tokenStorage.getToken().then(token => setSignedIn(!!token)).catch(() => setSignedIn(false));
  }, []);

  if (signedIn === undefined || (!loaded && !error)) return <ActivityIndicator style={{ flex: 1 }} />;
  if (!signedIn) return <Redirect href="/login" />;
  return <TaskRoutes />;
}
