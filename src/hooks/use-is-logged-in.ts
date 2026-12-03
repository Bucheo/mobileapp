import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getAccessToken } from '@/lib/authToken';

/**
 * 기기에 로그인 토큰이 저장돼 있는지 알려 줍니다. 로그인·자동 로그인 모두 토큰을 저장합니다.
 * 확인하는 동안에는 undefined 이고, 화면에 다시 들어올 때마다 새로 확인합니다.
 */
export function useIsLoggedIn() {
    const [loggedIn, setLoggedIn] = useState<boolean>();

    useFocusEffect(
        useCallback(() => {
            let active = true;
            getAccessToken()
                .then((token) => active && setLoggedIn(Boolean(token)))
                .catch(() => active && setLoggedIn(false));
            return () => {
                active = false;
            };
        }, []),
    );

    return loggedIn;
}
