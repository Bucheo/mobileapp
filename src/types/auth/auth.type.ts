// 백엔드 auth_schema.py 의 선언과 맞춥니다.

// 앱 로그인 후 /auth/app/token 으로 받는 토큰
export interface AppTokenDTO {
    access_token: string | null;
    refresh_token: string | null;
}

// 소셜 인증 후 추가 정보를 제출하는 요청 형식입니다. (POST /auth/social/join)
// 이메일과 제공자는 보내지 않습니다. 백엔드가 pending_token 으로 콜백 정보를 찾습니다.
export interface SocialJoinRequestDTO {
    pending_token: string;
    user_name: string;
    // 생년월일 (YYYY-MM-DD)
    user_birth: string;
    user_nickname: string;
    user_phone: string;
    // 필수 약관 동의 (둘 다 true 여야 가입 가능)
    agree_terms: boolean;
    agree_health_data: boolean;
}

// 회원가입 화면의 입력값 (화면 전용, 생년월일은 YYYY.MM.DD)
export interface JoinFormValues {
    userName: string;
    userBirth: string;
    userNickname: string;
    userPhone: string;
    agreeTerms: boolean;
    agreeHealthData: boolean;
}

// 닉네임 중복 확인 상태 (확인을 통과해야 가입 가능)
export type NicknameStatus = 'idle' | 'checking' | 'available' | 'duplicated' | 'error';
