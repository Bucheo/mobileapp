import { create } from 'zustand';

import { MOCK_POSTS } from '@/lib/protected/community/mock/posts';
import type { NewPost, Post } from '@/types/community/community.type';

/**
 * 백엔드 API 가 준비되기 전까지의 메모리 저장소. 앱을 다시 시작하면 초기화됩니다.
 */
interface CommunityState {
    posts: Post[];
    likedIds: string[];
    joined: boolean;
    addPost: (draft: NewPost) => string;
    addComment: (postId: string, body: string) => void;
    toggleLike: (postId: string) => void;
    join: () => void;
}

const ME = { nickname: '나', role: '예비맘', emoji: '🌱' };

export const useCommunityStore = create<CommunityState>()((set) => ({
    posts: MOCK_POSTS,
    likedIds: [],
    joined: false,
    addPost: (draft) => {
        const id = `local-${Date.now()}`;
        const post: Post = {
            ...draft,
            id,
            author: ME,
            isMine: true,
            tags: [],
            createdAt: new Date().toISOString(),
            viewCount: 0,
            likeCount: 0,
            comments: [],
        };
        set((state) => ({ posts: [post, ...state.posts] }));
        return id;
    },
    addComment: (postId, body) => {
        const comment = { id: `${postId}-${Date.now()}`, author: ME, body, createdAt: new Date().toISOString() };
        set((state) => ({
            posts: state.posts.map((post) =>
                post.id === postId ? { ...post, comments: [comment, ...post.comments] } : post,
            ),
        }));
    },
    toggleLike: (postId) =>
        set((state) => ({
            likedIds: state.likedIds.includes(postId)
                ? state.likedIds.filter((id) => id !== postId)
                : [...state.likedIds, postId],
        })),
    join: () => set({ joined: true }),
}));
