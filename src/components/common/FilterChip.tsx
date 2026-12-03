import { Pressable, Text } from 'react-native';

import { cn } from '@/lib/utils';

interface FilterChipProps {
    label: string;
    leading?: string;
    selected: boolean;
    onPress: () => void;
    disabled?: boolean;
    className?: string;
}

/** 커뮤니티 카테고리와 지도 필터가 함께 사용하는 선택 버튼입니다. */
export default function FilterChip({
    label,
    leading,
    selected,
    onPress,
    disabled = false,
    className,
}: FilterChipProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected, disabled }}
            aria-pressed={selected}
            disabled={disabled}
            onPress={onPress}
            className={cn(
                'h-[37px] flex-row items-center rounded-full border px-[15px] active:opacity-70',
                selected ? 'border-ink bg-ink' : 'border-outline bg-surface',
                disabled && 'opacity-50',
                className,
            )}
        >
            <Text className={cn('font-pretendard text-[12px]', selected ? 'text-white' : 'text-ink')}>
                {leading ? leading + ' ' : ''}{label}
            </Text>
        </Pressable>
    );
}
