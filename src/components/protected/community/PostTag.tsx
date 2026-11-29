import { Pressable, Text } from 'react-native';

export default function PostTag({ label, onPress }: { label: string; onPress: () => void }) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            className="h-[32px] justify-center rounded-full bg-field px-[12px] active:opacity-70"
        >
            <Text className="font-pretendard-bold text-[11px] text-muted">#{label}</Text>
        </Pressable>
    );
}
