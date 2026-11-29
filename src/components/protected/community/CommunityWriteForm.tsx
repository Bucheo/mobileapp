import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { getBoard, MAX_PHOTOS, POST_PREFIXES, STICKERS } from '@/constants/protected/community/feed';
import { useCommunityStore } from '@/lib/communityLocalStore';
import { backToFeed } from '@/lib/protected/community/navigation';
import { cn } from '@/lib/utils';
import { colors } from '@/styles/tokens';
import type { BoardId, Poll, PostMedia } from '@/types/community/community.type';

import BoardSheet from './BoardSheet';
import BottomSheet from './BottomSheet';
import CommunityLayout from './CommunityLayout';
import EncouragementBanner from './EncouragementBanner';
import FormHeader from './FormHeader';
import PollEditor from './PollEditor';
import PostAttachments from './PostAttachments';
import SelectRow from './SelectRow';
import TagInput, { mergeTags } from './TagInput';
import TextPromptSheet from './TextPromptSheet';
import { showToast } from './Toast';
import ToggleSwitch from './ToggleSwitch';
import WriteToolbar, { type ToolId } from './WriteToolbar';

type Overlay = 'board' | 'prefix' | 'sticker' | 'link' | 'place' | 'poll' | 'discard' | null;

export default function CommunityWriteForm() {
    const addPost = useCommunityStore((state) => state.addPost);

    const [membersOnly, setMembersOnly] = useState(true);
    const [boardId, setBoardId] = useState<BoardId>('pregnancy');
    const [prefix, setPrefix] = useState<string>();
    const [prefixRowVisible, setPrefixRowVisible] = useState(false);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [media, setMedia] = useState<PostMedia[]>([]);
    const [tags, setTags] = useState<string[]>([]);
    const [tagText, setTagText] = useState('');
    const [poll, setPoll] = useState<Poll>();
    const [place, setPlace] = useState<string>();
    const [link, setLink] = useState<string>();
    const [bannerVisible, setBannerVisible] = useState(true);
    const [overlay, setOverlay] = useState<Overlay>(null);
    /** 본문에서 마지막으로 커서가 있던 위치 */
    const selection = useRef<{ start: number; end: number } | null>(null);

    const photoCount = media.filter((item) => item.type === 'image').length;
    const hasPhotos = photoCount > 0;
    const canSubmit = title.trim().length > 0 && body.trim().length > 0;
    const isDirty = Boolean(title || body || media.length || tags.length || tagText || poll || place || link);
    const closeOverlay = () => setOverlay(null);

    const insertIntoBody = (text: string, onOwnLine = false) => {
        setBody((current) => {
            const start = Math.min(selection.current?.start ?? current.length, current.length);
            const end = Math.min(selection.current?.end ?? current.length, current.length);
            const before = current.slice(0, start);
            const lead = onOwnLine && before && !before.endsWith('\n') ? '\n' : '';
            const inserted = lead + text;
            const cursor = start + inserted.length;
            selection.current = { start: cursor, end: cursor };
            return before + inserted + current.slice(end);
        });
    };

    const pickMedia = async (type: PostMedia['type']) => {
        const remaining = type === 'image' ? MAX_PHOTOS - photoCount : 1;
        if (remaining <= 0) {
            showToast(`사진은 최대 ${MAX_PHOTOS}장까지 첨부할 수 있어요.`);
            return;
        }
        try {
            // 기기의 사진 선택 화면(시스템 UI)을 엽니다.
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: type === 'image' ? ['images'] : ['videos'],
                allowsMultipleSelection: type === 'image',
                selectionLimit: remaining,
                orderedSelection: true,
                quality: 0.8,
            });
            if (result.canceled) return;
            const picked = result.assets.slice(0, remaining).map((asset, index) => ({
                id: `${Date.now()}-${index}`,
                type,
                uri: asset.uri,
            }));
            setMedia((current) => [...current, ...picked]);
        } catch {
            showToast('파일을 불러오지 못했어요.');
        }
    };

    const handleTool = (tool: ToolId) => {
        switch (tool) {
            case 'photo':
                pickMedia('image');
                break;
            case 'video':
                pickMedia('video');
                break;
            case 'mention':
                insertIntoBody('@');
                break;
            case 'divider':
                insertIntoBody('──────────\n', true);
                break;
            case 'check':
                insertIntoBody('☐ ', true);
                break;
            default:
                setOverlay(tool);
        }
    };

    const submit = () => {
        const id = addPost({
            boardId,
            prefix,
            title: title.trim(),
            body: body.trim(),
            media,
            tags: mergeTags(tags, tagText),
            membersOnly,
            poll,
            place,
            link,
        });
        router.replace({ pathname: '/community/[postId]', params: { postId: id } });
    };

    return (
        <CommunityLayout>
            <FormHeader
                submitLabel="등록"
                canSubmit={canSubmit}
                onCancel={() => (isDirty ? setOverlay('discard') : backToFeed())}
                onSubmit={submit}
                // 안내 배너가 있는 기본 상태의 헤더가 시안에서 조금 더 높습니다.
                className={hasPhotos ? undefined : 'h-[56px]'}
            />

            {!hasPhotos && (
                <>
                    {bannerVisible && (
                        <View className="min-h-[61px] justify-center bg-quote">
                            <EncouragementBanner onClose={() => setBannerVisible(false)} />
                        </View>
                    )}
                    <View className="h-[64px] flex-row items-center justify-between border-b border-line px-[16px]">
                        <View className="flex-1 pr-[12px]">
                            <Text className="font-pretendard-bold text-[14px] leading-[20px] text-ink">공개 설정</Text>
                            <Text className="mt-[2px] font-pretendard text-[11.5px] leading-[16px] text-faint">
                                {membersOnly
                                    ? '커뮤니티 멤버에게만 보여요. 검색에는 노출되지 않습니다.'
                                    : '누구나 볼 수 있어요. 검색에도 노출됩니다.'}
                            </Text>
                        </View>
                        <ToggleSwitch label="커뮤니티 멤버에게만 공개" value={membersOnly} onChange={setMembersOnly} />
                    </View>
                </>
            )}

            <SelectRow
                label={getBoard(boardId).label}
                onPress={() => {
                    setPrefixRowVisible(true);
                    setOverlay('board');
                }}
            />
            {(prefix || (prefixRowVisible && !hasPhotos)) && (
                <SelectRow
                    label={prefix ?? '말머리를 선택해 주세요'}
                    onPress={() => setOverlay('prefix')}
                    className="h-[36px]"
                    textClassName={cn('font-pretendard text-[15px]', !prefix && 'text-muted')}
                />
            )}

            <TextInput
                value={title}
                onChangeText={setTitle}
                maxLength={100}
                accessibilityLabel="제목"
                placeholder="어떤 이야기를 나누고 싶으세요?"
                placeholderTextColor={colors.placeholder}
                className={cn(
                    'border-b border-line py-0 text-ink outline-none',
                    hasPhotos ? 'h-[50px] px-[18px]' : 'h-[55px] px-[16px]',
                    title ? 'font-pretendard-bold text-[16px]' : 'font-pretendard text-[15px]',
                )}
            />
            <TextInput
                multiline
                value={body}
                onChangeText={setBody}
                onSelectionChange={(event) => (selection.current = event.nativeEvent.selection)}
                textAlignVertical="top"
                accessibilityLabel="본문"
                placeholder="경험이나 궁금한 점을 자유롭게 적어주세요."
                placeholderTextColor={colors.placeholder}
                className={cn(
                    'min-h-[60px] flex-1 resize-none pb-[12px] pt-[19px] font-pretendard text-[15px] leading-[22px] text-ink outline-none',
                    hasPhotos ? 'px-[18px]' : 'px-[16px]',
                )}
            />

            <PostAttachments
                media={media}
                poll={poll}
                place={place}
                link={link}
                onRemoveMedia={(id) => setMedia((current) => current.filter((item) => item.id !== id))}
                onEditPoll={() => setOverlay('poll')}
                onRemovePoll={() => setPoll(undefined)}
                onRemovePlace={() => setPlace(undefined)}
                onRemoveLink={() => setLink(undefined)}
            />
            <TagInput
                tall={!hasPhotos}
                tags={tags} text={tagText} onChangeText={setTagText} onChangeTags={setTags} />
            <WriteToolbar hasPhotos={hasPhotos} onSelect={handleTool} />

            <BoardSheet
                visible={overlay === 'board'}
                selectedId={boardId}
                onSelect={setBoardId}
                onClose={closeOverlay}
            />
            <BottomSheet visible={overlay === 'prefix'} title="말머리를 선택해 주세요" onClose={closeOverlay}>
                <View className="flex-row flex-wrap gap-[10px]">
                    {[undefined, ...POST_PREFIXES].map((item) => (
                        <Pressable
                            key={item ?? 'none'}
                            accessibilityRole="button"
                            onPress={() => {
                                setPrefix(item);
                                closeOverlay();
                            }}
                            className={cn(
                                'h-[40px] justify-center rounded-full border px-[18px]',
                                item === prefix ? 'border-ink bg-ink' : 'border-outline',
                            )}
                        >
                            <Text
                                className={cn('font-pretendard text-[12px]', item === prefix ? 'text-white' : 'text-ink')}
                            >
                                {item ?? '선택 안 함'}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </BottomSheet>
            <BottomSheet visible={overlay === 'sticker'} title="스티커" onClose={closeOverlay}>
                <View className="flex-row flex-wrap">
                    {STICKERS.map((sticker) => (
                        <Pressable
                            key={sticker}
                            accessibilityRole="button"
                            onPress={() => {
                                insertIntoBody(sticker);
                                closeOverlay();
                            }}
                            className="h-[44px] w-[12.5%] items-center justify-center active:opacity-60"
                        >
                            <Text className="text-[24px]">{sticker}</Text>
                        </Pressable>
                    ))}
                </View>
            </BottomSheet>
            <BottomSheet visible={overlay === 'discard'} title="작성 중인 글을 삭제할까요?" onClose={closeOverlay}>
                <View className="flex-row gap-[10px]">
                    <Pressable
                        accessibilityRole="button"
                        onPress={closeOverlay}
                        className="h-[48px] flex-1 items-center justify-center rounded-full border border-outline"
                    >
                        <Text className="font-pretendard-bold text-[14px] text-ink">계속 작성</Text>
                    </Pressable>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => {
                            closeOverlay();
                            backToFeed();
                        }}
                        className="h-[48px] flex-1 items-center justify-center rounded-full bg-like"
                    >
                        <Text className="font-pretendard-bold text-[14px] text-white">삭제</Text>
                    </Pressable>
                </View>
            </BottomSheet>
            {overlay === 'link' && (
                <TextPromptSheet
                    title="링크 추가"
                    placeholder="https://"
                    initialValue={link}
                    onSubmit={setLink}
                    onClose={closeOverlay}
                />
            )}
            {overlay === 'place' && (
                <TextPromptSheet
                    title="장소 추가"
                    placeholder="장소 이름을 입력해주세요"
                    initialValue={place}
                    onSubmit={setPlace}
                    onClose={closeOverlay}
                />
            )}
            {overlay === 'poll' && <PollEditor initialPoll={poll} onSubmit={setPoll} onClose={closeOverlay} />}
        </CommunityLayout>
    );
}
