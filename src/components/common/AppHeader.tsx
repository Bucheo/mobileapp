import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';

interface AppHeaderProps {
    title?: string;
    showBack?: boolean;
    onBack?: () => void;
    rightContent?: ReactNode;
}

/** 안전 영역 안에서 사용하는 공용 헤더입니다. */
export default function AppHeader({
    title,
    showBack = true,
    onBack,
    rightContent,
}: AppHeaderProps) {
    function goBack() {
        if (onBack) onBack();
        else if (router.canGoBack()) router.back();
        else router.replace('/');
    }

    return (
        <View className="h-[56px] flex-row items-center border-b border-line-strong bg-surface px-[8px]">
            <View className="w-[32px] items-center">
                {showBack && (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="뒤로 가기"
                        hitSlop={8}
                        onPress={goBack}
                        className="h-[32px] w-[32px] items-center justify-center active:opacity-60"
                    >
                        <Ionicons name="chevron-back" size={22} color={colors.ink} />
                    </Pressable>
                )}
            </View>
            <Text
                accessibilityRole="header"
                numberOfLines={1}
                className="mx-[8px] flex-1 text-center font-pretendard-bold text-[17px] text-ink"
            >
                {title}
            </Text>
            <View className="min-w-[32px] items-center justify-center">
                {rightContent}
            </View>
        </View>
    );
}
