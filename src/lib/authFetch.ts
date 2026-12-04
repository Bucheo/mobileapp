import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from '@/lib/authToken';
import { useAuthStore } from '@/stores/useAuthStore';
import type { ApiResponseDTO } from '@/types/common/common.type';
import type { AppTokenDTO } from '@/types/auth/auth.type';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

export const LOGIN_REQUIRED_MESSAGE = '로그인이 필요해요. 다시 로그인해 주세요.';

// 백엔드 POST /auth/app/refresh: 본문의 refresh_token 으로 access_token 을 다시 받습니다.
export const refreshAccessToken = async (): Promise<boolean> => {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) return false;
    try {
        const response = await fetch(`${BACKEND_URL}/auth/app/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: refreshToken }),
        });
        if (!response.ok) return false;
        const result: ApiResponseDTO<AppTokenDTO> = await response.json();
        if (!result.data?.access_token) return false;
        await saveTokens({ access_token: result.data.access_token });
        return true;
    } catch {
        return false;
    }
};

const request = async (path: string, init: RequestInit): Promise<Response> => {
    const token = await getAccessToken();
    const headers = new Headers(init.headers);
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return fetch(`${BACKEND_URL}${path}`, { ...init, headers });
};

/**
 * 로그인 토큰(Authorization: Bearer)을 붙여 백엔드에 요청합니다.
 * 401 이면 refresh_token 으로 access_token 을 재발급해 한 번 다시 시도하고,
 * 재발급에도 실패하면 저장된 토큰을 지우고 로그인 화면으로 보냅니다.
 */
export const authFetch = async (path: string, init: RequestInit = {}): Promise<Response> => {
    let response = await request(path, init);
    if (response.status !== 401) return response;

    if (await refreshAccessToken()) {
        response = await request(path, init);
        if (response.status !== 401) return response;
    }

    await clearTokens();
    // 로그아웃 상태로 바꾸면 루트 레이아웃이 로그인 화면으로 보냅니다.
    useAuthStore.getState().setUnauthenticated();
    throw new Error(LOGIN_REQUIRED_MESSAGE);
};
