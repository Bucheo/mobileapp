import { Feather, Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { formatCount } from '@/lib/format';
import { openPost } from '@/lib/protected/community/navigation';
import { colors } from '@/styles/tokens';
import type { Post } from '@/types/community/community.type';

/** 인기글 가로 목록에 쓰는 카드 */
export default function CommunityPostCard({ post, likeCount }: { post: Post; likeCount: number }) {
    return (
        <Pressable
            accessibilityRole="link"
            onPress={() => openPost(post.id)}
            className="h-[126px] w-[212px] rounded-[14px] border border-outline px-[14px] pb-[11px] pt-[13px] active:bg-thumb"
        >
            <Text numberOfLines={2} className="font-pretendard-bold text-[14px] leading-[20px] text-ink">
                {post.title}
            </Text>
            <Text numberOfLines={1} className="mt-auto font-pretendard text-[11px] leading-[18px] text-faint">
                {post.author.nickname} {post.author.emoji} | {post.author.role}
            </Text>
            <View className="mt-[5px] flex-row items-center">
                <View className="w-[69px] flex-row items-center gap-[4px]">
                    <Feather name="heart" size={11} color={colors.faint} />
                    <Text className="font-pretendard text-[11px] text-faint">{formatCount(likeCount)}</Text>
                </View>
                <View className="flex-row items-center gap-[4px]">
                    <Ionicons name="chatbox-ellipses-outline" size={12} color={colors.faint} />
                    <Text className="font-pretendard text-[11px] text-faint">{post.commentCount ?? post.comments.length}</Text>
                </View>
            </View>
        </Pressable>
    );
}
