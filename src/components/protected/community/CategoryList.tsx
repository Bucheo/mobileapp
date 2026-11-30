import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text } from 'react-native';

import { BOARDS } from '@/constants/protected/community/feed';
import { colors } from '@/styles/tokens';
import type { BoardId } from '@/types/community/community.type';

import CategoryItem from './CategoryItem';

interface CategoryListProps {
    selectedId: BoardId;
    onSelect: (id: BoardId) => void;
    onOpenFilter: () => void;
}

export default function CategoryList({ selectedId, onSelect, onOpenFilter }: CategoryListProps) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flexGrow: 0, flexShrink: 0 }}
            contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingTop: 10, paddingBottom: 14 }}
        >
            <Pressable
                accessibilityRole="button"
                onPress={onOpenFilter}
                className="h-[37px] w-[66px] flex-row items-center justify-center gap-[4px] pr-[5px]"
            >
                <Ionicons name="filter" size={14} color={colors.muted} />
                <Text className="font-pretendard text-[12px] text-ink">필터</Text>
            </Pressable>
            {BOARDS.filter((board) => board.id !== 'all').map((board) => (
                <CategoryItem
                    key={board.id}
                    board={board}
                    selected={board.id === selectedId}
                    // 선택된 칩을 다시 누르면 전체 피드로 돌아갑니다.
                    onPress={() => onSelect(board.id === selectedId ? 'all' : board.id)}
                    className="min-w-[104px] justify-center"
                />
            ))}
        </ScrollView>
    );
}
