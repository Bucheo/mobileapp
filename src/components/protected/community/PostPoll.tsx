import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';
import type { Poll } from '@/types/community/community.type';

export default function PostPoll({ poll }: { poll: Poll }) {
    const [selected, setSelected] = useState<number[]>([]);

    const toggle = (index: number) =>
        setSelected((current) => {
            if (current.includes(index)) return current.filter((item) => item !== index);
            return poll.multiple ? [...current, index] : [index];
        });

    return (
        <View className="gap-[8px]">
            <Text className="font-pretendard-bold text-[13px] text-ink">
                투표{poll.multiple ? ' · 중복 선택 가능' : ''}
            </Text>
            {poll.question && <Text className="font-pretendard text-[13px] text-body">{poll.question}</Text>}
            {poll.options.map((option, index) => {
                const checked = selected.includes(index);
                return (
                    <Pressable
                        key={`${index}-${option}`}
                        accessibilityRole={poll.multiple ? 'checkbox' : 'radio'}
                        accessibilityState={{ checked }}
                        aria-checked={checked}
                        onPress={() => toggle(index)}
                        className={cn(
                            'min-h-[44px] flex-row items-center justify-between rounded-[13px] border px-[14px] py-[10px]',
                            checked ? 'border-brand bg-mint' : 'border-outline',
                        )}
                    >
                        <Text className="flex-1 font-pretendard text-[13px] text-ink">{option}</Text>
                        {checked && <Ionicons name="checkmark" size={16} color={colors['brand-deep']} />}
                    </Pressable>
                );
            })}
        </View>
    );
}
