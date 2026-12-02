import { useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';

import { getBoard } from '@/constants/protected/community/feed';
import { formatPostTime } from '@/lib/format';
import { openSearch } from '@/lib/protected/community/navigation';
import type { Post } from '@/types/community/community.type';

import CommunityCommentForm from './CommunityCommentForm';
import CommunityHeader from './CommunityHeader';
import CommunityLayout from './CommunityLayout';
import CommunityLikeButton from './CommunityLikeButton';
import EncouragementBanner from './EncouragementBanner';
import PostContent from './PostContent';
import PostPoll from './PostPoll';
import PostPollResult from './PostPollResult';
import PostTag from './PostTag';

interface PostDetailProps {
    post: Post;
    /** 투표 선택 대신 현황을 보여줄지 여부 */
    showPollResult: boolean;
    liked: boolean;
    likeCount: number;
    onToggleLike: () => void;
    comments: ReactNode;
    /** 없으면 댓글 입력창을 열지 않고 onCommentUnavailable 을 호출합니다. */
    onSubmitComment?: (body: string) => void;
    onCommentUnavailable?: () => void;
}

export default function PostDetail({
    post,
    showPollResult,
    liked,
    likeCount,
    onToggleLike,
    comments,
    onSubmitComment,
    onCommentUnavailable,
}: PostDetailProps) {
    const [bannerVisible, setBannerVisible] = useState(true);
    const [writing, setWriting] = useState(false);
    const scrollRef = useRef<ScrollViewInstance>(null);
    const commentsY = useRef(0);

    return (
        <CommunityLayout>
            <CommunityHeader />
            <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled">
                {bannerVisible && <EncouragementBanner onClose={() => setBannerVisible(false)} />}

                <View className="border-b border-line px-[16px] pb-[12px] pt-[16px]">
                    <Text className="font-pretendard text-[12px] leading-[18px] text-faint">
                        커뮤니티 / {getBoard(post.boardId).label}
                    </Text>
                    <Text
                        accessibilityRole="header"
                        className="mt-[8px] font-pretendard-bold text-[20px] leading-[28px] text-ink"
                    >
                        {post.prefix ? `[${post.prefix}] ` : ''}
                        {post.title}
                    </Text>
                    <View className="mt-[12px] flex-row items-center">
                        <View className="h-[37px] w-[37px] items-center justify-center rounded-full bg-mint">
                            <Text className="text-[18px]">{post.author.emoji}</Text>
                        </View>
                        <View className="ml-[11px] flex-1">
                            <Text className="font-pretendard text-[14px] leading-[20px] text-muted">
                                {post.author.nickname} | {post.author.role}
                            </Text>
                            <Text className="mt-[2px] font-pretendard text-[11px] leading-[16px] text-faint">
                                {post.timeLabel ?? formatPostTime(post.createdAt)}
                                {'  '}조회 {post.viewCount}
                            </Text>
                        </View>
                    </View>
                </View>

                <View className="gap-[18px] border-b border-line pb-[19px] pt-[17px]">
                    <PostContent post={post} />
                    {(post.poll || post.place) && (
                        <View className="gap-[10px] px-[16px]">
                            {post.poll &&
                                (showPollResult ? <PostPollResult poll={post.poll} /> : <PostPoll poll={post.poll} />)}
                            {post.place && (
                                <Text className="font-pretendard text-[13px] text-body">📍 {post.place}</Text>
                            )}
                        </View>
                    )}
                    {post.tags.length > 0 && (
                        <View className="flex-row flex-wrap gap-[10px] px-[16px]">
                            {post.tags.map((tag) => (
                                <PostTag key={tag} label={tag} onPress={openSearch} />
                            ))}
                        </View>
                    )}
                </View>

                <View onLayout={(event) => (commentsY.current = event.nativeEvent.layout.y)}>{comments}</View>
            </ScrollView>

            {writing && onSubmitComment ? (
                <CommunityCommentForm
                    onClose={() => setWriting(false)}
                    onSubmit={(body) => {
                        onSubmitComment(body);
                        setWriting(false);
                        scrollRef.current?.scrollTo({ y: commentsY.current, animated: true });
                    }}
                />
            ) : (
                <View className="h-[58px] flex-row items-center justify-between border-t border-line pl-[16px] pr-[18px]">
                    <CommunityLikeButton liked={liked} count={likeCount} onPress={onToggleLike} />
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => (onSubmitComment ? setWriting(true) : onCommentUnavailable?.())}
                        className="h-[40px] w-[97px] items-center justify-center rounded-full border border-outline active:bg-thumb"
                    >
                        <Text className="font-pretendard-bold text-[14px] text-ink">댓글쓰기</Text>
                    </Pressable>
                </View>
            )}
        </CommunityLayout>
    );
}
