import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';

import { getBoard } from '@/constants/protected/community/feed';
import { useCommunityStore } from '@/lib/communityLocalStore';
import { formatPostTime } from '@/lib/format';
import { openSearch } from '@/lib/protected/community/navigation';

import CommunityCommentForm from './CommunityCommentForm';
import CommunityCommentSection from './CommunityCommentSection';
import CommunityHeader from './CommunityHeader';
import CommunityLayout from './CommunityLayout';
import CommunityLikeButton from './CommunityLikeButton';
import EncouragementBanner from './EncouragementBanner';
import PostMediaCarousel from './PostMediaCarousel';
import PostPoll from './PostPoll';
import PostTag from './PostTag';
import { showToast } from './Toast';

const openLink = (link: string) => {
    const url = /^https?:\/\//i.test(link) ? link : `https://${link}`;
    Linking.openURL(url).catch(() => showToast('링크를 열 수 없어요.'));
};

export default function PostDetailView({ postId }: { postId: string }) {
    const post = useCommunityStore((state) => state.posts.find((item) => item.id === postId));
    const liked = useCommunityStore((state) => state.likedIds.includes(postId));
    const toggleLike = useCommunityStore((state) => state.toggleLike);
    const addComment = useCommunityStore((state) => state.addComment);
    const [bannerVisible, setBannerVisible] = useState(true);
    const [writing, setWriting] = useState(false);
    const scrollRef = useRef<ScrollViewInstance>(null);
    const commentsY = useRef(0);

    if (!post) {
        return (
            <CommunityLayout>
                <CommunityHeader />
                <View className="flex-1 items-center justify-center gap-[12px]">
                    <Text className="font-pretendard text-[14px] text-muted">게시글을 찾을 수 없어요.</Text>
                    <Pressable accessibilityRole="link" onPress={() => router.replace('/community')}>
                        <Text className="font-pretendard-bold text-[14px] text-brand-deep">커뮤니티로 가기</Text>
                    </Pressable>
                </View>
            </CommunityLayout>
        );
    }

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
                    {post.media.length > 0 && <PostMediaCarousel media={post.media} />}
                    <Text className="px-[16px] font-pretendard text-[15px] leading-[22px] text-body">{post.body}</Text>
                    {(post.poll || post.place || post.link) && (
                        <View className="gap-[10px] px-[16px]">
                            {post.poll && <PostPoll poll={post.poll} />}
                            {post.place && (
                                <Text className="font-pretendard text-[13px] text-body">📍 {post.place}</Text>
                            )}
                            {post.link && (
                                <Pressable accessibilityRole="link" onPress={() => openLink(post.link ?? '')}>
                                    <Text className="font-pretendard text-[13px] text-brand-deep underline">
                                        🔗 {post.link}
                                    </Text>
                                </Pressable>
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

                <View onLayout={(event) => (commentsY.current = event.nativeEvent.layout.y)}>
                    <CommunityCommentSection comments={post.comments} />
                </View>
            </ScrollView>

            {writing ? (
                <CommunityCommentForm
                    onClose={() => setWriting(false)}
                    onSubmit={(body) => {
                        addComment(post.id, body);
                        setWriting(false);
                        scrollRef.current?.scrollTo({ y: commentsY.current, animated: true });
                    }}
                />
            ) : (
                <View className="h-[58px] flex-row items-center justify-between border-t border-line pl-[16px] pr-[18px]">
                    <CommunityLikeButton
                        liked={liked}
                        count={post.likeCount + (liked ? 1 : 0)}
                        onPress={() => toggleLike(post.id)}
                    />
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => setWriting(true)}
                        className="h-[40px] w-[97px] items-center justify-center rounded-full border border-outline active:bg-thumb"
                    >
                        <Text className="font-pretendard-bold text-[14px] text-ink">댓글쓰기</Text>
                    </Pressable>
                </View>
            )}
        </CommunityLayout>
    );
}
