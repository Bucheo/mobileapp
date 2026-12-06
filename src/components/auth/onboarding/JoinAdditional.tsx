import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native';

import type { JoinFormErrors } from '@/lib/joinForm';
import { colors } from '@/styles/tokens';
import type { JoinFormValues, NicknameStatus } from '@/types/auth/auth.type';

interface JoinAdditionalProps {
    email: string;
    values: JoinFormValues;
    errors: JoinFormErrors;
    nicknameStatus: NicknameStatus;
    onChange: <K extends keyof JoinFormValues>(key: K, value: JoinFormValues[K]) => void;
    onCheckNickname: () => void;
}

const inputClass =
    'h-[52px] rounded-[12px] border border-outline bg-white px-[16px] font-pretendard text-[16px] text-ink';

function Field({ label, required, message, children }: {
    label: string;
    required?: boolean;
    message?: { text: string; tone: 'hint' | 'error' | 'success' };
    children: ReactNode;
}) {
    const toneClass =
        message?.tone === 'error' ? 'text-red-500' : message?.tone === 'success' ? 'text-brand-deep' : 'text-muted';
    return (
        <View>
            <Text className="mb-[10px] font-pretendard-bold text-[15px] leading-[22px] text-ink">
                {label}
                {required && <Text className="text-brand">{'  '}*</Text>}
            </Text>
            {children}
            {message && (
                <Text className={`mt-[8px] font-pretendard text-[12px] leading-[17px] ${toneClass}`}>
                    {message.text}
                </Text>
            )}
        </View>
    );
}

/** 세로로 쌓인 칸에서 flex-1 을 쓰면 아래 문구(오류·안내)가 생길 때 높이가 달라지므로, 가로 배치일 때만 늘립니다. */
function Input({ grow, ...props }: TextInputProps & { grow?: boolean }) {
    return (
        <TextInput
            placeholderTextColor={colors.placeholder}
            className={grow ? `${inputClass} flex-1` : inputClass}
            {...props}
        />
    );
}

const hint = (text: string) => ({ text, tone: 'hint' as const });
const error = (text: string) => ({ text, tone: 'error' as const });

/** 회원가입 추가 정보 입력란 (웹 프론트 JoinAdditional 과 같은 항목·규칙) */
export default function JoinAdditional({
    email,
    values,
    errors,
    nicknameStatus,
    onChange,
    onCheckNickname,
}: JoinAdditionalProps) {
    const nicknameMessage = errors.userNickname
        ? error(errors.userNickname)
        : nicknameStatus === 'available'
          ? { text: '사용 가능한 닉네임입니다.', tone: 'success' as const }
          : nicknameStatus === 'duplicated'
            ? error('이미 사용 중인 닉네임입니다.')
            : nicknameStatus === 'error'
              ? error('중복 확인에 실패했어요. 잠시 후 다시 시도해 주세요.')
              : hint('2~10자의 한글, 영문, 숫자만 사용할 수 있어요.');

    return (
        <View className="gap-[24px]">
            {/* 이메일 (소셜 로그인 계정 이메일, 변경 불가) */}
            <Field label="이메일">
                <View className="h-[52px] flex-row items-center rounded-[12px] bg-field pl-[16px] pr-[10px]">
                    <Text
                        numberOfLines={1}
                        className="flex-1 font-pretendard text-[16px] text-muted"
                        accessibilityLabel={`이메일 ${email}, 변경 불가`}
                    >
                        {email || '-'}
                    </Text>
                    <View className="rounded-full bg-line-strong px-[12px] py-[4px]">
                        <Text className="font-pretendard-medium text-[12px] leading-[16px] text-body">변경 불가</Text>
                    </View>
                </View>
                <View className="mt-[8px] flex-row items-center gap-[2px]">
                    <Text className="font-pretendard text-[12px] leading-[17px] text-muted">
                        소셜 로그인 계정의 이메일은 변경할 수 없어요.
                    </Text>
                    <Ionicons name="lock-closed" size={12} color={colors.muted} />
                </View>
            </Field>

            <Field label="이름" required message={errors.userName ? error(errors.userName) : undefined}>
                <Input
                    value={values.userName}
                    onChangeText={(text) => onChange('userName', text)}
                    placeholder="이름을 입력해 주세요"
                    autoComplete="name"
                    textContentType="name"
                    returnKeyType="next"
                />
            </Field>

            <Field label="닉네임" required message={nicknameMessage}>
                <View className="flex-row gap-[8px]">
                    <Input
                        grow
                        value={values.userNickname}
                        onChangeText={(text) => onChange('userNickname', text)}
                        placeholder="커뮤니티에서 사용할 닉네임"
                        autoCapitalize="none"
                        autoCorrect={false}
                        maxLength={10}
                    />
                    <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ disabled: nicknameStatus === 'checking' }}
                        disabled={nicknameStatus === 'checking'}
                        onPress={onCheckNickname}
                        className={`h-[52px] w-[92px] items-center justify-center rounded-[12px] border border-outline bg-white active:bg-field ${nicknameStatus === 'checking' ? 'opacity-50' : ''}`}
                    >
                        <Text className="font-pretendard-bold text-[16px] text-brand">
                            {nicknameStatus === 'checking' ? '확인 중' : '중복 확인'}
                        </Text>
                    </Pressable>
                </View>
            </Field>

            <Field
                label="전화번호"
                required
                message={errors.userPhone ? error(errors.userPhone) : hint('숫자만 입력해 주세요.')}
            >
                <Input
                    value={values.userPhone}
                    onChangeText={(text) => onChange('userPhone', text)}
                    placeholder="010-1234-5678"
                    keyboardType="number-pad"
                    autoComplete="tel"
                    textContentType="telephoneNumber"
                    maxLength={11}
                />
            </Field>

            {/* 생년월일 (숫자 8자리를 입력하면 YYYY.MM.DD 로 자동 변환) */}
            <Field
                label="생년월일"
                required
                message={errors.userBirth ? error(errors.userBirth) : hint('숫자 8자리로 입력해 주세요. (예: 19950315)')}
            >
                <Input
                    value={values.userBirth}
                    onChangeText={(text) => onChange('userBirth', text)}
                    placeholder="YYYY.MM.DD"
                    keyboardType="number-pad"
                    autoComplete="birthdate-full"
                    maxLength={10}
                />
            </Field>
        </View>
    );
}
