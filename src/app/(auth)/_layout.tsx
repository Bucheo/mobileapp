import { Redirect, Stack } from 'expo-router';
import { useEffect, useState } from 'react';

import { getAccessToken } from '@/lib/authToken';

/**
 * 로그인·회원가입 화면 묶음.
 * 이미 로그인한 상태(토큰이 있는 상태)에서는 이 화면들을 보여주지 않고 홈으로 보냅니다.
 * (홈에서 이전 버튼을 눌러 로그인 화면으로 돌아가는 일을 막습니다)
 */
export default function AuthLayout() {
    // undefined: 확인 중, true: 로그인됨, false: 로그인 안 됨
    const [loggedIn, setLoggedIn] = useState<boolean | undefined>(undefined);

    useEffect(() => {
        let cancelled = false;
        getAccessToken()
            .then((token) => {
                if (!cancelled) setLoggedIn(Boolean(token));
            })
            .catch(() => {
                if (!cancelled) setLoggedIn(false);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    if (loggedIn === undefined) return null;
    if (loggedIn) return <Redirect href="/" />;

    return <Stack screenOptions={{ headerShown: false }} />;
}
