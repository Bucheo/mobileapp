import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { BackHandler, Pressable, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { logoutApi } from '@/api/auth/auth.api';
import { getCurrentPregnancyApi } from '@/api/pregnancies/pregnancy.api';
import PullToRefresh from '@/components/common/PullToRefresh';
import { colors } from '@/styles/tokens';


export default function HomeScreen() {
    const [loggingOut, setLoggingOut] = useState(false);
    const [pregnancyId, setPregnancyId] = useState<number | null>(null);
    const [pregnancyLoading, setPregnancyLoading] = useState(true);

    // 홈에서는 이전 버튼으로 로그인 화면 등으로 돌아가지 않습니다. (안드로이드는 앱 종료, iOS는 뒤로 밀기 제스처 비활성화)
    useFocusEffect(
        useCallback(() => {
            const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
                BackHandler.exitApp();
                return true;
            });
            return () => subscription.remove();
        }, []),
    );

    // 화면에 다시 돌아올 때마다 현재 임신 정보를 확인해, 등록/수정 버튼 동작을 정합니다.
    useFocusEffect(
        useCallback(() => {
            let active = true;
            setPregnancyLoading(true);
            getCurrentPregnancyApi()
                .then((result) => {
                    if (active) setPregnancyId(result.data?.id ?? null);
                })
                .catch(() => {
                    if (active) setPregnancyId(null);
                })
                .finally(() => {
                    if (active) setPregnancyLoading(false);
                });
            return () => {
                active = false;
            };
        }, []),
    );

    // 당겨서 새로고침할 때는 버튼을 잠그지 않고, 실패하면 알고 있던 값을 그대로 둡니다.
    const refreshPregnancy = () =>
        getCurrentPregnancyApi()
            .then((result) => setPregnancyId(result.data?.id ?? null))
            .catch(() => {});

    const handlePregnancyPress = () => {
        if (pregnancyId !== null) {
            router.push({
                pathname: '/pregnancies/[pregnancyId]/update',
                params: { pregnancyId: String(pregnancyId) },
            });
        } else {
            router.push('/pregnancies/new');
        }
    };

    // 임신 정보가 있으면 그 임신의 홈으로, 없으면 임신 정보가 없는 홈으로 갑니다.
    const handleHomePress = () => {
        if (pregnancyId !== null) {
            router.push({ pathname: '/pregnancies/[pregnancyId]', params: { pregnancyId: String(pregnancyId) } });
        } else {
            router.push('/pregnancies');
        }
    };

    const handleLogout = async () => {
        if (loggingOut) return;
        setLoggingOut(true);
        // 토큰 삭제 후 로그아웃 상태로 바뀌면 루트 레이아웃이 로그인 화면으로 보냅니다.
        await logoutApi();
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
            <ScrollView
                contentContainerClassName="grow justify-center gap-4 px-6 py-6"
                refreshControl={<PullToRefresh onRefresh={refreshPregnancy} />}
            >
                <Text className="mb-4 font-pretendard-bold text-2xl text-ink">
                    NESTEP
                </Text>

                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: pregnancyLoading, busy: pregnancyLoading }}
                    disabled={pregnancyLoading}
                    onPress={handleHomePress}
                    className="rounded-2xl bg-brand p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-white">홈</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push('/community')}
                    className="rounded-2xl border border-brand bg-white p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">
                        커뮤니티
                    </Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push('/facilities')}
                    className="rounded-2xl border border-brand bg-surface p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">
                        지도 · 주변 의료기관
                    </Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: pregnancyLoading, busy: pregnancyLoading }}
                    disabled={pregnancyLoading}
                    onPress={handlePregnancyPress}
                    className="rounded-2xl border border-brand bg-white p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">
                        {pregnancyLoading
                            ? '임신 정보 확인 중...'
                            : pregnancyId !== null
                              ? '임신 정보 수정'
                              : '임신 정보 등록'}
                    </Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push('/my')}
                    className="rounded-2xl border border-brand bg-white p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">
                        마이페이지
                    </Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push('/notifications')}
                    className="rounded-2xl border border-brand bg-white p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">알림 기록</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: loggingOut, busy: loggingOut }}
                    disabled={loggingOut}
                    onPress={handleLogout}
                    className="rounded-2xl border border-brand bg-white p-5 active:opacity-70"
                >
                    <Text className="font-pretendard-bold text-base text-brand">
                        {loggingOut ? '로그아웃 중...' : '로그아웃'}
                    </Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}
