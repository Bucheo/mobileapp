import { View } from 'react-native';

import { BOARDS } from '@/constants/protected/community/feed';
import type { BoardId } from '@/types/community/community.type';

import BottomSheet from './BottomSheet';
import CategoryItem from './CategoryItem';

interface BoardSheetProps {
    visible: boolean;
    selectedId: BoardId;
    onSelect: (id: BoardId) => void;
    onClose: () => void;
}

export default function BoardSheet({ visible, selectedId, onSelect, onClose }: BoardSheetProps) {
    return (
        <BottomSheet visible={visible} title="게시판을 선택해 주세요" onClose={onClose}>
            <View className="flex-row flex-wrap gap-x-[10px] gap-y-[13px]">
                {/* 전체 피드는 모아 보기용이라 글을 올릴 게시판이 아닙니다. */}
                {BOARDS.filter((board) => board.id !== 'all').map((board) => (
                    <CategoryItem
                        key={board.id}
                        board={board}
                        selected={board.id === selectedId}
                        onPress={() => {
                            onSelect(board.id);
                            onClose();
                        }}
                        className="h-[40px] px-[16px]"
                    />
                ))}
            </View>
        </BottomSheet>
    );
}
