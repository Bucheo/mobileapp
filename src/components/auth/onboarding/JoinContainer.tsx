import { useMutation } from '@tanstack/react-query';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { checkDuplicationNicknameApi, socialJoinApi } from '@/api/auth/auth.api';
import { formatPhone } from '@/lib/format';
import {
    formatBirthInput,
    NICKNAME_REGEX,
    NICKNAME_UNCHECKED_MESSAGE,
    validateJoinForm,
    type JoinFormErrors,
} from '@/lib/joinForm';
import PullToRefresh from '@/components/common/PullToRefresh';
import { layout } from '@/styles/tokens';
import type { JoinFormValues, NicknameStatus } from '@/types/auth/auth.type';

import JoinAdditional from './JoinAdditional';
import JoinAgreement from './JoinAgreement';

const INITIAL_VALUES: JoinFormValues = {
    userName: '',
    userBirth: '',
    userNickname: '',
    userPhone: '',
    agreeTerms: false,
    agreeHealthData: false,
};

/** 회원가입 컨테이너: 폼 상태/제출을 관리하고 추가 정보 입력란과 약관 동의란을 합칩니다. */
export default function JoinContainer() {
    const insets = useSafeAreaInsets();
    // 백엔드 콜백이 앱 주소로 넘겨준 값 (pending_token: 10분 유효, 1회 사용)
    const { user_email: userEmail = '', pending_token: pendingToken = '' } = useLocalSearchParams<{
        user_email?: string;
        pending_token?: string;
    }>();

    const [values, setValues] = useState<JoinFormValues>(INITIAL_VALUES);
    const [nicknameStatus, setNicknameStatus] = useState<NicknameStatus>('idle');
    // 웹과 같이 처음 제출하기 전에는 오류를 숨기고, 제출한 뒤에는 입력할 때마다 다시 검사합니다.
    const [submitted, setSubmitted] = useState(false);
    // 제출 전이라도 중복 확인을 누르면 닉네임 형식 오류만 보여줍니다.
    const [nicknameTouched, setNicknameTouched] = useState(false);
    const latestNickname = useRef('');

    const allErrors = validateJoinForm(values, nicknameStatus);
    const errors: JoinFormErrors = submitted
        ? allErrors
        : nicknameTouched && nicknameStatus === 'idle' && allErrors.userNickname !== NICKNAME_UNCHECKED_MESSAGE
          ? { userNickname: allErrors.userNickname }
          : {};

    const onChange = <K extends keyof JoinFormValues>(key: K, value: JoinFormValues[K]) => {
        let next = value;
        if (key === 'userBirth') next = formatBirthInput(value as string) as JoinFormValues[K];
        // 숫자 이외의 문자는 지우고 사이에 "-" 를 넣습니다.
        if (key === 'userPhone') next = formatPhone(value as string) as JoinFormValues[K];
        // 닉네임을 바꾸면 이전 중복 확인 결과는 무효가 됩니다.
        if (key === 'userNickname') {
            latestNickname.current = value as string;
            setNicknameStatus('idle');
        }
        setValues((prev) => ({ ...prev, [key]: next }));
    };

    // 닉네임 형식을 먼저 검사한 뒤 서버에 중복 여부를 묻습니다.
    const onCheckNickname = async () => {
        const nickname = values.userNickname;
        setNicknameTouched(true);
        if (!NICKNAME_REGEX.test(nickname)) {
            setNicknameStatus('idle');
            return;
        }
        setNicknameStatus('checking');
        try {
            const available = await checkDuplicationNicknameApi(nickname);
            // 확인하는 동안 닉네임이 바뀌었으면 이전 결과는 버립니다.
            if (latestNickname.current !== nickname) return;
            setNicknameStatus(available ? 'available' : 'duplicated');
        } catch {
            if (latestNickname.current !== nickname) return;
            setNicknameStatus('error');
        }
    };

    const joinMutation = useMutation({
        mutationFn: socialJoinApi,
        onSuccess: () => {
            Alert.alert('회원가입 완료', '다시 로그인해 주세요.');
            router.replace('/login');
        },
    });

    const onSubmit = () => {
        setSubmitted(true);
        if (!pendingToken || joinMutation.isPending) return;
        if (Object.keys(allErrors).length > 0) return;

        // 백엔드 SocialJoinRequestDTO 형식(snake_case)으로 변환합니다.
        // 이메일과 제공자는 보내지 않습니다. (백엔드가 pending_token 으로 찾음)
        joinMutation.mutate({
            pending_token: pendingToken,
            user_name: values.userName.trim(),
            // 화면 입력 형식(YYYY.MM.DD)을 서버 형식(YYYY-MM-DD)으로 변환
            user_birth: values.userBirth.replace(/\./g, '-'),
            user_nickname: values.userNickname,
            // 서버에는 숫자만 보냅니다.
            user_phone: values.userPhone.replace(/\D/g, ''),
            agree_terms: values.agreeTerms,
            agree_health_data: values.agreeHealthData,
        });
    };

    return (
        <View className="flex-1 items-center bg-white">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1, width: '100%', maxWidth: layout.maxWidth }}
            >
                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    refreshControl={<PullToRefresh />}
                    contentContainerStyle={{
                        paddingTop: insets.top + 56,
                        paddingBottom: insets.bottom + 32,
                        paddingHorizontal: 20,
                    }}
                >
                    {/* 로고 */}
                    <View className="flex-row items-center justify-center gap-[6px]" accessibilityLabel="NESTEP">
                        <Image
                            source={require('@/assets/images/login/nestep_main_icon.png')}
                            style={{ width: 36, height: 35 }}
                            contentFit="contain"
                        />
                        <Text className="font-nanum-round-extrabold text-[30px] leading-[36px] text-brand">
                            NESTEP
                        </Text>
                    </View>

                    {/* 타이틀 */}
                    <View className="mt-[24px] items-center">
                        <View className="rounded-full bg-mint px-[14px] py-[6px]">
                            <Text className="font-pretendard-semibold text-[13px] leading-[18px] text-brand">
                                마지막 단계
                            </Text>
                        </View>
                        <Text
                            accessibilityRole="header"
                            className="mt-[14px] font-pretendard-bold text-[20px] leading-[28px] text-ink"
                        >
                            추가 정보를 입력해 주세요
                        </Text>
                        <Text className="mt-[10px] text-center font-pretendard text-[15px] leading-[23px] text-ink">
                            처음 오셨네요!{'\n'}NESTEP을 시작하기 전에 몇 가지만 알려주세요.
                        </Text>
                    </View>

                    <View className="mt-[36px] gap-[24px]">
                        <JoinAdditional
                            email={userEmail}
                            values={values}
                            errors={errors}
                            nicknameStatus={nicknameStatus}
                            onChange={onChange}
                            onCheckNickname={onCheckNickname}
                        />
                        <JoinAgreement
                            agreeHealthData={values.agreeHealthData}
                            agreeTerms={values.agreeTerms}
                            errors={errors}
                            onToggle={(key) => onChange(key, !values[key])}
                        />
                    </View>

                    <View className="mt-[28px] gap-[10px]">
                        {!pendingToken && (
                            <Text className="text-center font-pretendard text-[13px] leading-[18px] text-red-500">
                                잘못된 접근이거나 입력 시간이 만료되었습니다. 다시 로그인해 주세요.
                            </Text>
                        )}
                        {joinMutation.isError && (
                            <Text className="text-center font-pretendard text-[13px] leading-[18px] text-red-500">
                                {joinMutation.error.message}
                            </Text>
                        )}
                        <Pressable
                            accessibilityRole="button"
                            accessibilityState={{ disabled: joinMutation.isPending, busy: joinMutation.isPending }}
                            disabled={joinMutation.isPending}
                            onPress={onSubmit}
                            className={`h-[52px] items-center justify-center rounded-full active:opacity-90 ${
                                joinMutation.isPending ? 'bg-disabled' : 'bg-brand'
                            }`}
                        >
                            {joinMutation.isPending ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text className="font-pretendard-bold text-[16px] text-white">NESTEP 시작하기</Text>
                            )}
                        </Pressable>
                        {!pendingToken && (
                            <Pressable
                                accessibilityRole="button"
                                onPress={() => router.replace('/login')}
                                className="h-[48px] items-center justify-center"
                            >
                                <Text className="font-pretendard-bold text-[14px] text-body underline">
                                    로그인 화면으로 돌아가기
                                </Text>
                            </Pressable>
                        )}
                    </View>

                    {/* TODO: 약관 화면이 준비되면 연결합니다. (웹 프론트도 아직 "#") */}
                    <View className="mt-[20px] flex-row justify-center gap-[12px]">
                        <Text className="font-pretendard text-[13px] leading-[18px] text-muted">이용약관</Text>
                        <Text className="font-pretendard-bold text-[13px] leading-[18px] text-body">
                            개인정보처리방침
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
