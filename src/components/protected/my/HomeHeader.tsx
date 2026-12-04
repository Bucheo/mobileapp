import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { Alert, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/styles/tokens';

const logo = require('@/assets/images/login/nestep_main_icon.png');

/** 홈 상단 헤더: 가운데 로고, 오른쪽에 마이페이지·캘린더 바로가기 */
export default function HomeHeader({ pregnancyId }: { pregnancyId?: string }) {
    const insets = useSafeAreaInsets();

    function openCalendar() {
        if (pregnancyId === undefined) {
            Alert.alert('안내', '임신 정보를 먼저 등록해 주세요.');
            return;
        }
        router.push(`/pregnancies/${pregnancyId}/calendar` as Href);
    }

    return (
        <View style={{ paddingTop: insets.top }}>
            <View className="h-[48px] flex-row items-center px-[16px]">
                {/* 로고를 가운데 두기 위해 오른쪽 아이콘 영역과 같은 폭을 왼쪽에 비워 둡니다. */}
                <View className="w-[64px]" />
                <View className="flex-1 flex-row items-center justify-center gap-[6px]">
                    <Image source={logo} contentFit="contain" accessibilityLabel="NESTEP 로고" style={{ width: 24, height: 24 }} />
                    <Text className="font-pretendard-extrabold text-[20px] text-brand">NESTEP</Text>
                </View>
                <View className="w-[64px] flex-row items-center justify-end gap-[16px]">
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="마이페이지"
                        hitSlop={8}
                        onPress={() => router.push('/my')}
                        className="active:opacity-60"
                    >
                        <Ionicons name="person" size={20} color={colors.brand} />
                    </Pressable>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="캘린더"
                        hitSlop={8}
                        onPress={openCalendar}
                        className="active:opacity-60"
                    >
                        <Ionicons name="calendar" size={20} color={colors.brand} />
                    </Pressable>
                </View>
            </View>
        </View>
    );
}
