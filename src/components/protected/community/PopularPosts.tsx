import { Pressable, ScrollView, Text, View } from 'react-native';

import type { Post } from '@/types/community/community.type';

import CommunityPostCard from './CommunityPostCard';

interface PopularPostsProps {
    posts: Post[];
    likedIds: string[];
    onMore: () => void;
}

export default function PopularPosts({ posts, likedIds, onMore }: PopularPostsProps) {
    return (
        <View className="pb-[8px] pt-[13px]">
            <View className="flex-row items-center justify-between px-[16px]">
                <Text accessibilityRole="header" className="font-pretendard-bold text-[17px] leading-[24px] text-ink">
                    인기글
                </Text>
                <Pressable accessibilityRole="button" hitSlop={8} onPress={onMore} className="pr-[8px]">
                    <Text className="font-pretendard-bold text-[12px] text-brand-deep">더보기 ›</Text>
                </Pressable>
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 11, paddingHorizontal: 16, paddingTop: 15 }}
            >
                {posts.map((post) => (
                    <CommunityPostCard
                        key={post.id}
                        post={post}
                        likeCount={(post.popularLikeCount ?? post.likeCount) + (likedIds.includes(post.id) ? 1 : 0)}
                    />
                ))}
            </ScrollView>
        </View>
    );
}
