import '@/global.css';

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';

import { fontAssets } from '@/constants/fonts';
import ReactQueryProvider from '@/providers/ReactQueryProvider';

SplashScreen.preventAutoHideAsync();
// 웹에서 소셜 로그인 팝업이 앱 주소로 돌아오면 팝업을 닫고 결과를 로그인 화면에 전달합니다. (네이티브에서는 아무 동작 없음)
WebBrowser.maybeCompleteAuthSession();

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
