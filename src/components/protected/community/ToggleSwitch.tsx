import { Pressable, View } from 'react-native';

import { cn } from '@/lib/utils';

interface ToggleSwitchProps {
    label: string;
    value: boolean;
    onChange: (value: boolean) => void;
}

export default function ToggleSwitch({ label, value, onChange }: ToggleSwitchProps) {
    return (
        <Pressable
            accessibilityRole="switch"
            accessibilityLabel={label}
            accessibilityState={{ checked: value }}
            aria-checked={value}
            hitSlop={8}
            onPress={() => onChange(!value)}
            className={cn('h-[27px] w-[47px] justify-center rounded-full px-[3px]', value ? 'bg-brand' : 'bg-switch')}
        >
            <View className={cn('h-[21px] w-[21px] rounded-full bg-white', value ? 'self-end' : 'self-start')} />
        </Pressable>
    );
}
