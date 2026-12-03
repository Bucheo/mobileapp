import { Pressable, Text, View } from 'react-native';

import ErrorComponent from '@/components/common/ErrorComponent';
import Loading from '@/components/common/Loading';
import type { usePostFeed } from '@/hooks/protected/community/usePostFeed';
import type { Post } from '@/types/community/community.type';

import PostList from './PostList';

interface PostFeedProps {
    feed: ReturnType<typeof usePostFeed>;
    posts: Post[];
    /** 서버 응답을 받았고 보여줄 글이 없을 때의 안내 */
    emptyMessage?: string;
}

/** 서버 목록의 로딩·오류·빈 목록·다음 페이지 상태를 함께 보여줍니다. */
export default function PostFeed({ feed, posts, emptyMessage }: PostFeedProps) {
    return (
        <View>
            <PostList posts={posts} emptyMessage={feed.isSuccess ? emptyMessage : undefined} />
            {feed.isLoading && <Loading />}
            {feed.isError && (
                <ErrorComponent
                    message={feed.error.message}
                    onRetry={() => (feed.isFetchNextPageError ? feed.fetchNextPage() : feed.refetch())}
                />
            )}
            {feed.hasNextPage && !feed.isError && (
                <Pressable
                    accessibilityRole="button"
                    disabled={feed.isFetchingNextPage}
                    onPress={() => feed.fetchNextPage()}
                    className="mx-[16px] mt-[12px] h-[44px] items-center justify-center rounded-full border border-outline active:bg-thumb"
                >
                    <Text className="font-pretendard-bold text-[13px] text-ink">
                        {feed.isFetchingNextPage ? '불러오는 중…' : '더 보기'}
                    </Text>
                </Pressable>
            )}
        </View>
    );
}
