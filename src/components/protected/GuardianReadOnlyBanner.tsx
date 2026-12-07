import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { useGuardianView } from '@/hooks/pregnancy/useGuardianView';
import { colors } from '@/styles/tokens';

/** 보호자가 연결된 산모의 기록을 볼 때만 보이는 읽기 전용 안내입니다. */
export default function GuardianReadOnlyBanner({ pregnancyId, className = '' }: { pregnancyId?: string; className?: string }) {
    const { guardian } = useGuardianView(pregnancyId);
    if (!guardian) return null;

    return (
        <View className={`flex-row items-center gap-[8px] rounded-[12px] border border-line-strong bg-surface px-[14px] py-[10px] ${className}`}>
            <Ionicons name="eye-outline" size={16} color={colors['brand-deep']} />
            <Text className="flex-1 font-pretendard-semibold text-[12px] text-ink">
                연결된 산모의 기록을 보고 있어요 · 읽기 전용
            </Text>
        </View>
    );
}
