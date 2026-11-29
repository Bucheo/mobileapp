import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { colors } from '@/styles/tokens';
import type { Poll, PostMedia } from '@/types/community/community.type';

interface PostAttachmentsProps {
    media: PostMedia[];
    poll?: Poll;
    place?: string;
    link?: string;
    onRemoveMedia: (id: string) => void;
    onEditPoll: () => void;
    onRemovePoll: () => void;
    onRemovePlace: () => void;
    onRemoveLink: () => void;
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

/** 작성 중인 글에 첨부한 사진·동영상·투표·장소·링크 */
export default function PostAttachments({
    media,
    poll,
    place,
    link,
    onRemoveMedia,
    onEditPoll,
    onRemovePoll,
    onRemovePlace,
    onRemoveLink,
}: PostAttachmentsProps) {
    const photos = media.filter((item) => item.type === 'image');
    const videos = media.filter((item) => item.type === 'video');
    const hasChips = videos.length > 0 || poll || place || link;

    return (
        <>
            {hasChips && (
                <View className="flex-row flex-wrap gap-[8px] border-t border-line px-[16px] py-[10px]">
                    {videos.map((video, index) => (
                        <AttachmentChip
                            key={video.id}
                            label={`🎬 동영상 ${index + 1}`}
                            onRemove={() => onRemoveMedia(video.id)}
                        />
                    ))}
                    {poll && (
                        <AttachmentChip
                            label={`📊 투표 ${poll.options.length}개 항목`}
                            onPress={onEditPoll}
                            onRemove={onRemovePoll}
                        />
                    )}
                    {place && <AttachmentChip label={`📍 ${place}`} onRemove={onRemovePlace} />}
                    {link && <AttachmentChip label={`🔗 ${link}`} onRemove={onRemoveLink} />}
                </View>
            )}

            {photos.length > 0 && (
                <View className="border-t border-line pb-[13px] pt-[11px]">
                    <View className="flex-row items-center justify-between px-[16px]">
                        <Text className="font-pretendard-medium text-[11px] leading-[16px] text-body">
                            첨부한 사진 {photos.length}장
                        </Text>
                        <Text className="mr-[4px] font-pretendard text-[11px] leading-[16px] text-disabled">
                            좌우로 밀어서 확인
                        </Text>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: 10, paddingHorizontal: 16, paddingTop: 11 }}
                    >
                        {photos.map((photo, index) => (
                            <View
                                key={photo.id}
                                className="h-[89px] w-[88px] overflow-hidden rounded-[13px] bg-thumb"
                                style={photo.color ? { backgroundColor: photo.color } : undefined}
                            >
                                {photo.uri && (
                                    <Image
                                        source={{ uri: photo.uri }}
                                        contentFit="cover"
                                        style={{ width: '100%', height: '100%' }}
                                    />
                                )}
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={`사진 ${index + 1} 삭제`}
                                    hitSlop={6}
                                    onPress={() => onRemoveMedia(photo.id)}
                                    className="absolute right-0 top-0 h-[22px] w-[22px] items-center justify-center rounded-full bg-ink"
                                >
                                    <Feather name="x" size={13} color="#FFFFFF" />
                                </Pressable>
                                {index === 0 && (
                                    <View className="absolute bottom-[5px] left-[5px] h-[20px] justify-center rounded-[5px] bg-black/60 px-[5px]">
                                        <Text className="font-pretendard-bold text-[10px] text-white">대표</Text>
                                    </View>
                                )}
                            </View>
                        ))}
                    </ScrollView>
                </View>
            )}
        </>
    );
}
