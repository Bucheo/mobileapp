import { useInfiniteQuery } from '@tanstack/react-query';

import { getPosts } from '@/api/community/communityFeed.api';
import { toFeedPost } from '@/lib/protected/community/mappers';
import { shouldRetry } from '@/lib/query';
import type { BoardId, Post } from '@/types/community/community.type';
import type { PostSort } from '@/types/community/communityFeed.type';

const PAGE_SIZE = 10;

interface PostFeedOptions {
    category?: BoardId;
    sort?: PostSort;
    q?: string;
    enabled?: boolean;
}

/** 게시글 목록. fetchNextPage 로 다음 페이지를 이어 붙입니다. */
export function usePostFeed({ category = 'all', sort = 'latest', q = '', enabled = true }: PostFeedOptions = {}) {
    return useInfiniteQuery({
        queryKey: ['community', 'posts', { category, sort, q }],
        queryFn: ({ pageParam, signal }) =>
            getPosts({ category, sort, q, page: pageParam, size: PAGE_SIZE }, signal),
        initialPageParam: 1,
        getNextPageParam: (last) => (last.page < last.totalPages ? last.page + 1 : undefined),
        select: (data) => {
            // 그사이 새 글이 올라오면 같은 글이 다음 페이지에도 올 수 있습니다.
            const unique = new Map<string, Post>();
            data.pages.forEach((page) => page.items.forEach((item) => unique.set(String(item.id), toFeedPost(item))));
            return { posts: [...unique.values()], totalCount: data.pages[0]?.totalCount ?? 0 };
        },
        retry: shouldRetry,
        enabled,
    });
}
