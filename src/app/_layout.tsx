import { NotoNastaliqUrdu_400Regular } from '@expo-google-fonts/noto-nastaliq-urdu/400Regular';
import { NotoNastaliqUrdu_700Bold } from '@expo-google-fonts/noto-nastaliq-urdu/700Bold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AppStateProvider, useAppState } from '@/context';
import { Colors } from '@/theme';

SplashScreen.preventAutoHideAsync();

const tarbiyahNavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primaryGreen,
    background: Colors.warmCream,
    card: Colors.white,
    text: Colors.primaryText,
    border: Colors.outlineSubtle,
    notification: Colors.primaryGreen,
  },
};

function RootNavigator({ fontsReady }: { fontsReady: boolean }) {
  const { isHydrated } = useAppState();

  useEffect(() => {
    if (fontsReady && isHydrated) {
      void SplashScreen.hideAsync();
    }
  }, [fontsReady, isHydrated]);

  if (!fontsReady || !isHydrated) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.warmCream },
        animation: 'fade',
      }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="article/[id]" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="activity/[id]" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="activity/complete" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="community/create" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="community/[id]" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="profile/children" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="profile/edit" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="profile/settings" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="profile/delete-account" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="notifications" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="support" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="bookmarks" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen
        name="ui-showcase"
        options={{
          animation: 'slide_from_right',
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    NotoNastaliqUrdu_400Regular,
    NotoNastaliqUrdu_700Bold,
  });

  const fontsReady = fontsLoaded || Boolean(fontError);

  return (
    <AppStateProvider>
      <ThemeProvider value={tarbiyahNavigationTheme}>
        <StatusBar style="dark" />
        <RootNavigator fontsReady={fontsReady} />
      </ThemeProvider>
    </AppStateProvider>
  );
}
