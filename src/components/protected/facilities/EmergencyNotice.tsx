import { Feather } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

export default function EmergencyNotice() {
    return (
        <View className="gap-2.5">
            <View className="flex-row items-center gap-3 rounded-2xl border border-line-strong bg-surface px-4 py-4">
                <View className="h-10 w-10 items-center justify-center rounded-full bg-field">
                    <Feather name="phone-call" size={18} color={colors.danger} />
                </View>
                <View className="flex-1">
                    <Text className="font-pretendard-bold text-[13px] text-ink">
                        응급 상황 시에는
                    </Text>
                    <Text className="mt-1 font-pretendard text-[12px] text-body">
                        119에 연락하세요.
                    </Text>
                </View>
                <Text
                    className="font-pretendard-bold text-[28px]"
                    style={{ color: colors.danger }}
                    accessibilityLabel="119"
                >
                    119
                </Text>
            </View>
            <Text className="px-1 font-pretendard text-[11px] leading-5 text-muted">
                방문 전 병원에 진료 시간과 분만 가능 여부를 확인해 주세요.
            </Text>
        </View>
    );
}
