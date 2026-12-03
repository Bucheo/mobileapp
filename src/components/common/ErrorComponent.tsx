import { Pressable, Text, View } from 'react-native';

interface ErrorComponentProps {
    message: string;
    onRetry: () => void;
}

export default function ErrorComponent({ message, onRetry }: ErrorComponentProps) {
    return (
        <View accessibilityRole="alert" className="items-center gap-[12px] px-[16px] py-[48px]">
            <Text className="text-center font-pretendard text-[13px] text-muted">{message}</Text>
            <Pressable accessibilityRole="button" hitSlop={8} onPress={onRetry}>
                <Text className="font-pretendard-bold text-[14px] text-brand-deep">다시 시도</Text>
            </Pressable>
        </View>
    );
}
