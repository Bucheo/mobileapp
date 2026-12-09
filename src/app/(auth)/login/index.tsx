import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { socialLoginApi, type SocialProvider } from '@/api/auth/auth.api';
import PullToRefresh from '@/components/common/PullToRefresh';
import { layout } from '@/styles/tokens';

const LOGIN_BUTTONS: {
    provider: SocialProvider;
    label: string;
    icon: number;
    iconSize: number;
    className: string;
    textClassName: string;
    spinnerColor: string;
}[] = [
    {
        provider: 'kakao',
        label: '카카오로 로그인',
        icon: require('@/assets/images/login/kakao.png'),
        iconSize: 22,
        className: 'bg-[#FFE000]',
        textClassName: 'text-[#191919]',
        spinnerColor: '#191919',
    },
    {
        provider: 'naver',
        label: '네이버로 로그인',
        icon: require('@/assets/images/login/naver.png'),
        iconSize: 17,
        className: 'bg-[#04C40B]',
        textClassName: 'text-white',
        spinnerColor: '#FFFFFF',
    },
    {
        provider: 'google',
        label: '구글로 로그인',
        icon: require('@/assets/images/login/google.png'),
        iconSize: 18,
        className: 'border border-[#DCDCDC] bg-white',
        textClassName: 'text-[#222222]',
        spinnerColor: '#222222',
    },
];

export default function LoginScreen() {
    const insets = useSafeAreaInsets();
    const [pending, setPending] = useState<SocialProvider | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (provider: SocialProvider) => {
        if (pending) return;
        setPending(provider);
        setError(null);
        try {
            const result = await socialLoginApi(provider);
            // 로그인 성공 시 화면 전환은 루트 레이아웃(Stack.Protected)이 처리하므로 직접 이동하지 않습니다.
            if (result.type === 'onboarding')
                router.replace({ pathname: '/onboarding', params: result.params });
        } catch (e) {
            setError(e instanceof Error ? e.message : '로그인에 실패했어요. 다시 시도해 주세요.');
        } finally {
            setPending(null);
        }
    };

    return (
        <ScrollView
            className="flex-1 bg-white"
            contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }}
            refreshControl={<PullToRefresh />}
        >
            <View
                className="flex-1 w-full px-[20px]"
                style={{
                    maxWidth: layout.maxWidth,
                    paddingTop: insets.top,
                    paddingBottom: insets.bottom + 48,
                }}
            >
                <View className="flex-1 items-center pt-[72px]">
                    <View
                        className="flex-row items-center gap-[6px]"
                        accessibilityRole="header"
                        accessibilityLabel="NESTEP"
                    >
                        <Image
                            source={require('@/assets/images/login/nestep_main_icon.png')}
                            style={{ width: 36, height: 35 }}
                            contentFit="contain"
                        />
                        <Text className="font-nanum-round-extrabold text-[30px] leading-[36px] text-brand">
                            NESTEP
                        </Text>
                    </View>

                    <View className="mt-[56px] flex-row items-center gap-[4px]">
                        <Text className="font-pretendard-bold text-[20px] leading-[28px] text-ink">
                            환영해요!
                        </Text>
                        <Image
                            source={require('@/assets/images/login/wave.png')}
                            style={{ width: 20, height: 20 }}
                            contentFit="contain"
                        />
                    </View>
                    <Text className="mt-[12px] text-center font-pretendard text-[15px] leading-[23px] text-body">
                        오늘의 기분부터 아기의 작은 변화까지,{'\n'}함께한 하루를 차곡차곡 담아보세요.
                    </Text>
                </View>

                <View className="gap-[10px]">
                    {LOGIN_BUTTONS.map((button) => (
                        <Pressable
                            key={button.provider}
                            accessibilityRole="button"
                            accessibilityLabel={button.label}
                            accessibilityState={{ disabled: pending !== null, busy: pending === button.provider }}
                            disabled={pending !== null}
                            onPress={() => handleLogin(button.provider)}
                            className={`h-[52px] flex-row items-center justify-center gap-[8px] rounded-[10px] active:opacity-80 ${button.className}`}
                        >
                            {pending === button.provider ? (
                                <ActivityIndicator color={button.spinnerColor} />
                            ) : (
                                <>
                                    <Image
                                        source={button.icon}
                                        style={{ width: button.iconSize, height: button.iconSize }}
                                        contentFit="contain"
                                    />
                                    <Text
                                        className={`font-pretendard-bold text-[16px] leading-[22px] ${button.textClassName}`}
                                    >
                                        {button.label}
                                    </Text>
                                </>
                            )}
                        </Pressable>
                    ))}
                </View>

                {error && (
                    <Text className="mt-[12px] text-center font-pretendard text-[13px] leading-[18px] text-like">
                        {error}
                    </Text>
                )}

                {/* TODO: 약관 화면이 준비되면 연결합니다. (웹 프론트도 아직 "#") */}
                <View className="mt-[40px] flex-row justify-center gap-[12px]">
                    <Text className="font-pretendard text-[13px] leading-[18px] text-muted">이용약관</Text>
                    <Text className="font-pretendard-bold text-[13px] leading-[18px] text-body">
                        개인정보처리방침
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}
