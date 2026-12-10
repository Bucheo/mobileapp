import { router } from 'expo-router';
import { Pressable, ScrollView, Text } from 'react-native';

import PullToRefresh from '@/components/common/PullToRefresh';

interface ComingSoonProps {
    title: string;
    description?: string;
}

/** 아직 구현하지 않은 화면에 표시하는 임시 화면입니다. */
export default function ComingSoon({
    title,
    description = '화면을 준비 중이에요.',
}: ComingSoonProps) {
    return (
        <ScrollView
            className="flex-1 bg-surface"
            contentContainerClassName="grow items-center justify-center px-[24px]"
            refreshControl={<PullToRefresh />}
        >
            <Text className="font-pretendard-bold text-[18px] leading-[26px] text-ink">{title}</Text>
            <Text className="mt-[8px] font-pretendard text-[14px] leading-[20px] text-muted">
                {description}
            </Text>
            <Pressable
                accessibilityRole="button"
                onPress={() => router.replace('/')}
                className="mt-[24px] rounded-[22px] bg-brand px-[24px] py-[12px]"
            >
                <Text className="font-pretendard-bold text-[14px] leading-[20px] text-white">
                    홈으로 가기
                </Text>
            </Pressable>
        </ScrollView>
    );
}
