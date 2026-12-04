import { create } from 'zustand';

import { getAccessToken, getRefreshToken } from '@/lib/authToken';

/**
 * 로그인 여부 상태.
 * - loading: 앱 시작 직후 저장된 토큰을 확인하는 중
 * - authenticated: 로그인됨 (로그아웃하기 전까지 토큰이 기기에 저장되어 있어 앱을 다시 켜도 유지)
 * - unauthenticated: 로그인 안 됨
 */
export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

type AuthState = {
    status: AuthStatus;
    hydrate: () => Promise<void>;
    setAuthenticated: () => void;
    setUnauthenticated: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
    status: 'loading',
    hydrate: async () => {
        try {
            // access_token 이 만료됐더라도 refresh_token 이 있으면 첫 API 호출 때 재발급되므로 로그인 상태로 봅니다.
            const [accessToken, refreshToken] = await Promise.all([getAccessToken(), getRefreshToken()]);
            set({ status: accessToken || refreshToken ? 'authenticated' : 'unauthenticated' });
        } catch {
            set({ status: 'unauthenticated' });
        }
    },
    setAuthenticated: () => set({ status: 'authenticated' }),
    setUnauthenticated: () => set({ status: 'unauthenticated' }),
}));
