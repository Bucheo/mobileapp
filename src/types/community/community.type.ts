export type BoardId = 'all' | 'pregnancy' | 'parenting' | 'neighborhood' | 'health' | 'living';

export type FeedTab = 'all' | 'popular' | 'latest';

export interface Board {
    id: BoardId;
    emoji: string;
    label: string;
}

export interface Author {
    nickname: string;
    role: string;
    /** 프로필 이모지 */
    emoji: string;
}

export interface PostMedia {
    id: string;
    type: 'image' | 'video';
    /** 기기에서 선택한 파일. 없으면 color 자리표시를 보여줍니다. */
    uri?: string;
    color?: string;
}

export interface Poll {
    options: string[];
    multiple: boolean;
}

export interface PostComment {
    id: string;
    author: Pick<Author, 'nickname' | 'emoji'>;
    body: string;
    createdAt: string;
}

export interface Post {
    id: string;
    boardId: BoardId;
    prefix?: string;
    title: string;
    body: string;
    author: Author;
    createdAt: string;
    /** 목업 데이터용 고정 표기. 없으면 createdAt 으로 계산합니다. */
    timeLabel?: string;
    viewCount: number;
    likeCount: number;
    /** 시안의 인기글 카드에 표기된 누적 공감 수 */
    popularLikeCount?: number;
    media: PostMedia[];
    tags: string[];
    comments: PostComment[];
    membersOnly: boolean;
    poll?: Poll;
    place?: string;
    link?: string;
}

export type NewPost = Pick<
    Post,
    'boardId' | 'prefix' | 'title' | 'body' | 'media' | 'tags' | 'membersOnly' | 'poll' | 'place' | 'link'
>;
