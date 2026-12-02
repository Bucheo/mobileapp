import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { formatPostTime } from '@/lib/format';
import { openPost } from '@/lib/protected/community/navigation';
import type { Post } from '@/types/community/community.type';

import CommentCountBubble from './CommentCountBubble';

export default function PostCard({ post }: { post: Post }) {
    const cover = post.media[0];

    return (
        <Pressable
            accessibilityRole="link"
            onPress={() => openPost(post.id)}
            className="flex-row border-b border-line px-[16px] pb-[13px] pt-[10px] active:bg-thumb"
        >
            {cover && (
                <View
                    className="mr-[10px] mt-[1px] h-[58px] w-[58px] overflow-hidden rounded-[12px] bg-thumb"
                    style={cover.color ? { backgroundColor: cover.color } : undefined}
                >
                    {cover.type === 'image' && cover.uri && (
                        <Image source={{ uri: cover.uri }} contentFit="cover" style={{ flex: 1 }} />
                    )}
                </View>
            )}
            <View className="flex-1 pr-[10px]">
                <Text numberOfLines={2} className="font-pretendard-bold text-[14px] leading-[20px] text-ink">
                    {post.title}
                </Text>
                <Text numberOfLines={1} className="mt-[7px] font-pretendard text-[12px] leading-[18px] text-faint">
                    {post.author.nickname} | {post.author.role}
                </Text>
                <Text className="mt-[3px] font-pretendard text-[11px] leading-[16px] text-faint">
                    {post.timeLabel ?? formatPostTime(post.createdAt)}
                    {'  '}조회 {post.viewCount}
                </Text>
            </View>
            <View className="mt-[7px]">
                <CommentCountBubble count={post.commentCount ?? post.comments.length} />
            </View>
        </Pressable>
    );
}
