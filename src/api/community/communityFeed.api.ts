import { apiRequest } from '@/api/client';
import type { BoardId } from '@/types/community/community.type';
import type { PostFeedResponse, PostSort } from '@/types/community/communityFeed.type';

export interface PostFeedParams {
    category: BoardId;
    sort: PostSort;
    /** 제목·본문 검색어 */
    q?: string;
    page: number;
    size: number;
}

export const getPosts = (params: PostFeedParams, signal?: AbortSignal) =>
    apiRequest<PostFeedResponse>('/communities/posts', { query: { ...params }, signal });
