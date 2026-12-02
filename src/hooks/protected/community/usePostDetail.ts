import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { addPostView, getComments, getPost } from '@/api/community/community.api';
import { toDetailPost, toPostComment } from '@/lib/protected/community/mappers';
import { shouldRetry } from '@/lib/query';
import type { PostDetailResponse } from '@/types/community/communityFeed.type';

export function usePostDetail(postId: string) {
    const queryClient = useQueryClient();
    // 서버 게시글의 id 는 숫자입니다.
    const valid = /^\d+$/.test(postId);

    const post = useQuery({
        queryKey: ['community', 'post', postId],
        queryFn: ({ signal }) => getPost(postId, signal),
        select: toDetailPost,
        retry: shouldRetry,
        enabled: valid,
    });

    const comments = useQuery({
        queryKey: ['community', 'post', postId, 'comments'],
        queryFn: ({ signal }) => getComments(postId, signal),
        select: (items) => items.map(toPostComment),
        retry: shouldRetry,
        enabled: valid,
    });

    const loaded = post.isSuccess;
    useEffect(() => {
        if (!loaded) return;
        addPostView(postId)
            .then(({ viewCount }) =>
                queryClient.setQueryData<PostDetailResponse>(
                    ['community', 'post', postId],
                    (current) => current && { ...current, viewCount },
                ),
            )
            // 조회수 반영에 실패해도 글은 읽을 수 있어야 합니다.
            .catch(() => {});
    }, [loaded, postId, queryClient]);

    return { valid, post, comments };
}
