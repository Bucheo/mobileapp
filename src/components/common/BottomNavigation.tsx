import { Feather, Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import type { Href } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { openSymptomDiary } from '@/components/protected/symptom/openSymptomDiary';
import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';

export interface BottomNavigationItem {
    key: string;
    label: string;
    renderIcon: (color: string) => ReactNode;
    href?: Href;
    onPress?: () => void;
}

interface BottomNavigationProps {
    items?: readonly BottomNavigationItem[];
    activeKey?: string | null;
    onUnavailable?: () => void;
}

const feather = (name: ComponentProps<typeof Feather>['name']) =>
    function renderIcon(color: string) {
        return <Feather name={name} size={21} color={color} />;
    };

const DEFAULT_ITEMS: readonly BottomNavigationItem[] = [
    { key: 'home', label: '홈', renderIcon: feather('home'), href: '/' },
    {
        key: 'records',
        label: '진료기록',
        renderIcon: (color) => <Ionicons name="document-text-outline" size={22} color={color} />,
    },
    { key: 'shop', label: '베이비샵', renderIcon: feather('shopping-bag') },
    // 증상일지: 현재 임신 정보를 조회해 목록(없으면 임신 등록)으로 이동합니다.
    { key: 'symptoms', label: '증상일지', renderIcon: feather('heart'), onPress: openSymptomDiary },
    { key: 'community', label: '커뮤니티', renderIcon: feather('message-square'), href: '/community' },
];

/** 부모 Layout/SafeAreaView가 하단 안전 영역을 처리합니다. */
export default function BottomNavigation({
    items = DEFAULT_ITEMS,
    activeKey,
    onUnavailable = () => Alert.alert('안내', '준비 중인 화면이에요.'),
}: BottomNavigationProps) {
    const insets = useSafeAreaInsets();
    const pathname = usePathname();
    const bottomSpace = Math.max(0, 20 - insets.bottom);

    function isActive(item: BottomNavigationItem) {
        if (activeKey !== undefined) return item.key === activeKey;
        if (typeof item.href !== 'string') return false;
        return pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href + '/'));
    }

    function navigate(item: BottomNavigationItem) {
        if (item.onPress) item.onPress();
        else if (item.href) {
            if (!isActive(item)) router.replace(item.href);
        } else onUnavailable();
    }

    return (
        <View
            className="flex-row border-t border-line-strong bg-surface px-[7px] pt-[8px]"
            style={{ height: 64 + bottomSpace, flexShrink: 0 }}
        >
            {items.map((item) => {
                const active = isActive(item);
                return (
                    <Pressable
                        key={item.key}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        onPress={() => navigate(item)}
                        className="flex-1 items-center"
                    >
                        <View className="h-[32px] w-[44px] items-center justify-center">
                            {/*
                              푸터가 유지된 채 선택 탭만 바뀌므로, 이미 그려진 View 의 배경만 바꾸면 모서리가 직각이 됩니다.
                              선택될 때마다 배경 View 를 새로 만들어 항상 둥글게 그립니다.
                            */}
                            {active && (
                                <View
                                    pointerEvents="none"
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        right: 0,
                                        bottom: 0,
                                        left: 0,
                                        borderRadius: 16,
                                        backgroundColor: colors['mint-soft'],
                                    }}
                                />
                            )}
                            {item.renderIcon(active ? colors.brand : colors.muted)}
                        </View>
                        <Text
                            numberOfLines={1}
                            className={cn(
                                'mt-[3px] text-[11px] leading-[16px]',
                                active ? 'font-pretendard-bold text-brand' : 'font-pretendard text-faint',
                            )}
                        >
                            {item.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}
