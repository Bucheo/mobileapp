import { Pressable, Text, View } from 'react-native';

export default function JoinPromoBanner({ onJoin }: { onJoin: () => void }) {
    return (
        <View className="mx-[16px] min-h-[78px] flex-row rounded-[14px] bg-mint px-[14px] pb-[14px] pt-[13px]">
            <View className="flex-1">
                <Text className="font-pretendard-bold text-[13px] leading-[20px] text-ink">🔔 함께라서 더 든든해요</Text>
                <Text className="mt-[3px] font-pretendard text-[11px] leading-[16px] text-body">
                    매일 새로운 소식을 받아보세요.
                </Text>
            </View>
            <Pressable accessibilityRole="button" hitSlop={8} onPress={onJoin} className="mt-[9px] self-start">
                <Text className="font-pretendard-bold text-[11px] leading-[16px] text-brand-deep">
                    가입하고 둘러보기 →
                </Text>
            </Pressable>
        </View>
    );
}
