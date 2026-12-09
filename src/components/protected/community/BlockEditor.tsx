import { Feather } from '@expo/vector-icons';
import { useLayoutEffect, useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, Text, TextInput, View, type TextInputProps } from 'react-native';

import PullToRefresh from '@/components/common/PullToRefresh';
import { moveMedia, type MoveDirection, type TextCursor } from '@/lib/protected/community/blocks';
import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';
import type { PostBlock } from '@/types/community/community.type';

import PostMediaView from './PostMediaView';

/** 입력한 내용만큼 높이가 늘어나는 글 칸 */
function GrowingTextInput(props: TextInputProps) {
    const ref = useRef<ComponentRef<typeof TextInput>>(null);

    const [width, setWidth] = useState(0);

    // 네이티브는 여러 줄 입력칸이 스스로 늘어나지만, 웹은 높이를 직접 맞춰야 합니다.
    // 내용이나 너비가 바뀔 때만 다시 계산합니다.
    useLayoutEffect(() => {
        if (Platform.OS !== 'web' || !ref.current) return;
        const element = ref.current as unknown as HTMLTextAreaElement;
        const { flexGrow } = element.style;
        element.style.flexGrow = '0';
        element.style.height = '0px';
        element.style.height = `${element.scrollHeight}px`;
        element.style.flexGrow = flexGrow;
    }, [props.value, width]);

    return (
        <TextInput
            ref={ref}
            multiline
            scrollEnabled={false}
            onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
            {...props}
        />
    );
}

function MediaButton({
    icon,
    label,
    disabled,
    onPress,
}: {
    icon: 'arrow-up' | 'arrow-down' | 'x';
    label: string;
    disabled?: boolean;
    onPress: () => void;
}) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ disabled }}
            disabled={disabled}
            hitSlop={4}
            onPress={onPress}
            className={cn(
                'h-[32px] w-[32px] items-center justify-center rounded-full bg-black/60 active:opacity-70',
                disabled && 'opacity-40',
            )}
        >
            <Feather name={icon} size={17} color="#FFFFFF" />
        </Pressable>
    );
}

interface BlockEditorProps {
    blocks: PostBlock[];
    onChangeText: (id: string, text: string) => void;
    onCursorChange: (cursor: TextCursor) => void;
    onFocusText: (id: string, length: number) => void;
    /** 본문 글 칸에서 포커스가 빠졌을 때 */
    onBlurText?: () => void;
    onMoveMedia: (id: string, direction: MoveDirection) => void;
    onRemoveMedia: (id: string) => void;
}

/** 글과 사진·동영상을 원하는 순서로 배치하는 본문 편집기 */
export default function BlockEditor({
    blocks,
    onChangeText,
    onCursorChange,
    onFocusText,
    onBlurText,
    onMoveMedia,
    onRemoveMedia,
}: BlockEditorProps) {
    const attached = blocks.flatMap((block) => (block.type === 'media' ? [block.media] : []));
    const cover = attached.find((media) => media.type === 'image');

    return (
        <ScrollView
            className="flex-1"
            keyboardShouldPersistTaps="handled"
            refreshControl={<PullToRefresh />}
            contentContainerStyle={{ flexGrow: 1, gap: 8, paddingHorizontal: 16, paddingTop: 13, paddingBottom: 12 }}
        >
            {blocks.map((block, index) => {
                if (block.type === 'text') {
                    const isLast = index === blocks.length - 1;
                    return (
                        <GrowingTextInput
                            key={block.id}
                            value={block.text}
                            onChangeText={(text) => onChangeText(block.id, text)}
                            onFocus={() => onFocusText(block.id, block.text.length)}
                            onBlur={onBlurText}
                            onSelectionChange={(event) =>
                                onCursorChange({ id: block.id, ...event.nativeEvent.selection })
                            }
                            textAlignVertical="top"
                            accessibilityLabel="본문"
                            placeholder={
                                attached.length === 0
                                    ? '경험이나 궁금한 점을 자유롭게 적어주세요.'
                                    : isLast
                                      ? '이어서 적어주세요.'
                                      : ''
                            }
                            placeholderTextColor={colors.placeholder}
                            // 마지막 칸은 남은 공간을 채워, 빈 곳을 눌러도 입력할 수 있게 합니다.
                            style={isLast ? { flexGrow: 1 } : undefined}
                            className="min-h-[34px] resize-none overflow-hidden py-[6px] font-pretendard text-[15px] leading-[22px] text-ink outline-none"
                        />
                    );
                }

                const { media } = block;
                // 사진과 동영상은 종류별로 번호를 매깁니다.
                const sameType = attached.filter((item) => item.type === media.type);
                const name = `${media.type === 'video' ? '동영상' : '사진'} ${sameType.indexOf(media) + 1}`;
                return (
                    <PostMediaView key={block.id} media={media}>
                        <View className="absolute right-[8px] top-[8px] flex-row gap-[8px]">
                            <MediaButton
                                icon="arrow-up"
                                label={`${name} 위로 이동`}
                                disabled={moveMedia(blocks, block.id, 'up') === blocks}
                                onPress={() => onMoveMedia(block.id, 'up')}
                            />
                            <MediaButton
                                icon="arrow-down"
                                label={`${name} 아래로 이동`}
                                disabled={moveMedia(blocks, block.id, 'down') === blocks}
                                onPress={() => onMoveMedia(block.id, 'down')}
                            />
                            <MediaButton icon="x" label={`${name} 삭제`} onPress={() => onRemoveMedia(block.id)} />
                        </View>
                        {media === cover && (
                            <View className="absolute left-[8px] top-[8px] h-[22px] justify-center rounded-[5px] bg-black/60 px-[7px]">
                                <Text className="font-pretendard-bold text-[11px] text-white">대표</Text>
                            </View>
                        )}
                    </PostMediaView>
                );
            })}
        </ScrollView>
    );
}
