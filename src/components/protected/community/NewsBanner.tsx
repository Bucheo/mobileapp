import { Pressable, Text, View } from 'react-native';

interface NewsBannerProps {
    title: string;
    onPress: () => void;
}

export default function NewsBanner({ title, onPress }: NewsBannerProps) {
    return (
        <Pressable
            accessibilityRole="link"
            onPress={onPress}
            className="mx-[16px] h-[47px] flex-row items-center rounded-[12px] bg-mint px-[13px] active:opacity-80"
        >
            <View className="h-[22px] justify-center rounded-[6px] bg-brand px-[7px]">
                <Text className="font-pretendard-bold text-[11px] text-white">소식</Text>
            </View>
            <Text numberOfLines={1} className="ml-[10px] flex-1 font-pretendard-bold text-[13px] text-ink">
                {title}
            </Text>
        </Pressable>
    );
}
