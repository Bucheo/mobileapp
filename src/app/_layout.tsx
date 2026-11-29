import '@/global.css';

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { fontAssets } from '@/constants/fonts';
import ReactQueryProvider from '@/providers/ReactQueryProvider';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [loaded, error] = useFonts({
        ...fontAssets,
        // 아이콘이 늦게 나타나지 않도록 아이콘 글꼴도 함께 불러옵니다.
        ...Feather.font,
        ...Ionicons.font,
        ...MaterialCommunityIcons.font,
    });
    const ready = loaded || error !== null;

    useEffect(() => {
        if (ready) SplashScreen.hideAsync();
    }, [ready]);

    if (!ready) return null;

    return (
        <ReactQueryProvider>
            <StatusBar style="dark" />
            <Stack screenOptions={{ headerShown: false }} />
        </ReactQueryProvider>
    );
}
