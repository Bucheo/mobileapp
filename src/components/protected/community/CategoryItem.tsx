import FilterChip from '@/components/common/FilterChip';
import type { Board } from '@/types/community/community.type';

interface CategoryItemProps {
    board: Board;
    selected: boolean;
    onPress: () => void;
    className?: string;
}

/** 게시판 데이터만 공용 필터 버튼에 연결합니다. */
export default function CategoryItem({ board, selected, onPress, className }: CategoryItemProps) {
    return (
        <FilterChip
            label={board.label}
            leading={board.emoji}
            selected={selected}
            onPress={onPress}
            className={className}
        />
    );
}
