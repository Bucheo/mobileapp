import Constants from 'expo-constants';
import { removePushDevice } from '@/lib/pushDevice';
import { isRunningInExpoGo } from 'expo';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import { clearTokens, getAccessToken, saveTokens } from '@/lib/authToken';
import { useAuthStore } from '@/stores/useAuthStore';
import type { AppTokenDTO, SocialJoinRequestDTO } from '@/types/auth/auth.type';
import type { ApiResponseDTO } from '@/types/common/common.type';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

export type SocialProvider = 'kakao' | 'naver' | 'google';

export type SocialLoginResult =
    | { type: 'success' } // 기존 회원: 로그인 완료 (토큰 저장됨)
    | { type: 'onboarding'; params: Record<string, string> } // 비회원: 추가 정보 입력 필요
    | { type: 'cancel' };

/**
 * 웹 프론트와 같은 백엔드 경로(/auth/kakao, /auth/naver, /auth/google)를 사용하고,
 * app_redirect 로 로그인 후 돌아올 앱 주소를 함께 보냅니다.
 */
export const getSocialLoginUrl = (provider: SocialProvider, appRedirect: string) =>
    `${BACKEND_URL}/auth/${provider}?app_redirect=${encodeURIComponent(appRedirect)}`;

// 백엔드가 앱 주소로 넘겨준 1회용 login_code 를 토큰으로 교환합니다.
const exchangeLoginCodeApi = async (loginCode: string): Promise<AppTokenDTO> => {
    const response = await fetch(`${BACKEND_URL}/auth/app/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login_code: loginCode }),
    });
    if (!response.ok) throw new Error('로그인 시간이 만료되었어요. 다시 시도해 주세요.');
    const result: ApiResponseDTO<AppTokenDTO> = await response.json();
    if (!result.success || !result.data) throw new Error('로그인에 실패했어요. 다시 시도해 주세요.');
    return result.data;
};

/**
 * 로그인 후 앱으로 돌아올 주소를 만듭니다.
 * Expo Go 는 app.json 의 scheme(workspace://)을 열 수 없는데 Linking.createURL 은 그 scheme 을 돌려주므로,
 * Expo Go 에서는 개발 서버 주소로 exp:// 주소를 직접 만듭니다. (개발 빌드/배포 앱은 workspace:// 사용)
 */
const getAppRedirectUrl = () => {
    const hostUri = Constants.expoConfig?.hostUri;
    if (isRunningInExpoGo() && hostUri) {
        return `exp://${hostUri}/--/`;
    }
    return Linking.createURL('/');
};

/**
 * 인앱 브라우저로 소셜 로그인을 진행합니다.
 * 백엔드 콜백이 앱 주소(redirectUrl)로 돌아오면 브라우저가 닫히고 결과 URL의 쿼리로 분기합니다.
 * - ?login_code=...    기존 회원 → 토큰 교환 후 저장
 * - ?pending_token=... 비회원 → 추가 정보 입력(onboarding)
 * - ?error=...         취소/실패
 */
export const socialLoginApi = async (provider: SocialProvider): Promise<SocialLoginResult> => {
    if (!BACKEND_URL) throw new Error('EXPO_PUBLIC_BACKEND_URL 환경 변수가 설정되지 않았습니다.');

    const redirectUrl = getAppRedirectUrl();
    const result = await WebBrowser.openAuthSessionAsync(getSocialLoginUrl(provider, redirectUrl), redirectUrl);
    if (result.type !== 'success') return { type: 'cancel' };

    const params: Record<string, string> = {};
    Object.entries(Linking.parse(result.url).queryParams ?? {}).forEach(([key, value]) => {
        if (typeof value === 'string') params[key] = value;
    });

    if (params.login_code) {
        await saveTokens(await exchangeLoginCodeApi(params.login_code));
        // 로그인 상태로 바꾸면 루트 레이아웃이 로그인 화면을 걷어내고 홈을 한 번만 보여줍니다.
        useAuthStore.getState().setAuthenticated();
        return { type: 'success' };
    }
    if (params.pending_token) return { type: 'onboarding', params };
    return { type: 'cancel' };
};

// 닉네임 중복 확인 (true: 사용 가능)
export const checkDuplicationNicknameApi = async (userNickname: string): Promise<boolean> => {
    const response = await fetch(
        `${BACKEND_URL}/users/check-nickname?user_nickname=${encodeURIComponent(userNickname)}`,
    );
    if (!response.ok) throw new Error('닉네임 중복 확인에 실패했습니다.');
    const result: ApiResponseDTO<boolean> = await response.json();
    if (!result.success || result.data === null) throw new Error('닉네임 중복 확인에 실패했습니다.');
    return result.data;
};

// 소셜 로그인 후 추가 정보를 제출해 회원가입합니다.
export const socialJoinApi = async (joinDto: SocialJoinRequestDTO): Promise<ApiResponseDTO> => {
    const response = await fetch(`${BACKEND_URL}/auth/social/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(joinDto),
    });
    if (!response.ok) {
        // 백엔드 HTTPException 의 detail 메시지를 그대로 보여줍니다. (예: 409 중복, 400 만료)
        const error = await response.json().catch(() => null);
        throw new Error(typeof error?.detail === 'string' ? error.detail : '추가 정보 등록에 실패했습니다.');
    }
    return response.json();
};

/**
 * 로그아웃합니다. 서버에는 access_token 을 블랙리스트에 올리고 refresh_token 을 지우도록 알리고(POST /auth/logout),
 * 서버 요청이 실패해도 기기에 저장된 토큰은 반드시 지웁니다.
 */
export const logoutApi = async (): Promise<void> => {
    try {
        await removePushDevice().catch(() => {});
        const token = await getAccessToken();
        if (token) {
            await fetch(`${BACKEND_URL}/auth/logout`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
            });
        }
    } catch {
        // 네트워크 오류 등은 무시하고 로컬 로그아웃을 진행합니다.
    } finally {
        await clearTokens();
        useAuthStore.getState().setUnauthenticated();
    }
};
