import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Text, View } from 'react-native';

import { getPregnancyHomeApi } from '@/api/pregnancies/pregnancy-home.api';
import { shouldRetry } from '@/lib/query';
import { colors } from '@/styles/tokens';

/**
 * 승인된 보호자가 연결된 산모의 기록을 볼 때 보여 주는 읽기 전용 안내입니다.
 * 홈과 같은 조회 키를 써서 이미 받은 홈 응답이 있으면 다시 요청하지 않습니다.
 */
export default function GuardianReadOnlyBanner({ pregnancyId }: { pregnancyId: string }) {
    const home = useQuery({
        queryKey: ['pregnancy-home', pregnancyId],
        queryFn: ({ signal }) => getPregnancyHomeApi(pregnancyId, signal),
        retry: shouldRetry,
    });
    if (home.data?.viewer_role !== 'guardian') return null;

    return (
        <View className="flex-row items-center gap-[8px] rounded-[12px] bg-surface px-[14px] py-[10px]">
            <Ionicons name="eye-outline" size={16} color={colors['brand-deep']} />
            <Text className="flex-1 font-pretendard-semibold text-[12px] text-ink">
                연결된 산모의 기록을 보고 있어요 · 읽기 전용
            </Text>
        </View>
    );
}
