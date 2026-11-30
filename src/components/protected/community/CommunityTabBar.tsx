import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

import { showComingSoon } from './Toast';

interface TabItem {
    label: string;
    renderIcon: (color: string) => ReactNode;
    active?: boolean;
}

const feather = (name: ComponentProps<typeof Feather>['name']) =>
    function renderFeatherIcon(color: string) {
        return <Feather name={name} size={21} color={color} />;
    };

const TABS: TabItem[] = [
    { label: '홈', renderIcon: feather('home') },
    {
        label: '진료기록',
        renderIcon: (color) => <Ionicons name="document-text-outline" size={22} color={color} />,
    },
    { label: '베이비샵', renderIcon: feather('shopping-bag') },
    { label: '증상일지', renderIcon: feather('heart') },
    { label: '커뮤니티', renderIcon: feather('message-square'), active: true },
];

/** 하단 메뉴. 커뮤니티 외의 화면은 아직 구현 전이라 안내만 표시합니다. */
export default function CommunityTabBar() {
    const insets = useSafeAreaInsets();
    // 홈 인디케이터가 없는 기기에도 시안과 같은 아래 여백을 둡니다.
    const bottomSpace = Math.max(0, 20 - insets.bottom);

    return (
        <View
            className="flex-row border-t border-line-strong px-[7px] pt-[8px]"
            style={{ height: 64 + bottomSpace }}
        >
            {TABS.map((tab) => (
                <Pressable
                    key={tab.label}
                    accessibilityRole="button"
                    accessibilityState={{ selected: tab.active }}
                    onPress={tab.active ? () => router.replace('/community') : showComingSoon}
                    className="flex-1 items-center"
                >
                    <View
                        className={cn(
                            'h-[32px] w-[44px] items-center justify-center rounded-[16px]',
                            tab.active && 'bg-mint-soft',
                        )}
                    >
                        {tab.renderIcon(tab.active ? colors.brand : colors.muted)}
                    </View>
                    <Text
                        className={cn(
                            'mt-[3px] text-[11px] leading-[16px]',
                            tab.active ? 'font-pretendard-bold text-brand' : 'font-pretendard text-faint',
                        )}
                    >
                        {tab.label}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}
