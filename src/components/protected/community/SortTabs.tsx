import { Pressable, Text, View } from 'react-native';

import { FEED_TABS } from '@/constants/protected/community/feed';
import { cn } from '@/lib/utils';
import type { FeedTab } from '@/types/community/community.type';

interface SortTabsProps {
    value: FeedTab;
    onChange: (tab: FeedTab) => void;
}

export default function SortTabs({ value, onChange }: SortTabsProps) {
    return (
        <View accessibilityRole="tablist" className="h-[45px] flex-row gap-[18px] border-b border-line px-[16px]">
            {FEED_TABS.map((tab) => {
                const selected = tab.id === value;
                return (
                    <Pressable
                        key={tab.id}
                        accessibilityRole="tab"
                        accessibilityState={{ selected }}
                        aria-selected={selected}
                        onPress={() => onChange(tab.id)}
                        className={cn(
                            'mb-[1px] justify-center border-b-2',
                            selected ? 'border-ink' : 'border-transparent',
                        )}
                    >
                        <Text
                            className={cn(
                                'pt-[3px] font-pretendard-bold text-[16px]',
                                selected ? 'text-ink' : 'text-muted',
                            )}
                        >
                            {tab.label}
                        </Text>
                        {tab.hasDot && (
                            <View className="absolute right-[-3px] top-[9px] h-[5px] w-[5px] rounded-full bg-like" />
                        )}
                    </Pressable>
                );
            })}
        </View>
    );
}
