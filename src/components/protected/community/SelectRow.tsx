import { Feather } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';

import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

interface SelectRowProps {
    label: string;
    onPress: () => void;
    className?: string;
    textClassName?: string;
}

/** 눌러서 선택 시트를 여는 한 줄 (게시판, 말머리) */
export default function SelectRow({ label, onPress, className, textClassName }: SelectRowProps) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            className={cn(
                'h-[54px] flex-row items-center justify-between border-b border-line px-[16px] active:bg-thumb',
                className,
            )}
        >
            <Text className={cn('font-pretendard-medium text-[16px] text-ink', textClassName)}>{label}</Text>
            <Feather name="chevron-down" size={16} color={colors.muted} />
        </Pressable>
    );
}
