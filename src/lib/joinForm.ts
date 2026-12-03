import type { JoinFormValues, NicknameStatus } from '@/types/auth/auth.type';

export const NICKNAME_REGEX = /^[가-힣a-zA-Z0-9]{2,10}$/;
export const NICKNAME_UNCHECKED_MESSAGE = '닉네임 중복 확인을 해주세요.';

export type JoinFormErrors = Partial<Record<keyof JoinFormValues, string>>;

// 숫자만 남겨 "YYYY.MM.DD" 형태로 입력 중에 자동 변환합니다. (최대 8자리)
export const formatBirthInput = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    return [digits.slice(0, 4), digits.slice(4, 6), digits.slice(6, 8)].filter(Boolean).join('.');
};

// 실제 존재하는 날짜이고 1900년 이후, 오늘 이전인지 검사합니다.
export const isValidBirth = (value: string) => {
    const m = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(value);
    if (!m) return false;
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const date = new Date(y, mo - 1, d);
    const exists = date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
    return exists && y >= 1900 && date <= new Date();
};

// 웹 프론트(JoinAdditional, JoinAgreement)와 같은 규칙·문구로 검사합니다.
export const validateJoinForm = (values: JoinFormValues, nicknameStatus: NicknameStatus): JoinFormErrors => {
    const errors: JoinFormErrors = {};
    if (!values.userName.trim()) errors.userName = '이름을 입력해주세요.';

    if (!values.userBirth) errors.userBirth = '생년월일을 입력해주세요.';
    else if (!isValidBirth(values.userBirth)) errors.userBirth = '올바른 생년월일을 입력해 주세요.';

    if (!values.userNickname) errors.userNickname = '닉네임을 입력해주세요.';
    else if (!NICKNAME_REGEX.test(values.userNickname))
        errors.userNickname = '2~10자의 한글, 영문, 숫자만 사용할 수 있어요.';
    else if (nicknameStatus !== 'available') errors.userNickname = NICKNAME_UNCHECKED_MESSAGE;

    if (!values.userPhone) errors.userPhone = '휴대폰 번호를 입력해주세요.';

    if (!values.agreeHealthData) errors.agreeHealthData = '건강 정보 제3자 제공에 동의해주세요.';
    if (!values.agreeTerms) errors.agreeTerms = '서비스 약관에 동의해주세요.';
    return errors;
};
