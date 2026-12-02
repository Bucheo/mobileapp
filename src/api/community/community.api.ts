import { apiRequest } from '@/api/client';
import type { CommentResponse, PostDetailResponse } from '@/types/community/communityFeed.type';

export const getPost = (postId: string, signal?: AbortSignal) =>
    apiRequest<PostDetailResponse>(`/communities/posts/${postId}`, { signal });

export const getComments = (postId: string, signal?: AbortSignal) =>
    apiRequest<CommentResponse[]>(`/communities/posts/${postId}/comments`, { signal });

/** 조회수 반영. 같은 회원·기기는 서버가 24시간에 한 번만 셉니다. */
export const addPostView = (postId: string) =>
    apiRequest<{ viewCount: number }>(`/communities/posts/${postId}/view`, { method: 'POST' });
