import { Feather } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

export default function ShopBanner({ onPress }: { onPress: () => void }) {
    return (
        <Pressable
            accessibilityRole="link"
            onPress={onPress}
            className="h-[91px] flex-row items-center bg-banner px-[18px] active:opacity-90"
        >
            <View className="flex-1 self-stretch pt-[13px]">
                <View className="h-[20px] justify-center self-start rounded-[5px] bg-brand px-[5px]">
                    <Text className="font-pretendard-bold text-[11px] text-white">베이비샵</Text>
                </View>
                <Text numberOfLines={1} className="mt-[7px] font-pretendard-bold text-[17px] leading-[24px] text-ink">
                    임신·육아 준비물을 한 곳에서
                </Text>
                <Text className="font-pretendard text-[11px] leading-[16px] text-quote-text">
                    [배너 문구는 추후작성]
                </Text>
            </View>
            <View className="h-[32px] w-[32px] items-center justify-center rounded-full bg-white">
                <Feather name="chevron-right" size={17} color={colors['brand-deep']} />
            </View>
        </Pressable>
    );
}
