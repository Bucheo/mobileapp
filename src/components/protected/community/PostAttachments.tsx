import { Feather } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';
import type { Poll } from '@/types/community/community.type';

interface PostAttachmentsProps {
    poll?: Poll;
    place?: string;
    onEditPoll: () => void;
    onRemovePoll: () => void;
    onRemovePlace: () => void;
}

function AttachmentChip({ label, onPress, onRemove }: { label: string; onPress?: () => void; onRemove: () => void }) {
    return (
        <View className="h-[32px] max-w-full flex-row items-center rounded-full bg-field pl-[12px] pr-[4px]">
            <Pressable disabled={!onPress} onPress={onPress} className="shrink">
                <Text numberOfLines={1} className="font-pretendard text-[12px] text-ink">
                    {label}
                </Text>
            </Pressable>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${label} 삭제`}
                onPress={onRemove}
                className="h-[24px] w-[24px] items-center justify-center"
            >
                <Feather name="x" size={14} color={colors.muted} />
            </Pressable>
        </View>
    );
}

/** 작성 중인 글에 첨부한 투표·장소. 사진과 동영상은 본문 안에 표시합니다. */
export default function PostAttachments({
    poll,
    place,
    onEditPoll,
    onRemovePoll,
    onRemovePlace,
}: PostAttachmentsProps) {
    const hasChips = poll || place;

    return (
        <>
            {hasChips && (
                <View className="flex-row flex-wrap gap-[8px] border-t border-line px-[16px] py-[10px]">
                    {poll && (
                        <AttachmentChip
                            label={`📊 투표 ${poll.options.length}개 항목`}
                            onPress={onEditPoll}
                            onRemove={onRemovePoll}
                        />
                    )}
                    {place && <AttachmentChip label={`📍 ${place}`} onRemove={onRemovePlace} />}
                </View>
            )}
        </>
    );
}
