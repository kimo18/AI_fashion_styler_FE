import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useState } from "react";
import { Platform, View } from "react-native";
import "../global.css";
import { AuthProvider } from "./_ctx";

// Prevent splash from auto-hiding
SplashScreen.preventAutoHideAsync().catch(() => {
  // Handle error silently
});

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Simulate loading resources
        await new Promise(resolve => setTimeout(resolve, 2000)); // 2 seconds
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null; // Keep splash visible
  }

  const content = (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(app)" />
      </Stack>
    </AuthProvider>
  );

  if (Platform.OS === 'web') {
    return (
      <View 
        className="flex-1 w-screen h-screen items-center justify-center bg-beige"
        onLayout={onLayoutRootView}
      >
        <View className="w-full max-w-[428px] h-full max-h-[926px] bg-white overflow-hidden shadow-2xl">
          {content}
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      {content}
    </View>
  );
}
