import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';

import { colors } from '@/styles/tokens';

interface CommunityLikeButtonProps {
    count: number;
    liked: boolean;
    onPress: () => void;
}

export default function CommunityLikeButton({ count, liked, onPress }: CommunityLikeButtonProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: liked }}
            aria-pressed={liked}
            hitSlop={8}
            onPress={onPress}
            className="flex-row items-center gap-[8px] py-[8px] active:opacity-60"
        >
            <Ionicons name={liked ? 'heart' : 'heart-outline'} size={20} color={liked ? colors.like : colors.body} />
            <Text className="font-pretendard text-[14px] text-ink">공감해요 {count}</Text>
        </Pressable>
    );
}
