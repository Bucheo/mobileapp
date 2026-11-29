import { Feather, Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { backToFeed, openSearch } from '@/lib/protected/community/navigation';
import { colors } from '@/styles/tokens';

import IconButton from './IconButton';

interface CommunityHeaderProps {
    title?: string;
    showSearch?: boolean;
}

export default function CommunityHeader({ title, showSearch }: CommunityHeaderProps) {
    return (
        <View className="h-[56px] flex-row items-center justify-between border-b border-line-strong px-[8px]">
            <IconButton label="뒤로 가기" onPress={backToFeed}>
                <Ionicons name="chevron-back" size={22} color={colors.ink} />
            </IconButton>
            <Text accessibilityRole="header" className="font-pretendard-bold text-[17px] text-ink">
                {title}
            </Text>
            {showSearch ? (
                <IconButton label="검색" onPress={openSearch}>
                    <Feather name="search" size={19} color={colors.ink} />
                </IconButton>
            ) : (
                <View className="w-[32px]" />
            )}
        </View>
    );
}
