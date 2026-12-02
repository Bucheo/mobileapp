import type { BoardId } from './community.type';

/** 백엔드 커뮤니티 API 응답 형식 (backapp/src/app/schema 기준) */

export type PostSort = 'latest' | 'popular';

export interface PostFeedItemResponse {
    id: number;
    category: Exclude<BoardId, 'all'>;
    authorTag: string;
    prefix: string;
    title: string;
    authorName: string;
    thumbnailUrl: string | null;
    likeCount: number;
    commentCount: number;
    viewCount: number;
    createdAt: string;
}

export interface PostFeedResponse {
    items: PostFeedItemResponse[];
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}

export interface PostDetailResponse extends PostFeedItemResponse {
    content: string;
    photos: string[];
    videos: { url: string; duration: number }[];
    place: { name: string; address: string; latitude: number | null; longitude: number | null } | null;
    poll: {
        question: string;
        options: { text: string; votes: number }[];
        allowMultiple: boolean;
        voterCount: number;
        myVotes: number[];
    } | null;
    isMine: boolean;
}

export interface CommentResponse {
    id: number;
    authorName: string;
    content: string;
    isSecret: boolean;
    isMine: boolean;
    createdAt: string;
}
