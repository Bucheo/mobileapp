import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

/** 추가 의존성 없이 아래로 짙어지는 그라데이션을 만드는 띠의 개수 */
const SHADE_STEPS = 48;

export default function SearchPromoCard({ onPress }: { onPress: () => void }) {
    return (
        <Pressable
            accessibilityRole="link"
            onPress={onPress}
            className="aspect-[327/277] max-h-[360px] w-full overflow-hidden rounded-[16px] bg-promo active:opacity-90"
        >
            <View pointerEvents="none" className="absolute inset-x-0 bottom-0 h-[58%]">
                {Array.from({ length: SHADE_STEPS }, (_, step) => (
                    <View
                        key={step}
                        style={{
                            flex: 1,
                            backgroundColor: colors['promo-shade'],
                            opacity: (step + 0.5) / SHADE_STEPS,
                        }}
                    />
                ))}
            </View>
            <View className="absolute inset-x-0 bottom-[28px] items-center px-[16px]">
                <Text className="text-center font-pretendard-bold text-[21px] leading-[32px] text-white">
                    임신·육아 준비물을{'\n'}한 곳에서 특가로
                </Text>
                <Text className="mt-[8px] font-pretendard text-[12px] leading-[18px] text-white/80">
                    NESTEP 베이비샵
                </Text>
            </View>
        </Pressable>
    );
}
