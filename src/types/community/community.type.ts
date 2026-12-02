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
    /** 원본 크기(px). 알 수 없으면 없습니다. */
    width?: number;
    height?: number;
}

export interface TextBlock {
    id: string;
    type: 'text';
    text: string;
}

/** 본문에 넣은 사진 또는 동영상 */
export interface MediaBlock {
    id: string;
    type: 'media';
    media: PostMedia;
}

export type PostBlock = TextBlock | MediaBlock;

export interface Poll {
    /** 서버 글에만 있는 투표 질문 */
    question?: string;
    options: string[];
    multiple: boolean;
    /** 항목별 득표수. options 와 같은 순서이며, 없으면 0표입니다. */
    votes?: number[];
    /** 투표에 참여한 인원. 중복 선택이면 득표수의 합과 다를 수 있습니다. */
    voterCount?: number;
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
    /** 글과 사진·동영상을 작성한 순서. 없으면 첨부 파일 다음에 본문을 보여줍니다. */
    blocks?: PostBlock[];
    tags: string[];
    comments: PostComment[];
    /** 댓글 내용 없이 개수만 아는 서버 목록용 */
    commentCount?: number;
    poll?: Poll;
    place?: string;
    /** 현재 사용자가 작성한 글 */
    isMine?: boolean;
}

export type NewPost = Pick<
    Post,
    'boardId' | 'prefix' | 'title' | 'body' | 'media' | 'blocks' | 'poll' | 'place'
>;
