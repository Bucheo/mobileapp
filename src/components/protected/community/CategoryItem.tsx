import { Pressable, Text } from 'react-native';

import { cn } from '@/lib/utils';
import type { Board } from '@/types/community/community.type';

interface CategoryItemProps {
    board: Board;
    selected: boolean;
    onPress: () => void;
    className?: string;
}

/** 게시판 칩. 목록 필터와 게시판 선택 시트에서 함께 사용합니다. */
export default function CategoryItem({ board, selected, onPress, className }: CategoryItemProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            aria-pressed={selected}
            onPress={onPress}
            className={cn(
                'h-[37px] flex-row items-center rounded-full border px-[15px] active:opacity-70',
                selected ? 'border-ink bg-ink' : 'border-outline bg-white',
                className,
            )}
        >
            <Text className={cn('font-pretendard text-[12px]', selected ? 'text-white' : 'text-ink')}>
                {board.emoji} {board.label}
            </Text>
        </Pressable>
    );
}
