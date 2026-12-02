import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

interface CountStepperProps {
    label: string;
    description: string;
    value: number;
    /** 이 값 아래로는 줄일 수 없습니다. */
    min?: number;
    onChange: (delta: number) => void;
}

/** "−  N회  +" 형태의 횟수 입력 행 */
export default function CountStepper({ label, description, value, min = 0, onChange }: CountStepperProps) {
    const canDecrease = value > min;

    return (
        <View className="flex-row items-center py-[16px]">
            <View className="flex-1 pr-[12px]">
                <Text className="font-pretendard-bold text-[15px] leading-[22px] text-ink">{label}</Text>
                <Text className="mt-[2px] font-pretendard text-[12px] leading-[17px] text-muted">{description}</Text>
            </View>
            <View className="h-[52px] flex-row items-center rounded-full border border-outline px-[6px]">
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${label} 감소`}
                    accessibilityState={{ disabled: !canDecrease }}
                    disabled={!canDecrease}
                    onPress={() => onChange(-1)}
                    className={cn('size-[38px] items-center justify-center rounded-full bg-field', !canDecrease && 'opacity-50')}
                >
                    <Ionicons name="remove" size={18} color={colors.muted} />
                </Pressable>
                <Text className="w-[56px] text-center font-pretendard-bold text-[16px] text-ink">{value}회</Text>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${label} 증가`}
                    onPress={() => onChange(1)}
                    className="size-[38px] items-center justify-center rounded-full bg-mint"
                >
                    <Ionicons name="add" size={20} color={colors.brand} />
                </Pressable>
            </View>
        </View>
    );
}
