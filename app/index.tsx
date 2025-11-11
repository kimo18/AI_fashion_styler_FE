import { useEffect, useState } from 'react';
import { View, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
export default function SplashScreen() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate async tasks (authentication, fetch data, etc.)
        await new Promise((resolve) => setTimeout(resolve, 30000));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
        router.replace('/home'); // Navigate to Home and remove splash
      }
    };

    loadData();
  }, []);
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'light' ? DarkTheme : DefaultTheme}>
        <View style={styles.container}>
        <Image
            source={require('../assets/images/icon.png')}
            style={styles.image}
            resizeMode="contain"
        />
        {loading && <ActivityIndicator size="large" color="#be6a6aff" />}
        </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#3a3737ff' },
  image: { width: 200, height: 200 },
});
