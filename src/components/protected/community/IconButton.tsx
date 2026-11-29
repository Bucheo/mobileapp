import type { ReactNode } from 'react';
import { Pressable } from 'react-native';

import { cn } from '@/lib/utils';

interface IconButtonProps {
    label: string;
    onPress: () => void;
    children: ReactNode;
    className?: string;
}

export default function IconButton({ label, onPress, children, className }: IconButtonProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            hitSlop={8}
            onPress={onPress}
            className={cn('h-[32px] w-[32px] items-center justify-center active:opacity-60', className)}
        >
            {children}
        </Pressable>
    );
}
